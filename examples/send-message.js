const readline = require('readline');
const WAMWhatsApp = require('../lib/WAMWhatsApp');

const API_KEY = process.env.WAM_API_KEY;

if (!API_KEY) {
    console.error('Please set your WAM_API_KEY first.');
    process.exit(1);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const wam = new WAMWhatsApp(API_KEY);

rl.question('Enter recipient WhatsApp number (e.g. 14155550123 as per your country without + sign): ', (phone) => {
    rl.question('Enter your message: ', async (message) => {
        try {
            console.log('\nSending message...');

            const result = await wam.sendMessage(phone.trim(), message.trim());

            console.log('\nMessage sent successfully:', result);

        } catch (error) {
            console.error('\nError:', error.message);
        } finally {
            rl.close();
        }
    });
});
