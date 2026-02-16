# cf_ai_edge_sentry 🛡️

An AI-powered system log analyzer and incident tracker built on the Cloudflare Developer Platform.

## 🚀 Overview
This application serves as an automated SRE (Site Reliability Engineering) assistant. It intercepts log data at the edge, uses LLMs to identify risks, and maintains a stateful count of incidents using high-performance storage.

### Tech Stack
- **Compute:** [Cloudflare Workers](https://workers.cloudflare.com/) (Serverless)
- **AI Model:** Meta **Llama 3.3 70B Instruct** via Workers AI
- **State/Memory:** [Durable Objects](https://developers.cloudflare.com/workers/learning/using-durable-objects/) (Consistent Storage)
- **Language:** TypeScript

## 🛠️ Architecture
1. **User Input:** JSON log lines sent via POST request.
2. **Coordination:** The Worker fetches a global incident counter from a **Durable Object**.
3. **Analysis:** The log + incident count are sent to **Llama 3.3** for security/performance analysis.
4. **Response:** Returns a structured JSON analysis and a persistent incident ID.



## 📖 Setup & Running
### Prerequisites
- Node.js & npm installed
- Cloudflare account with a `workers.dev` subdomain

### Local Development
```bash
# Install dependencies
npm install

# Run remote preview (requires Cloudflare login)
npx wrangler dev src/index.ts --remote

npx wrangler deploy

Invoke-RestMethod -Uri http://localhost:8787/analyze -Method Post -Body '{"logLine": "ERROR: SQL Injection attempt from 192.168.1.5"}' -ContentType "application/json"
---

### **2. `PROMPTS.md` (Required by the Assignment)**
This proves you know how to use AI tools effectively to build software.
```
```markdown
# AI Prompts Used for Development

The following prompts were used to assist in the architecture and debugging of this application:

1. **Architecture:** "How do I implement a global counter in Cloudflare Workers that is consistent across all edge locations? Provide a Durable Object example."
2. **Binding:** "Show the wrangler.toml configuration required to bind Meta Llama 3.3 and a Durable Object named STATS."
3. **TypeScript:** "Resolve the error: 'Cannot find name DurableObjectNamespace' when using @cloudflare/workers-types."
4. **Prompt Engineering:** "Write a system prompt for Llama 3.3 to act as an expert SRE specialized in identifying security anomalies in server logs."