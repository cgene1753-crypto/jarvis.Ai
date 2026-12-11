
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json();

        if (!Array.isArray(body.messages)) {
          return Response.json(
            { error: "Invalid messages" },
            { status: 400 }
          );
        }

        return Response.json({
          reply: "JARVIS Worker connection successful. My systems are online."
        });
      } catch {
        return Response.json(
          { error: "Unable to process request" },
          { status: 400 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
