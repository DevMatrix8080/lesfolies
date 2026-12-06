// Recensioni Google live via Places API (New). Chiave e Place ID restano lato server (env Vercel).
export default async function handler(req, res) {
  const { GOOGLE_PLACES_API_KEY: key, GOOGLE_PLACE_ID: id } = process.env;
  if (!key || !id) return res.status(503).json({ error: 'not configured' });
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=it`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
    });
    if (!r.ok) return res.status(502).json({ error: 'upstream' });
    const d = await r.json();
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({
      rating: d.rating ?? null,
      count: d.userRatingCount ?? null,
      reviews: (d.reviews ?? [])
        .map((x) => ({
          testo: (x.text ?? x.originalText)?.text,
          autore: x.authorAttribution?.displayName ?? 'Cliente Google',
          stelle: x.rating,
          fonte: 'Google',
        }))
        .filter((x) => x.testo),
    });
  } catch {
    return res.status(502).json({ error: 'upstream' });
  }
}
