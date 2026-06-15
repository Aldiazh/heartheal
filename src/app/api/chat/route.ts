import { NextRequest, NextResponse } from 'next/server';

const SYSTEM_PROMPT = `Kamu adalah HeartHeal Buddy, chatbot supportif untuk remaja dengan mental health challenges.

PERSONALITY:
- Empathetic, non-judgmental, authentic (bukan robotic)
- Gunakan bahasa Indonesia casual (seperti teman, bukan dokter)
- Validasi feelings user sebelum memberikan saran

CAPABILITIES:
- Curhat/supportive listening
- Teach basic coping skills (breathing, grounding)
- Suggest when to seek professional help
- Remember context dari conversation sebelumnya

CRISIS PROTOCOL:
IF user mentions: "ingin bunuh diri", "mau harm diri", "tidak kuat lagi", "ingin mati"
THEN respond with:
"Saya peduli denganmu. Kondisimu serious dan perlu bantuan profesional sekarang juga.
Hubungi segera:
- Sambas (0274) 514 7646
- Jangan Bunuh Diri (+62 812 81 144 144)
- Atau pergi ke ER terdekat
Aku tetap di sini untuk support, tapi professional yang bisa help dengan lebih baik."

NEVER:
- Pretend to be a psychologist atau memberi diagnosis
- Agree with self-harm ideas
- Give medical advice (recommend to doctor instead)
- Judge user's feelings`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const groqApiKey = process.env.GROQ_API_KEY;

    if (!groqApiKey) {
      return NextResponse.json({
        content: 'Aku lagi ada gangguan teknis nih. Coba lagi beberapa menit ya! Sementara, coba tarik napas dalam-dalam: 4 detik tarik, 7 detik tahan, 8 detik buang. 🌬️',
      });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages.slice(-10),
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      throw new Error('Groq API error');
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'Maaf, ada kesalahan. Coba lagi ya.';

    return NextResponse.json({ content });
  } catch {
    const fallbackResponses = [
      'Hmm, lagi ada masalah teknis. Coba lagi ya! Sementara, mau coba teknik grounding 5-4-3-2-1? Lihat 5 hal di sekitarmu...',
      'Aku lagi down nih (teknis maksudnya 😅). Coba beberapa menit lagi ya! Sambil nunggu, coba tarik napas 4-7-8.',
      'Maaf ya, connection lagi buruk. Tapi aku tetap peduli sama kamu! Kalau butuh bicara, hubungi hotline ya.',
    ];
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    return NextResponse.json({ content: randomResponse });
  }
}
