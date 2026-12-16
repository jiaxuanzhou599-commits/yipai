// 一拍记账 商家 logo：按商家名找官网图标，存进 Storage 的 logos 桶，所有人共用一份
// 需要先运行 supabase/logos.sql；用到的密钥 DEEPSEEK_API_KEY 和 ai 函数是同一个
const ORIGINS = ["https://jiaxuanzhou599-commits.github.io"];
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const RETRY_MS = 30 * 864e5; // 找不到的商家，30 天后再试

const keyOf = (n: string) =>
  n.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9一-鿿]/g, "").slice(0, 40);
const okDomain = (d: string) =>
  /^(?!-)[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(d) && !/^(localhost|.*\.local|.*\.internal)$/.test(d);

async function get(url: string, max: number, ms = 6000) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { signal: c.signal, redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148" } });
    if (!r.ok || !r.body) return null;
    const host = new URL(r.url).hostname;
    if (!okDomain(host)) return null;
    const reader = r.body.getReader();
    const parts: Uint8Array[] = [];
    let n = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      n += value.length;
      if (n > max) { reader.cancel(); return null; }
      parts.push(value);
    }
    const buf = new Uint8Array(n);
    let o = 0;
    for (const p of parts) { buf.set(p, o); o += p.length; }
    return { buf, type: (r.headers.get("content-type") || "").split(";")[0].trim().toLowerCase(), url: r.url };
  } catch { return null; } finally { clearTimeout(t); }
}

async function guessDomain(name: string) {
  const key = Deno.env.get("DEEPSEEK_API_KEY");
  if (!key) return "";
  const r = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
    body: JSON.stringify({
      model: "deepseek-flash", temperature: 0, max_tokens: 60,
      messages: [{ role: "user", content: `商家或服务「${name}」（用户住在西班牙，也常在中国消费）。如果它是有名的连锁品牌、超市、商店、App 或网站服务，只输出它官网的域名（如 mercadona.es、lidl.es、claude.ai、jd.com、meituan.com）。如果是普通餐厅、小店或你不确定，只输出 none。不要输出别的。` }],
    }),
  }).catch(() => null);
  if (!r || !r.ok) return "";
  const j = await r.json().catch(() => null);
  const d = String(j?.choices?.[0]?.message?.content || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
  return okDomain(d) ? d : "";
}

const IMG = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/x-icon", "image/vnd.microsoft.icon"]);
async function findIcon(domain: string) {
  const cands: { u: string; s: number }[] = [];
  const page = await get("https://" + domain + "/", 1_500_000);
  if (page) {
    const html = new TextDecoder().decode(page.buf);
    for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
      const tag = m[0];
      const rel = /rel=["']?([^"'>]+)/i.exec(tag)?.[1]?.toLowerCase() || "";
      const href = /href=["']?([^"'\s>]+)/i.exec(tag)?.[1];
      if (!href || !/icon/.test(rel) || /mask-icon/.test(rel) || /\.svg(\?|$)/i.test(href)) continue;
      const sz = +(/sizes=["']?(\d+)/i.exec(tag)?.[1] || 0);
      const s = (/apple-touch/.test(rel) ? 1000 : 0) + (sz || 32);
      try { cands.push({ u: new URL(href.replace(/&amp;/g, "&"), page.url).href, s }); } catch { /* skip */ }
    }
  }
  cands.sort((a, b) => b.s - a.s);
  cands.push({ u: "https://" + domain + "/apple-touch-icon.png", s: 0 }, { u: "https://" + domain + "/favicon.ico", s: 0 });
  for (const c of cands.slice(0, 6)) {
    if (!c.u.startsWith("https://")) continue;
    const r = await get(c.u, 400_000);
    if (r && IMG.has(r.type) && r.buf.length > 300) return r;
  }
  return null;
}

// 先找 App Store 里的官方 App 图标（最像用户手机上看到的样子）
async function appIcon(name: string) {
  const cjk = /[\u4e00-\u9fff]/.test(name);
  const want = name.toLowerCase().replace(/\s+/g, "").slice(0, cjk ? 3 : 6);
  for (const cc of cjk ? ["cn"] : ["es", "us"]) {
    const r = await get("https://itunes.apple.com/search?entity=software&limit=8&country=" + cc + "&term=" + encodeURIComponent(name), 400_000);
    if (!r) continue;
    let j: any; try { j = JSON.parse(new TextDecoder().decode(r.buf)); } catch { continue; }
    for (const x of j.results || []) {
      const t = (String(x.trackName || "") + String(x.sellerName || "")).toLowerCase().replace(/\s+/g, "");
      if (want.length >= 2 && t.includes(want) && x.artworkUrl512) {
        const im = await get(String(x.artworkUrl512).replace("512x512bb", "180x180bb"), 400_000);
        if (im && IMG.has(im.type)) return im;
      }
    }
  }
  return null;
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  const out = (status: number, body: unknown) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return out(405, { error: "POST only" });

  const who = await fetch(SUPABASE_URL + "/auth/v1/user", {
    headers: { Authorization: req.headers.get("authorization") ?? "", apikey: req.headers.get("apikey") ?? "" },
  });
  if (!who.ok) return out(401, { error: "请重新登录" });

  let b: any;
  try { b = await req.json(); } catch { return out(400, { error: "bad json" }); }
  const name = String(b?.name || "").slice(0, 60);
  const key = keyOf(name);
  if (key.length < 2) return out(200, { url: "" });

  const H = { apikey: SERVICE, Authorization: "Bearer " + SERVICE, "Content-Type": "application/json" };
  const row = await fetch(SUPABASE_URL + "/rest/v1/merchant_logos?select=url,updated_at&key=eq." + encodeURIComponent(key), { headers: H })
    .then((r) => r.ok ? r.json() : []).catch(() => []);
  if (row[0] && (row[0].url || Date.now() - Date.parse(row[0].updated_at) < RETRY_MS)) return out(200, { url: row[0].url || "" });

  let domain = String(b?.domain || "").toLowerCase().replace(/^www\./, "");
  let url = "";
  let ic = await appIcon(name);
  if (!ic) {
    if (!okDomain(domain)) domain = await guessDomain(name);
    if (domain) ic = await findIcon(domain);
  }
  {
    if (ic) {
      const ext = ic.type === "image/jpeg" ? "jpg" : ic.type === "image/webp" ? "webp" : ic.type === "image/gif" ? "gif" : ic.type.includes("icon") ? "ico" : "png";
      const path = key + "." + ext;
      const up = await fetch(SUPABASE_URL + "/storage/v1/object/logos/" + encodeURIComponent(path), {
        method: "POST",
        headers: { apikey: SERVICE, Authorization: "Bearer " + SERVICE, "Content-Type": ic.type, "x-upsert": "true", "cache-control": "31536000" },
        body: ic.buf,
      });
      if (up.ok) url = SUPABASE_URL + "/storage/v1/object/public/logos/" + encodeURIComponent(path);
    }
  }
  await fetch(SUPABASE_URL + "/rest/v1/merchant_logos?on_conflict=key", {
    method: "POST",
    headers: { ...H, Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({ key, name, domain, url, updated_at: new Date().toISOString() }),
  }).catch(() => null);
  return out(200, { url });
});
