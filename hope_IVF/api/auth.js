// Step 1 of the admin login (/admin): send the editor to GitHub to sign in.
// Requires GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in the Vercel project settings.
import crypto from "node:crypto";
import { siteOrigin } from "./_lib/origin.js";

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send("GITHUB_CLIENT_ID is not configured.");
    return;
  }

  const state = crypto.randomBytes(16).toString("hex");
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${siteOrigin(req)}/api/callback`,
    scope: process.env.GITHUB_OAUTH_SCOPE || "public_repo,user",
    state,
  });

  res.setHeader(
    "Set-Cookie",
    `decap_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`
  );
  res.redirect(302, `https://github.com/login/oauth/authorize?${params}`);
}
