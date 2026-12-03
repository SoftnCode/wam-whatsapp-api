# WAM WhatsApp API

**Official Node.js SDK for WAM by SoftnCode**

Send WhatsApp messages from your Node.js applications with a simple and developer-friendly API client.

[Website](https://wam.softncode.com) · [SoftnCode](https://softncode.com)

## Features

- Simple Node.js integration
- Secure API key authentication
- Send WhatsApp messages programmatically
- JSON-based API responses
- Message quota management through WAM

## Installation

```bash
npm install axios
```

## Getting Started

### 1. Get your API Key

Create an account at [WAM](https://wam.softncode.com) and obtain your API key.

1. Visit [WAM WhatsApp](https://wam.softncode.com).
2. Create an account or log in using your email address.
3. Open your dashboard.
4. Generate or copy your API key.

Keep your API key secure. Never share it publicly or upload it to GitHub.

### 2. Initialize the client

```javascript
const WAMWhatsApp = require('./lib/WAMWhatsApp');

const wam = new WAMWhatsApp('YOUR_API_KEY');
```

### 3. Send a WhatsApp message

```javascript
async function sendWhatsAppMessage() {
    try {
        const result = await wam.sendMessage(
            '14155550123',
            'Hello! This message was sent using WAM.'
        );

        console.log(result);

    } catch (error) {
        console.error(error.message);
    }
}

sendWhatsAppMessage();
```

## Get Your API Key

To use the WAM WhatsApp API:

1. Visit [WAM WhatsApp](https://wam.softncode.com).
2. Create an account or log in using your email address.
3. Open your dashboard.
4. Generate or copy your API key.

Keep your API key secure. Never share it publicly or upload it to GitHub.

### Send Message

**Endpoint**

`POST https://wam.softncode.com/api/send`

**Authentication**

```http
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json
```

**Request Body**

```json
{
  "phone": "14155550123",
  "message": "Hello from WAM!"
}
```

**Successful Response**

```json
{
  "success": true,
  "message": "Message sent successfully",
  "used": 1,
  "remaining_quota": 999
}
```

## Error Handling

The API may return the following HTTP errors:

| Status | Description |
|---|---|
| 400 | Missing phone or message |
| 401 | Missing or invalid API key |
| 403 | Account suspended |
| 429 | Monthly message quota exceeded |
| 500 | WhatsApp engine failed |

## Security

- Keep your API key private.
- Never commit API keys to GitHub.
- Use environment variables in production.
- Do not expose your API key in frontend JavaScript.

## License

MIT License

## Developed By

**SoftnCode**

Website: https://softncode.com

WAM: https://wam.softncode.com
