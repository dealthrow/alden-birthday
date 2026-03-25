import { kv } from '@vercel/kv';

export default async function handler(request, response) {
  if (request.method === 'GET') {
    try {
      // Get the current list of attendees
      const attendees = await kv.lrange('rsvp:list', 0, -1);
      return response.status(200).json({ 
        count: attendees.length + 12, // +12 to keep our mock baseline
        attendees 
      });
    } catch (error) {
      console.error('KV Error:', error);
      return response.status(500).json({ error: 'Failed to fetch RSVP data' });
    }
  }

  if (request.method === 'POST') {
    const { name, status, reason } = request.body;

    if (!name || !status) {
      return response.status(400).json({ error: 'Missing required fields' });
    }

    try {
      // Store the RSVP entry
      const entry = { name, status, reason, timestamp: new Date().toISOString() };
      await kv.lpush('rsvp:list', JSON.stringify(entry));
      
      return response.status(200).json({ success: true });
    } catch (error) {
      console.error('KV Error:', error);
      return response.status(500).json({ error: 'Failed to save RSVP' });
    }
  }

  return response.status(405).json({ error: 'Method not allowed' });
}
