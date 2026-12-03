
const WAMWhatsApp = require('../lib/WAMWhatsApp');

// Replace with your actual WAM API key
const API_KEY = process.env.WAM_API_KEY;

const wam = new WAMWhatsApp(API_KEY);

async function main() {
    try {
        const result = await wam.sendMessage(
            '14155550123',
            'Hello! Testing WAM WhatsApp API.'
        );

        console.log('Message sent:', result);

    } catch (error) {
        console.error('Error:', error.message);
    }
}

main();
