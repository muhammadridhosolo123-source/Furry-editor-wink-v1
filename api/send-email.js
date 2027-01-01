import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Hanya izinkan metode POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, code } = req.body;

    // Validasi input sederhana
    if (!email || !code) {
      return res.status(400).json({ success: false, error: 'Data tidak lengkap' });
    }

    // Setup Transporter Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASS
      }
    });

    // Opsi Email
    const mailOptions = {
      from: `"Furry Editor Wink" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: '✅ Aktivasi Premium Berhasil - Furry Editor Wink v1',
      html: `
        <div style="font-family: sans-serif; max-width: 400px; margin: auto; background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          <div style="background: linear-gradient(135deg, #007AFF, #00C6FF); padding: 30px; text-align: center; color: white;">
            <h2 style="margin:0;">🎉 Premium Aktif!</h2>
            <p>Furry Editor Wink v1</p>
          </div>
          <div style="padding: 30px; text-align: center; color: #333;">
            <p>Halo <b>${name || 'User'}</b>,</p>
            <p>Akun Premium Anda telah berhasil diaktifkan.</p>
            <div style="background: #f0f8ff; padding: 15px; border-radius: 10px; margin: 20px 0; font-size: 18px; font-weight: bold; color: #007AFF; border: 1px dashed #007AFF;">
              Kode Akses: ${code}
            </div>
            <p style="font-size: 12px; color: #888;">Jika Anda tidak merasa mendaftar, abaikan email ini.</p>
          </div>
        </div>
      `
    };

    // Kirim Email
    await transporter.sendMail(mailOptions);
    
    return res.status(200).json({ success: true, message: 'Email terkirim!' });

  } catch (error) {
    console.error('ERROR KIRIM EMAIL:', error);
    return res.status(500).json({ 
      success: false, 
      error: 'Gagal mengirim email',
      debug: error.message // Ini bantu kita tahu error apa
    });
  }
}
