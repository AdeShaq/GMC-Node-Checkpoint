console.log(`hello worlds`)

const name = `Ugo`

const logHello = username => {
    console.log(`Hello Mr ${username}`)
}

logHello(name)

const http = require(`http`)
console.log(http)

http.createServer((req, res) => {
    res.statusCode = 200
    res.setHeader(`Content-Type`, `text/plain`)
    res.end(``);
}).listen(8080, () => {
    console.log(`Server running at port http://localhost:8080`)
});

var generator = require('generate-password');

var password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true
});

// --- Email sending code ---
import { GmailMailer } from 'gmail-node-mailer';

async function sendEmailWithPassword() {
  const mailer = new GmailMailer();
  await mailer.initializeClient({
    gmailSenderEmail: 'kvngshaggy@gmail.com',
    gmailServiceAccountPath: './path/to/your-service-account.json',
  });

  await mailer.sendEmail({
    recipientEmail: 'customer@example.com',
    subject: 'Your Generated Password',
    message: `Your new password is: ${password}`,
    attachments: [] // No attachment needed
  });
}

sendEmailWithPassword().catch(console.error);

