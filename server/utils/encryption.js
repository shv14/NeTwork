const CryptoJS = require('crypto-js')
const key = process.env.CRYPTO_KEY

const encryptData = async (data) => {
    const iv = CryptoJS.lib.WordArray.random(16)
    const encryptedData = CryptoJS.AES.encrypt(data, key, { iv: iv }).toString();
    const ivBase64 = CryptoJS.enc.Base64.stringify(iv);
    return `${ivBase64}:${encryptedData}`;
}

const decryptData = async (encryptedData) => {
    const [ivBase64, ciphertext] = encryptedData.split(':')
    const iv = CryptoJS.enc.Base64.parse(ivBase64);
    const decryptedData = CryptoJS.AES.decrypt(ciphertext, key, { iv: iv });
    return decryptedData.toString(CryptoJS.enc.Utf8);
}

module.exports = {
    encryptField: encryptData, // alias for encryptData
    decryptField: decryptData, // alias for decryptData
    encryptData,
    decryptData,
};