/// <reference types="@cloudflare/workers-types" />

interface Env {
  AI?: any;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json; charset=utf-8',
  };

  try {
    const body: { mode?: string; input?: string; style?: string } = await request.json();
    const mode = body.mode || 'hoax-decoder';
    const rawInput = (body.input || '').trim();
    const style = body.style || 'formal-agensi';

    if (!rawInput || rawInput.length < 10) {
      return new Response(
        JSON.stringify({
          error: 'Teks input terlalu pendek. Masukkan minimal 10 karakter untuk dianalisis.',
        }),
        { status: 400, headers: corsHeaders }
      );
    }

    const input = rawInput.slice(0, 3000); // Guardrails against excessive tokens

    // 1. If Cloudflare Workers AI is bound, execute Llama 3.1 8B Instruct
    if (env.AI) {
      try {
        let systemPrompt = '';
        let userPrompt = '';

        if (mode === 'hoax-decoder') {
          systemPrompt = `Anda adalah analis fakta jurnalisme investigasi pop-kultur dari NgeGhibah.com. 
Tugas Anda menganalisis teks berita, broadcast WA, atau rumor selebritas yang diberikan, memisahkan fakta material dari clickbait emosional.
Gunakan Bahasa Indonesia santai namun tajam, objektif, tanpa fitnah.
Kembalikan format JSON persis:
{
  "dudukPerkara": "Ringkasan 2-3 kalimat apa yang sebenarnya terjadi.",
  "klaimKritis": ["Klaim 1 yang perlu bukti", "Klaim 2 yang meragukan"],
  "indikatorClickbait": ["Kata sensasional atau manipulasi emosi yang terdeteksi"],
  "ghibahMeter": "FAKTA_TERVERIFIKASI" | "JEJAK_DIGITAL" | "MENUNGGU_TANGGAPAN" | "RUMOR_BELUM_TERBUKTI",
  "ghibahMeterScore": 30, // 0-100
  "rekomendasiWarganet": "1 kalimat himbauan kritis untuk netizen."
}`;
          userPrompt = `Analisis teks berikut:\n"""\n${input}\n"""`;
        } else {
          // Mode: 'klarifikasi'
          systemPrompt = `Anda adalah generator surat klarifikasi dan permintaan maaf publik bernada satir khas warganet Indonesia dari NgeGhibah.com.
Gaya bahasa: ${style === 'jaksel' ? 'Campuran Bahasa Indonesia dan slang Jaksel (which is, literally, honesty, etc.) santai tapi sok intelek.' : style === 'baju-putih' ? 'Gaya video permintaan maaf memakai kemeja putih polos, nada sangat melas, pasrah, dan berjanji memperbaiki diri.' : 'Gaya siaran pers agensi manajemen resmi yang sangat kaku, legalistik, menggunakan frasa formal dan menuntut perlindungan privasi artis.'}
Tulis surat pernyataan 3 paragraf yang menggelitik, satir, namun tetap mengedukasi publik tentang etika bertanggung jawab.`;
          userPrompt = `Buat draf surat klarifikasi satir berdasarkan skenario berikut:\n"""\n${input}\n"""`;
        }

        const aiResponse: any = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          max_tokens: 800,
          temperature: 0.4,
        });

        const rawText = aiResponse?.response || '';

        // If hoax-decoder and valid JSON returned, parse it
        if (mode === 'hoax-decoder') {
          try {
            const jsonMatch = rawText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const parsed = JSON.parse(jsonMatch[0]);
              return new Response(
                JSON.stringify({ success: true, aiPowered: true, data: parsed }),
                { status: 200, headers: corsHeaders }
              );
            }
          } catch {}
        }

        return new Response(
          JSON.stringify({
            success: true,
            aiPowered: true,
            resultText: rawText,
          }),
          { status: 200, headers: corsHeaders }
        );
      } catch (err: any) {
        // Fall through to heuristic fallback
      }
    }

    // 2. High-Fidelity Heuristic Rule-Based Fallback (Zero-500 Guarantee)
    if (mode === 'hoax-decoder') {
      const clickbaitWords = [
        'geger',
        'mengejutkan',
        'bikin melongo',
        'ternyata sosok ini',
        'tak disangka',
        'waspada',
        'viral',
        'terciduk',
        'parah',
        'skandal',
      ];
      const foundClickbait = clickbaitWords.filter((w) =>
        input.toLowerCase().includes(w)
      );

      const sentences = input.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
      const leadSentence = sentences[0] || 'Informasi yang beredar di media sosial.';

      const hasOfficialProof =
        /polisi|pengadilan|resmi|klarifikasi langsung|sidang|dokumen/i.test(input);
      const isViralRumor = /katanya|konon|kabarnya|isu|diduga|gosip/i.test(input);

      let meter = 'MENUNGGU_TANGGAPAN';
      let score = 50;

      if (hasOfficialProof && !isViralRumor) {
        meter = 'FAKTA_TERVERIFIKASI';
        score = 85;
      } else if (isViralRumor || foundClickbait.length >= 2) {
        meter = 'RUMOR_BELUM_TERBUKTI';
        score = 25;
      }

      return new Response(
        JSON.stringify({
          success: true,
          aiPowered: false,
          data: {
            dudukPerkara: `Duduk perkara terpusat pada narasi: "${leadSentence}". Informasi ini membutuhkan penelusuran bukti material awal sebelum disebarluaskan lebih lanjut.`,
            klaimKritis: [
              'Ketiadaan pernyataan tertulis resmi dari pihak pertama atau perwakilan hukum.',
              'Potensi pemotongan kronologi rekaman video atau tangkapan layar di luar konteks aslinya.',
            ],
            indikatorClickbait:
              foundClickbait.length > 0
                ? foundClickbait.map((w) => `Penggunaan kata hiperbolis: "${w}"`)
                : ['Judul atau narasi cenderung mengeksploitasi rasa penasaran publik.'],
            ghibahMeter: meter,
            ghibahMeterScore: score,
            rekomendasiWarganet:
              'Tahan jempol dari membagikan postingan sebelum ada konfirmasi resmi dari akun centang biru para pihak terkait.',
          },
        }),
        { status: 200, headers: corsHeaders }
      );
    } else {
      // Satirical Clarification Fallback Generator
      let statement = '';
      if (style === 'jaksel') {
        statement = `SURAT PERNYATAAN RESMI (WHICH IS SANGAT PERSONAL)

Pertama-tama, I just want to address the elephant in the room terkait isu yang lagi trending topic di timeline kalian. Honestly, I'm truly deeply sorry kalau kegaduhan ini bikin kalian uncomfortable and somehow draining your energy. 

Actually, duduk perkaranya itu pure miscommunication between my circle and the internal team. We were just trying to express our thoughts secara raw, tapi apparently konteksnya missing and dipelintir by some netizen yang overthinking. 

Moving forward, I will take time to reflect, heal, and learn to be a better human being. Thank you so much buat kalian yang still support and giving me constructive space to grow. Peace and love always.`;
      } else if (style === 'baju-putih') {
        statement = `PERMINTAAN MAAF TERBUKA (DENGAN BERSERAGAM KEMEJA PUTIH POLOS)

Bismillah. Selamat sore kepada seluruh masyarakat, netizen yang budiman, dan keluarga besar yang saya cintai.

Melalui video dan pernyataan tertulis ini, dari lubuk hati yang paling dalam, saya mengakui kesalahan saya. Saya memohon maaf yang sebesar-besarnya atas kegaduhan, kekecewaan, dan keresahan yang timbul akibat kecerobohan saya beberapa hari ke belakang. 

Saya sadar bahwa saya hanyalah manusia biasa yang tidak luput dari khilaf dan kebodohan. Tidak ada niat sedikit pun dari saya untuk merugikan siapa pun. Segala konsekuensi moral maupun sanksi sosial akan saya jalani dengan lapang dada.

Mulai hari ini, saya akan menonaktifkan media sosial untuk sementara waktu demi introspeksi diri dan memperbaiki ibadah saya. Mohon doanya agar saya bisa menjadi pribadi yang lebih bijak. Terima kasih.`;
      } else {
        statement = `SIARAN PERS RESMI MANAJEMEN HUKUM

Nomor: 014/PR-LEGAL/NGB/2026
Perihal: Klarifikasi dan Hak Jawab atas Beredarnya Informasi Publik

Menanggapi maraknya spekulasi dan potongan materi digital yang beredar di sejumlah kanal media sosial tanpa konfirmasi resmi, kami selaku kuasa manajemen menyatakan sikap sebagai berikut:

1. Bahwa narasi yang mengaitkan talent kami dengan insiden yang dimaksud adalah TIDAK BENAR dan merupakan disinformasi sepihak yang telah dipotong dari kronologi utuh.
2. Kami mengimbau kepada seluruh pegiat media massa dan warganet untuk menghormati privasi para pihak, mematuhi Kode Etik Jurnalistik, dan tidak menyebarluaskan materi yang belum teruji kebenarannya.
3. Manajemen saat ini sedang berkoordinasi dengan tim hukum untuk mencatat seluruh jejak digital yang berpotensi melanggar ketentuan pencemaran nama baik sesuai peraturan perundang-undangan.

Demikian pernyataan ini kami sampaikan agar menjadi perhatian bersama demi menjaga ketertiban ruang publik digital.`;
      }

      return new Response(
        JSON.stringify({
          success: true,
          aiPowered: false,
          resultText: statement,
        }),
        { status: 200, headers: corsHeaders }
      );
    }
  } catch (error: any) {
    return new Response(
      JSON.stringify({
        error: 'Terjadi kesalahan internal saat memproses data analitik.',
        details: error?.message,
      }),
      { status: 500, headers: corsHeaders }
    );
  }
};

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
};
