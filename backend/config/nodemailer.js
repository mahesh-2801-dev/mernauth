import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Debug - Environment Variables:');
console.log('SMTP_USER:', process.env.SMTP_USER);
console.log('SMTP_PASS:', process.env.SMTP_PASS ? '***hidden***' : 'NOT SET');
console.log('SENDER_MAIL:', process.env.SENDER_MAIL);
console.log('NODE_ENV:', process.env.NODE_ENV);

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: false, // This fixes the certificate issue
    ciphers: 'SSLv3'
  },
  requireTLS: true
});

// Test the transporter configuration
const testEmail = async () => {
  try {
    console.log('🔍 Testing SMTP connection...');
    await transporter.verify();
    console.log('✅ Brevo SMTP connection successful');
    
    // Send a test email
    console.log('📧 Sending test email...');
    const testResult = await transporter.sendMail({
      from: `"Test App" <${process.env.SENDER_MAIL}>`,
      to: process.env.SENDER_MAIL, // Send to yourself
      subject: 'Test Email - SMTP Working',
      html: `
        <h2>🎉 SMTP Configuration Test</h2>
        <p>If you receive this email, your SMTP configuration is working correctly!</p>
        <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
      `,
      text: 'SMTP Configuration Test - If you receive this email, your SMTP is working!'
    });
    
    console.log('✅ Test email sent successfully!');
    console.log('📧 Message ID:', testResult.messageId);
    console.log('📧 Response:', testResult.response);
    
  } catch (error) {
    console.log('❌ SMTP Error:', error.message);
    console.log('❌ Full Error:', error);
    
    // Common error solutions
    if (error.code === 'EAUTH') {
      console.log('🔧 Solution: Check your SMTP_USER and SMTP_PASS credentials');
    } else if (error.code === 'ENOTFOUND') {
      console.log('🔧 Solution: Check your internet connection and SMTP host');
    } else if (error.responseCode === 550) {
      console.log('🔧 Solution: Verify your sender email in Brevo dashboard');
    }
  }
};

// Test connection on startup
testEmail();

export default transporter;