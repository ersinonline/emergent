"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const trendyol_client_1 = __importDefault(require("../services/trendyol-client"));
const router = (0, express_1.Router)();
router.get('/:storeId/addresses', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getAddresses();
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.get('/:storeId/brands', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getBrands(req.query);
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.get('/:storeId/brands/by-name', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const { name } = req.query;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getBrandByName(String(name || ''));
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.get('/:storeId/categories', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getCategories();
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.get('/:storeId/categories/:categoryId/attributes', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId, categoryId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getCategoryAttributes(categoryId);
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const firebase_1 = require("../services/firebase");
const crypto_1 = require("../services/crypto");
const getTrendyolClient = async (uid, storeId) => {
    const db = (0, firebase_1.getFirestore)();
    const storeDoc = await db.collection('users').doc(uid).collection('stores').doc(storeId).get();
    if (!storeDoc.exists) {
        throw new Error('Store not found');
    }
    const store = storeDoc.data();
    const credDoc = await db.collection('users').doc(uid).collection('storeCredentials').doc(storeId).get();
    if (!credDoc.exists) {
        throw new Error('Credentials not found');
    }
    const creds = (0, crypto_1.decrypt)(credDoc.data().credentials);
    return new trendyol_client_1.default({
        env: store.env,
        supplierId: store.sellerId,
        apiKey: creds.apiKey,
        apiSecretKey: creds.apiSecretKey,
        userAgentName: creds.userAgentName || 'SelfIntegration',
    });
};
// Products
router.get('/:storeId/products', auth_1.authenticate, async (req, res) => {
    try {
        const storeId = req.params.storeId;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const products = await client.getProducts(req.query);
        res.json(products);
    }
    catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ error: error.message });
    }
});
// Orders
router.get('/:storeId/orders', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const orders = await client.getOrders(req.query);
        res.json(orders);
    }
    catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ error: error.message });
    }
});
// Claims (Returns)
router.get('/:storeId/claims', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const claims = await client.getClaims(req.query);
        res.json(claims);
    }
    catch (error) {
        console.error('Error fetching claims:', error);
        res.status(500).json({ error: error.message });
    }
});
// Questions
router.get('/:storeId/questions', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const questions = await client.getQuestions(req.query);
        res.json(questions);
    }
    catch (error) {
        console.error('Error fetching questions:', error);
        res.status(500).json({ error: error.message });
    }
});
router.post('/:storeId/products', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const { items } = req.body;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.createProducts(items);
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.put('/:storeId/products', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.updateProduct(req.body);
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.delete('/:storeId/products', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const { barcode } = req.query;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.deleteProduct(String(barcode || ''));
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
router.get('/:storeId/products/batch-requests/:batchRequestId', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId, batchRequestId } = req.params;
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.getBatchRequestStatus(batchRequestId);
        res.json(r);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Answer question
router.post('/:storeId/questions/:questionId/answer', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId, questionId } = req.params;
        const { answer } = req.body;
        if (!answer || answer.length < 10 || answer.length > 2000) {
            return res.status(400).json({
                error: 'Answer must be between 10 and 2000 characters'
            });
        }
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.answerQuestion(questionId, answer);
        res.json(r);
    }
    catch (error) {
        console.error('Error answering question:', error);
        res.status(500).json({ error: error.message });
    }
});
// Update price and inventory
router.post('/:storeId/inventory/update', auth_1.authenticate, async (req, res) => {
    try {
        const { storeId } = req.params;
        const { items } = req.body;
        if (!items || !Array.isArray(items)) {
            return res.status(400).json({ error: 'Items array is required' });
        }
        const client = await getTrendyolClient(req.user.uid, storeId);
        const r = await client.updatePriceAndInventory(items);
        res.json(r);
    }
    catch (error) {
        console.error('Error updating inventory:', error);
        res.status(500).json({ error: error.message });
    }
});
exports.default = router;
