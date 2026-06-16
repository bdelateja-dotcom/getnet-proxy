export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const params = new URLSearchParams(req.query).toString();
  const url = `https://script.google.com/macros/s/AKfycbytcrvNB0YOpS-_UDeZUp7Em6B91nbulZFb1rwQBdZKBXSM1wjZz7oLRhpeSNFB2O33fw/exec?${params}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
