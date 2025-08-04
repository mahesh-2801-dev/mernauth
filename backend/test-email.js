// test-email.js - Create this file in your backend root directory
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔍 Testing Brevo SMTP Configuration...');
console.log('SMTP_USER:', process.env.SMTP_USER);
console.log('SENDER_MAIL:', process.env.SENDER_MAIL);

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
  requireTLS: true,
  debug: true,
  logger: true
});

const runTest = async () => {
  try {
    // Step 1: Verify connection
    console.log('\n🔍 Step 1: Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection verified!');

    // Step 2: Send test email
    console.log('\n📧 Step 2: Sending test email...');
    const result = await transporter.sendMail({
      from: `"Your App" <${process.env.SENDER_MAIL}>`,
      to: process.env.SENDER_MAIL, // Send to yourself first
      subject: `Test Email - ${new Date().toLocaleString()}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2 style="color: #4F46E5;">🎉 SMTP Test Successful!</h2>
          <p>Your Brevo SMTP configuration is working correctly.</p>
          <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
          <p><strong>From:</strong> ${process.env.SENDER_MAIL}</p>
          <p><strong>SMTP User:</strong> ${process.env.SMTP_USER}</p>
        </div>
      `,
      text: `SMTP Test Successful! Timestamp: ${new Date().toISOString()}`
    });

    console.log('✅ Email sent successfully!');
    console.log('📧 Message ID:', result.messageId);
    console.log('📧 Response:', result.response);
    console.log('\n🎉 Your email configuration is working! Check your inbox.');

  } catch (error) {
    console.log('\n❌ Email test failed:');
    console.log('Error Code:', error.code);
    console.log('Error Message:', error.message);
    console.log('Response Code:', error.responseCode);
    
    // Provide specific solutions based on error
    if (error.code === 'EAUTH') {
      console.log('\n🔧 SOLUTION: Authentication failed');
      console.log('   - Check your SMTP_USER and SMTP_PASS in .env file');
      console.log('   - Verify credentials in Brevo dashboard');
    } else if (error.responseCode === 550) {
      console.log('\n🔧 SOLUTION: Sender not authorized');
      console.log('   - Add and verify your sender email in Brevo dashboard');
      console.log('   - Go to: Brevo Dashboard > Senders & IP > Add sender');
    } else if (error.code === 'ENOTFOUND') {
      console.log('\n🔧 SOLUTION: Network/DNS issue');
      console.log('   - Check your internet connection');
      console.log('   - Try different SMTP host or port');
    } else if (error.code === 'ESOCKET') {
      console.log('\n🔧 SOLUTION: Certificate/TLS issue');
      console.log('   - Fixed with rejectUnauthorized: false');
    }
    
    console.log('\nFull error details:', error);
  }
};

runTest();