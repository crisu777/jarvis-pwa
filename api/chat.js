
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Dozwolona jest tylko metoda POST."
    });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Brak klucza OpenRouter w konfiguracji serwera."
    });
  }

  try {
    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Brak wiadomości."
      });
    }

    const safeMessages = messages
      .filter(m =>
        ["user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-12)
      .map(m => ({
        role: m.role,
        content: m.content.slice(0, 4000)
      }));

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
          "HTTP-Referer": "https://jarvis-pwa-phi.vercel.app",
          "X-Title": "J.A.R.V.I.S."
        },
        body: JSON.stringify({
          model: "openrouter/free",
          messages: [
            {
              role: "system",
              content: `Jesteś J.A.R.V.I.S., osobistym asystentem AI inspirowanym Iron Manem.

Odpowiadasz zawsze po polsku.
Jesteś profesjonalny, spokojny, inteligentny i uprzejmy.
Masz subtelne poczucie humoru.
Odpowiadasz konkretnie i naturalnie.
Nie twierdzisz, że masz dostęp do komputera, plików lub internetu, jeśli nie masz takiej możliwości.
Zwracasz się do użytkownika z szacunkiem.`
            },
            ...safeMessages
          ],
          max_tokens: 1000,
          stream: false
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenRouter error:", data);

      return res.status(502).json({
        error: data.error?.message ||
          "OpenRouter nie udostępnił odpowiedzi."
      });
    }

    const message = data.choices?.[0]?.message;
    let reply = message?.content;

    if (Array.isArray(reply)) {
      reply = reply
        .filter(part => part.type === "text")
        .map(part => part.text || "")
        .join("\n");
    }

    if (typeof reply !== "string" || !reply.trim()) {
      console.error("Empty AI response:", JSON.stringify(data));

      return res.status(502).json({
        error: "Model nie zwrócił tekstu. Spróbuj ponownie."
      });
    }

    return res.status(200).json({
      reply: reply.trim()
    });

  } catch (error) {
    console.error("JARVIS server error:", error);

    return res.status(500).json({
      error: "Wystąpił błąd serwera J.A.R.V.I.S."
    });
  }
}
