import express from 'express';
import QRCode from 'qrcode';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve static files from public directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(join(__dirname, 'public')));

// QR Code Generation Endpoint
app.post('/generate', async (req, res) => {
    try {
        const { ssid, password, encryption = 'WPA' } = req.body;

        if (!ssid) {
            res.status(400).json({ error: 'SSID is required' });
            return;
        }

        // WIFI:S:MySSID;T:WPA;P:MyPass;;
        const wifiString = `WIFI:S:${ssid};T:${encryption};P:${password};;`;

        // Generate QR code to Data URL (Base64)
        const qrCodeUrl = await QRCode.toDataURL(wifiString, {
            width: 400,
            color: {
                dark: '#000000',
                light: '#00000000' // Transparent background
            }
        });

        res.json({ qrCodeUrl });

    } catch (error) {
        console.error('QR Gen Error:', error);
        res.status(500).json({ error: 'Failed to generate QR code' });
    }
});

app.listen(port, () => {
    console.log(`GuestPass running at http://localhost:${port}`);
});
