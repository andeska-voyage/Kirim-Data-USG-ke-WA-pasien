const express = require('express');
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode'); // Panggil library QR Code

const app = express();
app.use(express.json({ limit: '50mb' }));

let sock;
let currentQR = null;
let isOnline = false;

async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info');
    sock = makeWASocket({
        auth: state,
        printQRInTerminal: false 
    });

    sock.ev.on('creds.update', saveCreds);
    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            // Ubah QR string menjadi gambar Base64
            currentQR = await QRCode.toDataURL(qr);
            isOnline = false;
        }
        
        if (connection === 'close') {
            currentQR = null;
            isOnline = false;
            const shouldReconnect = (lastDisconnect.error)?.output?.statusCode !== DisconnectReason.loggedOut;
            if (shouldReconnect) {
                connectToWhatsApp();
            }
        } else if (connection === 'open') {
            currentQR = null;
            isOnline = true;
            console.log('✅ WhatsApp Gateway Terhubung!');
        }
    });
}

connectToWhatsApp();

// Endpoint cek status & ambil QR
app.get('/status', (req, res) => {
    res.json({ status: isOnline, qr: currentQR });
});

// Endpoint Disconnect / Logout
app.post('/logout', async (req, res) => {
    try {
        if (sock) {
            await sock.logout();
        }
        const authDir = path.resolve('./auth_info');
        if (fs.existsSync(authDir)) {
            fs.rmSync(authDir, { recursive: true, force: true });
        }
        currentQR = null;
        isOnline = false;
        connectToWhatsApp(); 
        res.json({ status: true, message: 'Berhasil logout, QR baru sedang dibuat.' });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
});

// Endpoint kirim gambar
app.post('/send-image', async (req, res) => {
    try {
        const { number, imagesBase64, caption } = req.body;
        
        let formattedNumber = number.replace(/[^0-9]/g, '');
        if (formattedNumber.startsWith('0')) {
            formattedNumber = '62' + formattedNumber.substring(1);
        }

        if(caption) {
            await sock.sendMessage(`${formattedNumber}@s.whatsapp.net`, { text: caption });
        }

        for (const img of imagesBase64) {
            const buffer = Buffer.from(img, 'base64');
            await sock.sendMessage(`${formattedNumber}@s.whatsapp.net`, { image: buffer });
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        res.json({ status: true, message: 'Semua gambar berhasil dikirim' });
    } catch (error) {
        console.error('Error kirim WA:', error);
        res.status(500).json({ status: false, message: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 WA Gateway berjalan di http://localhost:${PORT}`);
});