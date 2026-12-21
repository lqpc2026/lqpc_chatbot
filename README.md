# LQPC Chat Assistant — Setup Guide

Your website stays on GitHub exactly as it is. This small project goes in its OWN new GitHub repo and is hosted by Netlify. It holds your Anthropic key safely and answers visitor questions.

## What's in this folder
- `netlify/functions/chat.mjs` — the back end. Contains the assistant's instructions (services, pricing, rules).
- `public/chat-widget.js` — the chat bubble that appears on your site.
- `netlify.toml`, `package.json`, `public/index.html` — Netlify settings. Don't edit.

## Step 1: Create the key and a spending limit (Anthropic Console)
1. Console > **Keys & access** > create a new key named `lqpc-website-chat`. Copy it somewhere private. Never paste it into a chat, email, or website file.
2. Console > **Spending**: set a monthly spend limit (for example $10) so costs can't run away.
3. Console banner: ask support to turn auto-reload back on, or watch your balance.

## Step 2: Put this project on GitHub
1. On GitHub create a **new repository** (for example `lqpc-chatbot`). Keep it separate from your website repo. Private is fine.
2. Upload everything in this folder (keep the folder structure: `netlify/functions/chat.mjs` and `public/chat-widget.js` must stay in their folders).

## Step 3: Connect it to Netlify
1. Netlify > **Add new site > Import an existing project > GitHub** > choose `lqpc-chatbot`.
2. Leave the build settings as they are and deploy.
3. Site configuration > **Environment variables** > add:
   - `ANTHROPIC_API_KEY` = your key
4. **Deploys > Trigger deploy** so the key is picked up.
5. Note your Netlify address (like `https://something.netlify.app`).

## Step 4: Add the bubble to your website
Send me your Netlify address and I'll add this line to your site's `index.html` just before `</body>` (or paste it yourself):

    <script src="https://YOUR-NETLIFY-ADDRESS/chat-widget.js" defer></script>

Upload the updated `index.html` to GitHub as usual.

## Step 5: Test on your live site
Ask about pricing, a community you serve, something it shouldn't know ("How much insurance coverage do you carry?"), and an off-topic question. It should answer from your site and send unknown things to you and Kathy.

## Good to know
- **Changing what it says:** edit the text inside `SYSTEM_PROMPT` in `chat.mjs` (pricing, areas, rules), commit to GitHub, and Netlify redeploys on its own. Update it whenever your pricing changes.
- **Cost control:** it uses the low-cost Haiku model, short answers, and a 12-message memory. Change the model with an environment variable named `CHAT_MODEL`.
- **Who can use it:** the back end only answers requests coming from laquintapropertyconcierge.com. For testing from another address, add `ALLOWED_ORIGINS` (comma separated) in Netlify.
- **Privacy:** conversations are not stored by this project. The widget tells visitors it's an AI and not to share personal details. Netlify and Anthropic keep their own logs under their policies, so you may want a line about the chat assistant in your Privacy Policy.
- **Spending limit still matters:** the origin check blocks casual misuse but isn't a lock. The monthly limit in Step 1 is your real safety net.
