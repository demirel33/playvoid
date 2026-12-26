export const config = {
  runtime: 'edge',
};

const CORS_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
};

function getDetectedCountry(req) {
  const raw = req.headers.get('x-vercel-ip-country') || '';
  const code = raw.trim().toLowerCase();
  return /^[a-z]{2}$/.test(code) ? code : 'us';
}

export default async function handler(req) {
  const { searchParams } = new URL(req.url);
  const detectedCountry = getDetectedCountry(req);

  // Instant geo endpoint using Vercel Edge header (no external IP API needed)
  if (searchParams.get('geo') === '1') {
    return new Response(JSON.stringify({ country: detectedCountry }), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'private, no-store',
        'X-Detected-Country': detectedCountry,
      },
    });
  }

  // Mystery Track / Deep Link lookup by iTunes trackId
  const id = searchParams.get('id');
  if (id !== null) {
    const cleanId = id.trim();
    if (!/^\d{1,20}$/.test(cleanId)) {
      return new Response(JSON.stringify({ error: 'Invalid track id', results: [] }), {
        status: 400,
        headers: { ...CORS_HEADERS, 'X-Detected-Country': detectedCountry },
      });
    }

    try {
      const lookupUrl = `https://itunes.apple.com/lookup?id=${encodeURIComponent(cleanId)}&entity=song`;
      const response = await fetch(lookupUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' },
      });
      if (!response.ok) throw new Error('iTunes lookup error: ' + response.status);
      const data = await response.json();

      return new Response(JSON.stringify(data), {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=600',
          'X-Detected-Country': detectedCountry,
        },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message, results: [] }), {
        status: 500,
        headers: { ...CORS_HEADERS, 'X-Detected-Country': detectedCountry },
      });
    }
  }

  // Standard & depth-aware discovery search
  const term = searchParams.get('term');
  const rawCountry = (searchParams.get('country') || detectedCountry || 'us').toLowerCase();
  const country = /^[a-z]{2}$/.test(rawCountry) ? rawCountry : 'us';
  const mode = searchParams.get('mode') || 'random';
  const rawGenreId = searchParams.get('genreId') || '';
  const genreId = /^\d{1,6}$/.test(rawGenreId) ? rawGenreId : '';
  const rawLimit = parseInt(searchParams.get('limit') || '150', 10);
  const limit = Number.isFinite(rawLimit) ? Math.min(200, Math.max(20, rawLimit)) : 150;

  if (!term) {
    return new Response(JSON.stringify({ error: 'term or id required' }), {
      status: 400,
      headers: { ...CORS_HEADERS, 'X-Detected-Country': detectedCountry },
    });
  }

  try {
    let url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=${limit}&explicit=Yes&country=${country}`;

    if (genreId) {
      url += `&genreId=${genreId}`;
    }

    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' },
    });

    if (!response.ok) throw new Error('iTunes error: ' + response.status);

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        ...CORS_HEADERS,
        'Cache-Control': 'public, max-age=300, s-maxage=900, stale-while-revalidate=120',
        'X-Detected-Country': detectedCountry,
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...CORS_HEADERS, 'X-Detected-Country': detectedCountry },
    });
  }
}
