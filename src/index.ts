export interface Env {
  AI: any;
  STATS: DurableObjectNamespace;
}

export class IncidentStats {
  state: DurableObjectState;
  constructor(state: DurableObjectState) {
    this.state = state;
  }
  async fetch(request: Request) {
    let value: number = (await this.state.storage.get("count")) || 0;
    value++;
    await this.state.storage.put("count", value);
    return new Response(value.toString());
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    if (url.pathname === "/analyze" && request.method === "POST") {
      try {
        const { logLine } = await request.json() as { logLine: string };

        // 1. Increment incident count via Durable Object
        const id = env.STATS.idFromName("global-stats");
        const obj = env.STATS.get(id);
        const statsRes = await obj.fetch(request);
        const totalIncidents = await statsRes.text();

        // 2. Run LLM Analysis
        const answer = await env.AI.run("@cf/meta/llama-3.3-70b-instruct", {
          messages: [
            { role: "system", content: "You are a Senior SRE. Analyze the following log line for security risks or performance issues. Be concise." },
            { role: "user", content: `Log Line: ${logLine} (Incident #${totalIncidents})` }
          ]
        });

        return Response.json({
          success: true,
          analysis: answer.response,
          incident_id: totalIncidents
        });
      } catch (e) {
        return Response.json({ error: "Invalid JSON or Log Data" }, { status: 400 });
      }
    }
    return new Response("Edge-Sentry AI: Send a POST to /analyze to start.");
  }
};