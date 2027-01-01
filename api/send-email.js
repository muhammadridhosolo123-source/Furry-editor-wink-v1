// api/send-email.js
export default async function handler(req, res) {
  // Hanya izinkan POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, code } = req.body;

    // Validasi input
    if (!email || !code || !name) {
      return res.status(400).json({ success: false, error: 'Data tidak lengkap' });
    }

    const BREVO_API_KEY = process.env.BREVO_API_KEY;
    
    if (!BREVO_API_KEY) {
      console.error('ERROR: BREVO_API_KEY tidak ditemukan di Environment Variables');
      return res.status(500).json({ success: false, error: 'Konfigurasi server salah' });
    }

    // Kirim request langsung ke API Brevo (Tanpa library tambahan!)
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': BREVO_API_KEY
      },
      body: JSON.stringify({
        sender: { 
          name: "Furry Editor Wink", 
          email: "noreply@furryeditor.com" 
        },
        to: [
          { 
            email: email, 
            name: name 
          }
        ],
        subject: "✅ Aktivasi Premium Berhasil - Furry Editor Wink v1",
        htmlContent: `
          <div style="font-family: sans-serif; max-width: 400px; margin: auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
            <div style="background: linear-gradient(135deg, #007AFF, #00C6FF); padding: 30px; text-align: center; color: white;">
              <h2 style="margin:0;">🎉 Premium Aktif!</h2>
              <p>Furry Editor Wink v1</p>
            </div>
            <div style="padding: 30px; text-align: center; color: #333;">
              <p>Halo <b>${name}</b>,</p>
              <p>Akun Premium Anda telah berhasil diaktifkan.</p>
              <div style="background: #f0f8ff; padding: 15px; border-radius: 10px; margin: 20px 0; font-size: 18px; font-weight: bold; color: #007AFF; border: 1px dashed #007AFF;">
                Kode Akses: ${code}
              </div>
              <p style="font-size: 12px; color: #888;">Jika Anda tidak merasa mendaftar, abaikan email ini.</p>
            </div>
          </div>
        `
      })
    });

    const data = await response.json();

    if (response.ok) {
      return res.status(200).json({ success: true, message: 'Email terkirim!' });
    } else {
      console.error('Brevo API Error:', data);
      return res.status(500).json({ success: false, error: data.message || 'Gagal kirim email' });
    }

  } catch (error) {
    console.error('SERVER ERROR:', error);
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
}
