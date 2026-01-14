"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const firebase_1 = require("../services/firebase");
const router = (0, express_1.Router)();
router.post('/trendyol', async (req, res) => {
    try {
        const { uid, storeId } = req.query;
        if (!uid || !storeId) {
            return res.status(400).json({ error: 'uid and storeId required' });
        }
        const db = (0, firebase_1.getFirestore)();
        const now = new Date().toISOString();
        const ref = db.collection('users').doc(String(uid)).collection('stores').doc(String(storeId)).collection('webhookEvents').doc();
        await ref.set({
            type: req.headers['x-trendyol-event'] || 'unknown',
            payload: req.body,
            receivedAt: now,
            processedAt: null,
            status: 'received'
        });
        res.json({ success: true });
    }
    catch (e) {
        res.status(500).json({ error: e.message });
    }
});
exports.default = router;
