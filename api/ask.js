export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { prompt, imageBase64, mimeType } = req.body || {};
  const parts = [{ text: prompt || "Hjälp mig felsöka utifrån den här elritningen." }];

  if (imageBase64 && mimeType) {
    parts.push({ inline_data: { mime_type: mimeType, data: imageBase64 } });
  }

  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts }] }),
    }
  );

  const data = await r.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Inget svar.";
  res.status(200).json({ text });
}
