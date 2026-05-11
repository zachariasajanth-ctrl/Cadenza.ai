// EdgeOne Pages Edge Function
// Lives at: https://your-site.edgeone.app/api/chat
// Proxies requests to Google Gemini using the GEMINI_API_KEY environment variable.
// The key never leaves the server — visitors only see this proxy URL.

export async function onRequest({ request, env }) {
  // CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  // Read the API key from environment variables (set in EdgeOne console)
  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    return jsonResponse({
      error: 'Server is missing GEMINI_API_KEY. Add it in EdgeOne console under Project Settings → Environment Variables, then redeploy.'
    }, 500);
  }

  // Parse the body from the browser
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  // Forward to Gemini
  const model = 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const responseText = await upstream.text();
    return new Response(responseText, {
      status: upstream.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (err) {
    return jsonResponse({ error: 'Upstream request failed: ' + err.message }, 502);
  }
}

function jsonResponse(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
