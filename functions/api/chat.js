export async function onRequestPost(context) {
  try {
    const { messages } = await context.request.json();

    if (!Array.isArray(messages)) {
      return Response.json(
        { error: "Invalid messages" },
        { status: 400 }
      );
    }

    return Response.json({
      reply: "JARVIS backend test successful. AI connection is not configured yet."
    });

  } catch {
    return Response.json(
      { error: "Unable to process request" },
      { status: 400 }
    );
  }
}
