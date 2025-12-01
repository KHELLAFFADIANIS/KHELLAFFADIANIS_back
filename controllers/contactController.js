const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

async function sendEmail(opts){
  // Use SendGrid API Key if provided or fallback to SMTP via nodemailer
  const sendgridKey = process.env.SENDGRID_API_KEY;
  if(sendgridKey){
    // Using nodemailer with SendGrid SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.sendgrid.net',
      port: 587,
      auth: { user: 'apikey', pass: sendgridKey }
    });
    return transporter.sendMail(opts);
  } else if(process.env.SMTP_HOST){
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
    return transporter.sendMail(opts);
  } else {
    console.warn('No mailer configured. Skipping email send.');
    return null;
  }
}

exports.postContact = async (req, res) => {
  try{
    const { name, email, message } = req.body;
    if(!name || !email || !message) return res.status(400).json({ error: 'Missing fields' });
    const c = new Contact({ name, email, message });
    await c.save();

    // send email to admin if configured
    const admin = process.env.ADMIN_EMAIL;
    if(admin){
      const mailOpts = {
        from: process.env.ADMIN_EMAIL,
        to: admin,
        subject: `New contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      };
      try { await sendEmail(mailOpts); } catch(err){ console.error('Email send failed', err); }
    }

    return res.json({ ok: true, saved: true });
  } catch(err){
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
