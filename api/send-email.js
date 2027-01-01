// api/send-email.js
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Hanya terima request POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, code } = req.body;

  // Setup Pengiriman Email via Gmail
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,       
      pass: process.env.GMAIL_APP_PASS    
    }
  });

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
          <p>Halo <b>${name}</b>,</p>
          <p>Akun Premium Anda telah berhasil diaktifkan.</p>
          <div style="background: #f0f8ff; padding: 15px; border-radius: 10px; margin: 20px 0; font-size: 18px; font-weight: bold; color: #007AFF; border: 1px dashed #007AFF;">
            Kode Akses: ${code}
          </div>
          <p style="font-size: 12px; color: #888;">Jika Anda tidak merasa mendaftar, abaikan email ini.</p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Email terkirim!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Gagal kirim email' });
  }
}
