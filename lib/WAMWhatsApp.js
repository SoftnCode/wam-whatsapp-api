
const axios = require('axios');

class WAMWhatsApp {
    constructor(apiKey) {
        if (!apiKey) {
            throw new Error('WAM API key is required');
        }

        this.apiKey = apiKey;
        this.baseURL = 'https://wam.softncode.com/api';
    }

    async sendMessage(phone, message) {
        try {
            const response = await axios.post(
                `${this.baseURL}/send`,
                { phone, message },
                {
                    headers: {
                        Authorization: `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            return response.data;

        } catch (error) {
            throw new Error(
                error.response?.data?.error ||
                error.message ||
                'WAM message sending failed'
            );
        }
    }
}

module.exports = WAMWhatsApp;
