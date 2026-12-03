const axios = require('axios');
 
class WAMWhatsApp {
    constructor(apiKey) {
        if (!apiKey || typeof apiKey !== 'string') {
            throw new Error('A valid WAM API key is required');
        }

        this.apiKey = apiKey;
        this.baseURL = 'https://wam.softncode.com/api';
    }

    async sendMessage(phone, message) {
        if (!phone || typeof phone !== 'string') {
            throw new Error('A valid phone number is required');
        }

        if (!message || typeof message !== 'string') {
            throw new Error('A valid message is required');
        }

        try {
            const response = await axios.post(
                `${this.baseURL}/send`,
                { phone, message },
                {
                    headers: {
                        Authorization: `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    timeout: 30000
                }
            );

            return response.data;

        } catch (error) {
            const apiError = error.response?.data;

            throw new Error(
                apiError?.error ||
                apiError?.message ||
                error.message ||
                'WAM message sending failed'
            );
        }
    }
}

module.exports = WAMWhatsApp;
