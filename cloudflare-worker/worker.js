/**
 * Sofi — Cloudflare Worker proxy for ElevenLabs Text-to-Speech.
 * Deploy this Worker on the Cloudflare Free plan.
 * Add ELEVENLABS_API_KEY as a Worker Secret; never put it in GitHub.
 */
const ALLOWED_ORIGIN = "https://jcakel.github.io";
const VOICE_ID = "mrUQFp8ESjvqJ1r5kIBp";
const MODEL_ID = "eleven_turbo_v2_5";
const MAX_CHARS = 600;

function cors(origin) {
  const allowed = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin);

    if (origin && origin !== ALLOWED_ORIGIN) {
      return json({ error: "Origen no autorizado." }, 403, headers);
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method === "GET") {
      return json({ ok: true, service: "Sofi TTS", voice: "Sofi – Chilena Vitacura" }, 200, headers);
    }
    if (request.method !== "POST") {
      return json({ error: "Método no permitido." }, 405, headers);
    }
    if (!env.ELEVENLABS_API_KEY) {
      return json({ error: "Falta configurar el secreto ELEVENLABS_API_KEY en Cloudflare." }, 503, headers);
    }

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Solicitud JSON inválida." }, 400, headers); }

    const text = typeof body.text === "string" ? body.text.trim() : "";
    if (!text) return json({ error: "No se recibió texto." }, 400, headers);
    if (text.length > MAX_CHARS) {
      return json({ error: `El texto supera el máximo de ${MAX_CHARS} caracteres por respuesta.` }, 413, headers);
    }

    try {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`,
        {
          method: "POST",
          headers: {
            "xi-api-key": env.ELEVENLABS_API_KEY,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
          },
          body: JSON.stringify({
            text,
            model_id: MODEL_ID,
            voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.25, use_speaker_boost: true },
          }),
        }
      );

      if (!response.ok) {
        // Do not expose ElevenLabs response headers or credentials to the browser.
        const detail = await response.text();
        let message = "ElevenLabs no pudo generar el audio.";
        try {
          const parsed = JSON.parse(detail);
          message = parsed.detail?.message || parsed.detail?.status || message;
        } catch {}
        return json({ error: message, provider_status: response.status }, response.status, headers);
      }

      return new Response(response.body, {
        status: 200,
        headers: {
          ...headers,
          "Content-Type": "audio/mpeg",
          "Cache-Control": "no-store",
        },
      });
    } catch {
      return json({ error: "No fue posible conectar con el servicio de voz." }, 502, headers);
    }
  },
};
