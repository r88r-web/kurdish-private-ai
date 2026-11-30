# Kurdish Private AI — Netlify

## گرنگ
ئەم پڕۆژەیە بۆ Netlify ئامادە کراوە، بەڵام بەبێ API key و هەڵبژاردنی مۆدێل چات وەڵام ناداتەوە. کلیلی API لە کۆدەکانی `public` دانەمەزرێنە.

## بڵاوکردنەوە بە مۆبایل
1. ZIP ـەکە دابگرە و لە مۆبایل Extract ـی بکە.
2. لە GitHub هەژمارێک دروست بکە و repository ـێکی نوێ وەک `kurdish-private-ai` دروست بکە.
3. فایلەکانی ناو فۆڵدەرەکە (نەک خودی فۆڵدەری دەرەوە) بۆ repository ـەکە Upload بکە؛ پێویستە `netlify.toml` و `netlify/functions/chat.mjs` لە root ـی repository بن.
4. لە Netlify، Add new site > Import an existing project > GitHub هەڵبژێرە و repository ـەکە پەیوەست بکە.
5. Build command بەتاڵ بهێڵە و Publish directory بکە `public`، یان ڕێکخستنی `netlify.toml` بەکاربهێنە.
6. لە Netlify Site configuration > Environment variables ئەمانە زیاد بکە:
   - `OPENAI_API_KEY`: کلیلی API ـی دابینکەری AI
   - `OPENAI_BASE_URL`: بنەڕەتی API ـی OpenAI-compatible (بۆ OpenRouter: `https://openrouter.ai/api/v1`)
   - `AI_MODEL`: ناوی تەواوی مۆدێل لە دابینکەرەکەت
7. Redeploy بکە.

## ناوی ماڵپەڕ
لە Netlify > Site configuration > Change site name هەوڵ بدە `kurdish-private-ai` دابنێیت. ئەگەر بەردەست نەبوو، ناوێکی تر هەڵبژێرە. بەردەستبوونی `kurdish-private-ai.netlify.app` پێشتر پشتڕاست نەکراوەتەوە.

## پاراستن و سنوورەکان
- پەسەندکردنی 18+ لەم starter ـەدا تەنها ئاگادارکردنەوەی سەرەتاییە، نەک پشتڕاستکردنەوەی تەمەنی بەهێز.
- پێش بڵاوکردنەوەی گشتی، rate limiting، authentication، ڕێنمایی تایبەتمەندی/Privacy Policy و age assurance ـی گونجاو بە یاسای شوێنی بەکارهێنان زیاد بکە.
- دابینکەری AI دەتوانێت پەیامەکان پرۆسێس بکات؛ مەرج و سیاسەتی پاراستنی داتاکەی بخوێنەوە.
- تەنها مۆدێلێک بەکاربهێنە کە مەرجەکانی بە ڕوونی بەکارهێنانی مەبەستەکەت ڕێگە پێ بدەن.
