// api/send-email.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, code } = req.body;
    if (!email || !code || !name) {
      return res.status(400).json({ success: false, error: 'Data tidak lengkap' });
    }

    const BREVO_API_KEY = process.env.BREVO_API_KEY;
    
    if (!BREVO_API_KEY) {
      console.error('ERROR: BREVO_API_KEY tidak ditemukan');
      return res.status(500).json({ success: false, error: 'Server Error: Missing API Key' });
    }

    // Kirim request langsung ke Brevo API
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': BREVO_API_KEY
      },
      body: JSON.stringify({
        sender: { name: "Furry Editor Wink", email: "noreply@furryeditor.com" },
        to: [{ email: email, name: name }],
        subject: "✅ Aktivasi Premium Berhasil - Furry Editor Wink v1",
        htmlContent: `
          <div style="font-family: sans-serif; max-width: 400px; margin: auto; background: #fff; border-radius: 20px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #007AFF, #00C6FF); padding: 30px; text-align: center; color: white;">
              <h2 style="margin:0;">🎉 Premium Aktif!</h2>
            </div>
            <div style="padding: 30px; text-align: center; color: #333;">
              <p>Halo <b>${name}</b>,</p>
              <p>Akun Premium Anda telah berhasil diaktifkan.</p>
              <div style="background: #f0f8ff; padding: 15px; border-radius: 10px; margin: 20px 0; font-size: 18px; font-weight: bold; color: #007AFF;">
                Kode Akses: ${code}
              </div>
            </div>
          </div>
        `
      })
    });

    const data = await response.json();

    if (response.ok) {
      return res.status(200).json({ success: true, message: 'Email terkirim!' });
    } else {
      console.error('Brevo Error:', data);
      return res.status(500).json({ success: false, error: data.message || 'Gagal kirim email' });
    }

  } catch (error) {
    console.error('Server Error:', error);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
}
