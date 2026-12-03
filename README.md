## Getting Started

### 1. Get Your WAM API Key

1. Visit [https://wam.softncode.com](https://wam.softncode.com).
2. Create an account or log in using your email address.
3. Connect your WhatsApp account by scanning the QR code.
4. Open your dashboard and generate or copy your API key.

Keep your API key private. Never share it publicly.

### 2. Install the SDK

Make sure [Node.js](https://nodejs.org/) is installed on your computer.

1. Create a folder for your project.
2. Open **Command Prompt (CMD)** inside that folder.
3. Initialize your Node.js project:

```cmd
npm init -y
```

4. Install the required SDK dependency:

```cmd
npm install axios
```

5. Download the WAM SDK from [GitHub](https://github.com/SoftnCode/wam-whatsapp-api) using **Code → Download ZIP**.
6. Extract the downloaded folder into your project folder.

### 3. Set Your API Key

In the same CMD window, enter the following command:

**Windows CMD:**

```cmd
set WAM_API_KEY=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with the API key copied from your WAM dashboard.

Keep this CMD window open while using the SDK.

### 4. Start Sending WhatsApp Messages

In CMD, run:

```cmd
node examples/send-message.js
```

The program will ask you:

**Enter recipient WhatsApp number:**

Enter the recipient's number with the country code, without the plus sign.

Example:

```text
14155550123 (according to your country pattern without + sign)
```

**Enter your message:**

Type the message you want to send and press Enter.

### 5. Message Sent Successfully!

The SDK will send your message through the WhatsApp account connected to your WAM dashboard and display the API response in CMD.

You can now send WhatsApp messages directly from your Node.js applications using WAM.
