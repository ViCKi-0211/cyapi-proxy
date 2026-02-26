export default async function handler(req, res) {
  const { query } = req.body || req.query;
  const apikey = process.env.CYAPI_KEY || '你的CYAPI密钥';
  if (!query) {
    return res.status(400).json({ error: 'Missing query' });
  }
  const url = `https://api.cyanmiku.com/music/search?apikey=${apikey}&msg=${encodeURIComponent(query)}&type=json&num=5`;
  try {
    const cyRes = await fetch(url);
    const cyJson = await cyRes.json();
    res.status(200).json(cyJson);
  } catch (err) {
    res.status(500).json({ error: 'cyapi proxy error', detail: err.message });
  }
}
export const config = { api: { bodyParser: true } };