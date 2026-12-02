# AgentSaaS Lite 🚀

Free AI SaaS starter: Next.js 16 + Supabase auth + GPT-4o chat.
Clone it, configure 3 env vars, and you have a working AI SaaS in 30 minutes.

## What's in the free version

- ✅ Supabase auth (email + password)
- ✅ GPT-4o chat with conversation history
- ✅ Clean chat UI
- ✅ Row-level security in Supabase

## What's in the paid version

- 📄 **RAG** — upload documents, agent answers grounded in your data
- 💳 **Stripe** — subscriptions, webhooks, plan gating
- 🏢 **Multi-tenant** — workspaces with row-level isolation
- 📧 **Emails** — welcome, reset, payment (Resend)
- 🔄 **Lifetime updates**

→ **[View paid version on GitHub](https://github.com/Agnes-agenci22/AgentSaaS)**

## Quick start

```bash
# 1. Install
npm install

# 2. Environment
cp .env.example .env
# Fill in: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, OPENAI_API_KEY

# 3. Create Supabase tables (one-time, in Supabase SQL Editor)
# Run:
#   CREATE TABLE chat_messages (
#     id SERIAL PRIMARY KEY,
#     user_id UUID REFERENCES auth.users(id),
#     role TEXT,
#     content TEXT,
#     created_at TIMESTAMPTZ DEFAULT NOW()
#   );

# 4. Run
npm run dev
```

## Tech stack

Next.js 16 · TypeScript · Tailwind CSS · Supabase · OpenAI

## License

MIT — use it, modify it, ship it.
