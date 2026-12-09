const JARVIS_AI = {
  endpoint: "/api/chat",

  async ask(messages) {
    try {
      const response = await fetch(this.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ messages })
      });

      if (!response.ok) {
        throw new Error("AI service unavailable");
      }

      const data = await response.json();
      return data.reply;

    } catch (error) {
      console.error("JARVIS AI:", error);
      return "My AI connection is not ready yet. My systems are standing by.";
    }
  }
};
