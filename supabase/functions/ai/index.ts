// 一拍记账 AI 转发：用服务器上的 DeepSeek 密钥，只给登录用户用
// 需要在 Supabase → Edge Functions → Secrets 里设置 DEEPSEEK_API_KEY
const ORIGINS = ["https://jiaxuanzhou599-commits.github.io"];
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  const out = (status: number, body: unknown) =>
    new Response(typeof body === "string" ? body : JSON.stringify(body), {
      status,
      headers: { ...cors, "Content-Type": "application/json" },
    });
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return out(405, { error: { message: "POST only" } });

  // 只让登录的人用：拿用户的登录令牌问 Supabase 这是谁
  const auth = req.headers.get("authorization") ?? "";
  const apikey = req.headers.get("apikey") ?? "";
  const who = await fetch(SUPABASE_URL + "/auth/v1/user", { headers: { Authorization: auth, apikey } });
  if (!who.ok) return out(401, { error: { message: "请重新登录" } });

  const key = Deno.env.get("DEEPSEEK_API_KEY");
  if (!key) return out(500, { error: { message: "服务器还没设置 DEEPSEEK_API_KEY" } });

  let b: any;
  try { b = await req.json(); } catch { return out(400, { error: { message: "bad json" } }); }
  if (!Array.isArray(b?.messages)) return out(400, { error: { message: "messages missing" } });
  const body = {
    model: "deepseek-flash",
    messages: b.messages,
    temperature: typeof b.temperature === "number" ? b.temperature : 0.2,
    max_tokens: Math.min(Number(b.max_tokens) || 4000, 4000),
  };
  const r = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
    body: JSON.stringify(body),
  });
  return out(r.status, await r.text());
});
