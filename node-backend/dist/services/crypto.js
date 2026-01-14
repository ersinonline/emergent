"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encrypt = exports.decrypt = void 0;
const crypto = require("crypto");
const algorithm = 'aes-256-gcm';
const key = Buffer.from((process.env.CREDENTIALS_ENCRYPTION_KEY || '').padEnd(32, '0').slice(0, 32));
const decrypt = (payload) => {
    const { iv, tag, data } = payload;
    const decipher = crypto.createDecipheriv(algorithm, key, Buffer.from(iv, 'hex'));
    decipher.setAuthTag(Buffer.from(tag, 'hex'));
    const decrypted = Buffer.concat([decipher.update(Buffer.from(data, 'hex')), decipher.final()]);
    return JSON.parse(decrypted.toString('utf8'));
};
exports.decrypt = decrypt;
const encrypt = (object) => {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    const json = Buffer.from(JSON.stringify(object), 'utf8');
    const encrypted = Buffer.concat([cipher.update(json), cipher.final()]);
    const tag = cipher.getAuthTag();
    return { iv: iv.toString('hex'), tag: tag.toString('hex'), data: encrypted.toString('hex') };
};
exports.encrypt = encrypt;
