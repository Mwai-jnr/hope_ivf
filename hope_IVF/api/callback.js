// Step 2 of the admin login: GitHub sends the editor back here with a one-time code.
// We swap it for an access token and hand that to the admin window via postMessage,
// which is the handshake Decap CMS expects.
import { siteOrigin } from "./_lib/origin.js";

function readCookie(req, name) {
  const match = (req.headers.cookie || "").match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? match[1] : null;
}

// JSON for embedding inside <script>, with "<" escaped so it can't close the tag.
const toScript = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

function respond(res, origin, status, content) {
  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Set-Cookie", "decap_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
  res.send(`<!doctype html><html><body><p>Signing you in…</p><script>
(function () {
  var origin = ${toScript(origin)};
  var message = ${toScript(message)};
  function receive(e) {
    if (e.origin !== origin) return;
    window.opener.postMessage(message, origin);
    window.removeEventListener("message", receive);
  }
  window.addEventListener("message", receive);
  window.opener && window.opener.postMessage("authorizing:github", origin);
})();
</script></body></html>`);
}

export default async function handler(req, res) {
  const origin = siteOrigin(req);
  const { code, state } = req.query;

  if (!code || !state || state !== readCookie(req, "decap_oauth_state")) {
    respond(res, origin, "error", { message: "Login expired or was tampered with. Please try again." });
    return;
  }

  try {
    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: `${origin}/api/callback`,
      }),
    });
    const data = await response.json();

    if (!data.access_token) {
      respond(res, origin, "error", { message: data.error_description || "GitHub login failed." });
      return;
    }
    respond(res, origin, "success", { token: data.access_token, provider: "github" });
  } catch {
    respond(res, origin, "error", { message: "Could not reach GitHub. Please try again." });
  }
}
