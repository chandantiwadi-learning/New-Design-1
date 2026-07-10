const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const nodemailer = require('nodemailer');
const svgCaptcha = require('svg-captcha');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const SECRET = process.env.JWT_SECRET || 'hex-india-fasteners-super-secret-key-123';

app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Captcha generation route
app.get('/api/captcha', (req, res) => {
  const captcha = svgCaptcha.create({
    size: 5,
    noise: 3,
    width: 200,
    height: 60,
    background: '#ffffff'
  });

  const expires = Date.now() + 5 * 60 * 1000; // 5 minutes expiration
  const data = `${captcha.text.toLowerCase()}.${expires}`;
  const signature = crypto.createHmac('sha256', SECRET).update(data).digest('hex');
  const token = `${data}.${signature}`;

  res.cookie('captcha', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 5 * 60 * 1000 // 5 minutes cookie
  });

  res.type('svg');
  res.status(200).send(captcha.data);
});

// Contact submission endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, security_code, message } = req.body;

  // 1. Check captcha cookie exists
  const captchaCookie = req.cookies.captcha;
  if (!captchaCookie) {
    return res.status(400).json({ success: false, message: 'Captcha session expired. Please reload captcha.' });
  }

  // 2. Validate captcha signature
  const [text, expires, signature] = captchaCookie.split('.');
  if (Date.now() > parseInt(expires)) {
    return res.status(400).json({ success: false, message: 'Captcha expired. Please reload captcha.' });
  }

  const checkData = `${text}.${expires}`;
  const expectedSignature = crypto.createHmac('sha256', SECRET).update(checkData).digest('hex');
  if (expectedSignature !== signature) {
    return res.status(400).json({ success: false, message: 'Security token mismatch. Please reload captcha.' });
  }

  // 3. Compare user security code
  if (!security_code || security_code.toLowerCase() !== text) {
    return res.status(400).json({ success: false, message: 'Sorry, you have provided an invalid security code' });
  }

  // 4. Construct original design email table markup
  const emailHtml = `
<html>
<head>
<style>
.new_test { font-family: Calibri; font-style: italic; font-size: 10px; }
</style>
</head>
<body>
<center>
<table rules="all" style="border: 0px solid #666;" border="0" cellpadding="3" cellspacing="3" width="600px" class="new_test">
  <tr style="background: #eee;">
    <td colspan="2">
      <a href="http://hexindiafasteners.com/" target="_blank">
        <img src="http://hexindiafasteners.com/images/logo1-2.png" width="250px" alt="Logo">
      </a>
      <a href="http://hexindiafasteners.com" target="_blank" style="text-decoration:none;">
        <strong><center>www.hexindiafasteners.com</center></strong>
      </a>
    </td>
  </tr>
  <tr><td colspan="2" align="center">&nbsp;</td></tr>
  <tr><td colspan="2" style="text-decoration:none;">Product Enquiry Details - www.hexindiafasteners.com</td></tr>
  <tr><td colspan="2">&nbsp;</td></tr>
  <tr><td width="20%"><strong>Name</strong></td><td width="80%">${name}</td></tr>
  <tr><td width="20%"><strong>Email ID</strong></td><td width="80%">${email}</td></tr>
  <tr><td width="20%"><strong>Mobile No</strong></td><td width="80%">${phone}</td></tr>
  <tr><td width="20%"><strong>Message</strong></td><td width="80%">${message}</td></tr>
</table>
</center>
</body>
</html>
  `;

  // 5. Send email via Nodemailer
  const mailTo = process.env.EMAIL_TO || 'amit@ecosteels.com';
  const mailBcc = process.env.EMAIL_BCC || 'nuwebwave@gmail.com';

  // Fallback logs writer for local development if SMTP not configured
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort) || 587,
        secure: smtpPort === '465',
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      await transporter.sendMail({
        from: `"${name}" <${email}>`,
        to: mailTo,
        bcc: mailBcc,
        replyTo: email,
        subject: 'Product Enquiry Details - www.hexindiafasteners.com',
        html: emailHtml
      });

      console.log(`Email successfully sent for ${name} using SMTP.`);
    } catch (mailErr) {
      console.error('SMTP sending failed, writing to log file. Error:', mailErr);
      writeToLogFile(name, email, phone, message, emailHtml);
    }
  } else {
    // Write to local logs for testing
    writeToLogFile(name, email, phone, message, emailHtml);
  }

  // Clear captcha cookie on successful submission
  res.clearCookie('captcha');
  res.status(200).json({ success: true, message: 'Message sent successfully.' });
});

function writeToLogFile(name, email, phone, message, emailHtml) {
  const logDir = path.join(__dirname, 'logs');
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }
  const logFilePath = path.join(logDir, 'emails.log');
  const timestamp = new Date().toISOString();
  const logEntry = `[${timestamp}] Contact Inquiry Submitted:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}\nHTML Preview:\n${emailHtml}\n------------------------------------------\n`;
  
  fs.appendFileSync(logFilePath, logEntry, 'utf8');
  console.log(`SMTP settings not fully configured. Email details written to local server log: ${logFilePath}`);
}

app.listen(PORT, () => {
  console.log(`Express API Server running on port ${PORT}`);
});
