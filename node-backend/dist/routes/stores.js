"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const trendyol_client_1 = __importDefault(require("../services/trendyol-client"));
const router = (0, express_1.Router)();
const firebase_1 = require("../services/firebase");
const crypto_1 = require("../services/crypto");
// Get all stores for user
router.get('/', auth_1.authenticate, async (req, res) => {
    try {
        const userId = req.user?.uid;
        if (!userId) {
            return res.status(401).json({ error: 'User not authenticated' });
        }
        const db = (0, firebase_1.getFirestore)();
        const snap = await db.collection('users').doc(userId).collection('stores').get();
        const stores = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        res.json({ stores });
    }
    catch (error) {
        console.error('Error fetching stores:', error);
        res.status(500).json({ error: error.message });
    }
});
// Connect Trendyol store
router.post('/trendyol/connect', auth_1.authenticate, async (req, res) => {
    try {
        const userId = req.user?.uid;
        if (!userId) {
            return res.status(401).json({ error: 'User not authenticated' });
        }
        const { sellerId, apiKey, apiSecretKey, env, userAgentName } = req.body;
        // Validate required fields
        if (!sellerId || !apiKey || !apiSecretKey || !env) {
            return res.status(400).json({
                error: 'Missing required fields: sellerId, apiKey, apiSecretKey, env'
            });
        }
        // Test connection
        const client = new trendyol_client_1.default({
            env: env,
            supplierId: sellerId,
            apiKey,
            apiSecretKey,
            userAgentName,
        });
        const testResult = await client.testConnection();
        if (!testResult.success) {
            return res.status(400).json({
                error: 'Connection test failed',
                message: testResult.message
            });
        }
        const storeId = `trendyol-${sellerId}-${Date.now()}`;
        const db = (0, firebase_1.getFirestore)();
        const now = new Date().toISOString();
        const cred = (0, crypto_1.encrypt)({ apiKey, apiSecretKey, userAgentName });
        await db.collection('users').doc(userId).collection('storeCredentials').doc(storeId).set({
            provider: 'trendyol',
            env,
            sellerId,
            credentials: cred,
            createdAt: now,
            updatedAt: now
        });
        await db.collection('users').doc(userId).collection('stores').doc(storeId).set({
            provider: 'trendyol',
            status: 'connected',
            env,
            sellerId,
            credentialsRef: `users/${userId}/storeCredentials/${storeId}`,
            createdAt: now,
            updatedAt: now
        });
        res.json({ success: true, storeId, message: 'Store connected successfully' });
    }
    catch (error) {
        console.error('Error connecting store:', error);
        res.status(500).json({
            error: 'Failed to connect store',
            message: error.message
        });
    }
});
// Test Trendyol connection
router.post('/trendyol/test', auth_1.authenticate, async (req, res) => {
    try {
        const { sellerId, apiKey, apiSecretKey, env, userAgentName } = req.body;
        if (!sellerId || !apiKey || !apiSecretKey || !env) {
            return res.status(400).json({
                error: 'Missing required fields'
            });
        }
        const client = new trendyol_client_1.default({
            env: env,
            supplierId: sellerId,
            apiKey,
            apiSecretKey,
            userAgentName,
        });
        const result = await client.testConnection();
        res.json(result);
    }
    catch (error) {
        console.error('Error testing connection:', error);
        res.status(500).json({
            error: 'Connection test failed',
            message: error.message
        });
    }
});
exports.default = router;
