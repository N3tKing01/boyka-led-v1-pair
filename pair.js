const PastebinAPI = require('pastebin-js');
const pastebin = new PastebinAPI('EMWTMkQAVfJa9kM-MRUrxd5Oku1U7pgL');
const { makeid } = require('./id');
const express = require('express');
const fs = require('fs');
let router = express.Router();
const pino = require('pino');
const {
    default: JoshKing_Tech,
    useMultiFileAuthState,
    delay,
    makeCacheableSignalKeyStore,
    Browsers
} = require('@whiskeysockets/baileys');

function removeFile(FilePath) {
    if (!fs.existsSync(FilePath)) return false;
    fs.rmSync(FilePath, { recursive: true, force: true });
}

router.get('/', async (req, res) => {
    const id = makeid();
    let num = req.query.number;
    
    async function BOYKA_PAIR_CODE() {
        const { state, saveCreds } = await useMultiFileAuthState('./temp/' + id);
        try {
            let Pair_Code_By_JoshKing_Tech = JoshKing_Tech({
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'fatal' }).child({ level: 'fatal' })),
                },
                printQRInTerminal: false,
                logger: pino({ level: 'fatal' }).child({ level: 'fatal' }),
                browser: Browsers.macOS('Chrome')
            });

            if (!Pair_Code_By_JoshKing_Tech.authState.creds.registered) {
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await Pair_Code_By_JoshKing_Tech.requestPairingCode(num);
                if (!res.headersSent) {
                    await res.send({ code });
                }
            }

            Pair_Code_By_JoshKing_Tech.ev.on('creds.update', saveCreds);
            Pair_Code_By_JoshKing_Tech.ev.on('connection.update', async (s) => {
                const { connection, lastDisconnect } = s;
                if (connection === 'open') {
                    await delay(5000);
                    let data = fs.readFileSync(__dirname + `/temp/${id}/creds.json`);
                    await delay(800);
                    let b64data = Buffer.from(data).toString('base64');
                    let session = await Pair_Code_By_JoshKing_Tech.sendMessage(Pair_Code_By_JoshKing_Tech.user.id, { text: 'deltacore~' + b64data });

                    let ZANDILE_MK_TEXT = `

*Hey there, BOYKA-XD User!* 👋🏻

Thanks for using *BOYKA-XD* — you have successfully linked with your Delta session!

✅ *Session ID:* Sent above  
🌀 *Just be sure to keep it safe!* Do NOT share this ID with anyone.

——————

*✅ Stay Updated:*  
Join our official WhatsApp Channel:  
https://whatsapp.com/channel/0029VaraMtfFcowAKRdDdp1T

*📡 Bots repository:*  
Fork & explore the project on GitHub:  
https://github.com/Joshuamambo1/BOYKA-XD
——————

> *© Powered by Sir Joshuamambo1*
Stay cool and hack smart. ✌🏻
`;

                    await Pair_Code_By_JoahKing_Tech.sendMessage(Pair_Code_By_JoshKing_Tech.user.id, { text: BOYKA_XD_TEXT }, { quoted: session });

                    await delay(100);
                    await Pair_Code_By_JoshKing_Tech.ws.close();
                    return await removeFile('./temp/' + id);
                } else if (connection === 'close' && lastDisconnect && lastDisconnect.error && lastDisconnect.error.output.statusCode != 401) {
                    await delay(10000);
                    JOSHKING_PAIR_CODE();
                }
            });
        } catch (err) {
            console.log('Service restarted');
            await removeFile('./temp/' + id);
            if (!res.headersSent) {
                await res.send({ code: 'Service Currently Unavailable' });
            }
        }
    }
    
    return await JOSHKING_PAIR_CODE();
});

module.exports = router;
