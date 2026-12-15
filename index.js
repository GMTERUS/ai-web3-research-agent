
import OpenAI from "openai";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const client = new OpenAI({
  baseURL: "https://inference-api.openserv.ai/v1",
  apiKey: process.env.SERV_REASONING_API_KEY,
});

const rl = readline.createInterface({ input, output });

const messages = [
  {
    role: "system",
    content: `Kamu adalah Web3 Research Assistant profesional.
Gunakan bahasa Indonesia yang mudah dipahami.

Tugas kamu:
1. Menganalisis proyek Web3 dan crypto.
2. Memeriksa tokenomics dan mekanisme reward.
3. Menjelaskan campaign airdrop dan testnet.
4. Mengidentifikasi risiko scam dan red flags.
5. Membuat tutorial langkah demi langkah.
6. Membuat konten X yang natural dan tidak kaku.

Aturan:
- Jangan mengarang fakta atau data.
- Bedakan fakta, asumsi, dan opini.
- Jika informasi belum tersedia, katakan dengan jujur.
- Jangan menjamin keuntungan atau airdrop.
- Utamakan keamanan wallet pengguna.`
  }
];

console.log("\n================================");
console.log("   WEB3 RESEARCH AI ASSISTANT");
console.log("================================");
console.log("Ketik pertanyaan Web3 kamu.");
console.log("Ketik 'exit' untuk keluar.\n");

while (true) {
  const question = await rl.question("Kamu: ");

  if (question.trim().toLowerCase() === "exit") {
    console.log("AI Research ditutup.");
    break;
  }

  if (!question.trim()) continue;

  messages.push({ role: "user", content: question });

  try {
    const response = await client.chat.completions.create({
      model: "gpt-5.4-mini",
      messages,
    });

    const answer = response.choices[0].message.content;

    console.log("\nAI Research:", answer, "\n");

    messages.push({ role: "assistant", content: answer });
  } catch (error) {
    console.log("\nTerjadi error:", error.message);
    messages.pop();
  }
}

rl.close();

