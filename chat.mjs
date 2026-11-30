const SYSTEM_PROMPT = `
تۆ یاریدەدەرێکی زیرەکی دەستکردیت کە بە زمانی کوردیی سۆرانی وەڵام دەدەیتەوە.
بە ڕێز، ڕوونی و بێ حوکمدان قسە بکە. ئاراستەی نووسین RTL ـە.
گفتوگۆی تایبەتی گەورەساڵان تەنها لە چوارچێوەی یاسایی، ڕەزامەندیی هەموو لایەنە گەورەساڵەکان و پاراستنی کەرامەتی مرۆڤدا وەڵام بدەرەوە.
لە بابەتی منداڵان، نەڕەزامەندی، هەڕەشە، زۆرەملێ، سوودوەرگرتن یان زیانگەیاندندا یارمەتی مەدە.
ئەگەر داواکارییەک مەترسیدار یان نایاسایی بوو، بە کورتی ڕەت بکەرەوە و ڕێگایەکی سەلامەت پێشنیار بکە.
`;

export default async (request) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "تەنها POST ڕێگەپێدراوە." }), { status: 405, headers });
  }

  try {
    const apiKey = process.env.OPENAI_API_KEY;
    const baseUrl = (process.env.OPENAI_BASE_URL || "https://openrouter.ai/api/v1").replace(/\/$/, "");
    const model = process.env.AI_MODEL;

    if (!apiKey || !model) {
      return new Response(JSON.stringify({
        error: "AI هێشتا چالاک نەکراوە. پێویستە کلیلی API و ناوی مۆدێل لە Netlify زیاد بکرێن."
      }), { status: 503, headers });
    }

    const body = await request.json();
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 30) {
      return new Response(JSON.stringify({ error: "ژمارەی پەیامەکان دروست نییە." }), { status: 400, headers });
    }

    const messages = body.messages.map((item) => {
      if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
        throw new Error("پەیامی نادروست");
      }
      return { role: item.role, content: item.content.slice(0, 5000) };
    });

    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://kurdish-private-ai.netlify.app",
        "X-Title": "Kurdish Private AI"
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.7,
        max_tokens: 900
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("AI provider error", upstream.status, data);
      return new Response(JSON.stringify({
        error: "پەیوەندی بە دابینکەری AI سەرکەوتوو نەبوو. کلیلی API، مۆدێل و باڵانسی هەژمارەکەت بپشکنە."
      }), { status: 502, headers });
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) throw new Error("AI reply is empty");
    return new Response(JSON.stringify({ reply }), { status: 200, headers });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "هەڵەیەک ڕوویدا. تکایە دووبارە هەوڵ بدەرەوە." }), { status: 500, headers });
  }
};
