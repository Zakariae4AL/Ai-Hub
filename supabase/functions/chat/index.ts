import { withSupabase } from 'npm:@supabase/server@1';

export default {
  fetch: withSupabase({ auth: 'user' }, async (req) => {
    const { tool, message } = await req.json().catch(() => ({}));

    if (typeof message !== 'string' || !message.trim() || message.length > 4000) {
      return Response.json({ error: 'Invalid message' }, { status: 400 });
    }

    return Response.json({ reply: `Server received for ${String(tool).slice(0, 30)}: ${message}` });
  }),
};