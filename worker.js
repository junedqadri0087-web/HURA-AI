
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const headers = {
      ...corsHeaders,
      "Content-Type": "application/json"
    };

    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        app: "HURA AI",
        status: "Backend ready",
        engine: "Not connected yet"
      }, { headers });
    }

    if (url.pathname === "/generate" && request.method === "POST") {
      let data;

      try {
        data = await request.json();
      } catch {
        return Response.json(
          { error: "Invalid JSON request" },
          { status: 400, headers }
        );
      }

      if (!data.prompt || !data.prompt.trim()) {
        return Response.json(
          { error: "Please enter a video prompt" },
          { status: 400, headers }
        );
      }

      return Response.json({
        app: "HURA AI",
        message: "Request received",
        prompt: data.prompt,
        status: "AI engine not connected yet"
      }, { headers });
    }

    return Response.json(
      { app: "HURA AI", message: "API is running" },
      { headers }
    );
  }
};
