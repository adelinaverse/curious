// Daily ping (run by Vercel Cron, see vercel.json) so the free Supabase database
// never looks inactive and gets paused. It reads nothing and changes nothing.
const URL = 'https://mdtzsdiwfrffgcczgeva.supabase.co';
const KEY = 'sb_publishable_-pLKGpbFztGnA6KxxjiRcw_GlyXZXxJ';

export default async function handler(req, res) {
  try {
    const r = await fetch(`${URL}/rest/v1/rpc/keepalive`, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: '{}',
    });
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
  } catch (e) {
    res.status(502).json({ ok: false, error: String(e) });
  }
}
