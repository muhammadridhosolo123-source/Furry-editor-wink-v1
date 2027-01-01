// api/send-email.js
const SibApiV3Sdk = require('sib-api-v3-sdk');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, code } = req.body;
    if (!email || !code) {
      return res.status(400).json({ success: false, error: 'Data tidak lengkap' });
    }

    // Setup Brevo API
    const defaultClient = SibApiV3Sdk.ApiClient.instance;
    const apiKey = defaultClient.authentications['apiKey'];
    apiKey.apiKey = process.env.BREVO_API_KEY;

    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
    
    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = { email: "noreply@furryeditor.com", name: "Furry Editor Wink" };
    sendSmtpEmail.to = [{ email: email, name: name }];
    sendSmtpEmail.subject = "✅ Aktivasi Premium Berhasil - Furry Editor Wink v1";
    sendSmtpEmail.htmlContent = `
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
    `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);
    return res.status(200).json({ success: true, message: 'Email terkirim!' });

  } catch (error) {
    console.error('BREVO ERROR:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
