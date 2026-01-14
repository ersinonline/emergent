"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
class TrendyolClient {
    constructor(config) {
        this.lastRequestTimes = [];
        this.MAX_REQUESTS_PER_WINDOW = 50;
        this.TIME_WINDOW = 10000; // 10 seconds
        const baseURL = config.env === 'PROD'
            ? 'https://apigw.trendyol.com'
            : 'https://stageapigw.trendyol.com';
        this.supplierId = config.supplierId;
        const authToken = Buffer.from(`${config.apiKey}:${config.apiSecretKey}`).toString('base64');
        const name = (config.userAgentName || 'SelfIntegration').replace(/[^a-zA-Z0-9]/g, '').slice(0, 30);
        const userAgent = `${config.supplierId} - ${name}`;
        this.client = axios_1.default.create({
            baseURL,
            headers: {
                'Authorization': `Basic ${authToken}`,
                'User-Agent': userAgent,
                'Content-Type': 'application/json',
            },
            timeout: 30000,
        });
        // Request interceptor for rate limiting
        this.client.interceptors.request.use(async (config) => {
            await this.enforceRateLimit();
            return config;
        }, (error) => Promise.reject(error));
        // Response interceptor for error handling and retry
        this.client.interceptors.response.use((response) => response, async (error) => {
            if (error.response?.status === 429) {
                // Rate limit exceeded - wait and retry
                await this.delay(2000);
                return this.client.request(error.config);
            }
            return Promise.reject(error);
        });
    }
    async enforceRateLimit() {
        const now = Date.now();
        // Remove requests outside the time window
        this.lastRequestTimes = this.lastRequestTimes.filter((time) => now - time < this.TIME_WINDOW);
        // Check if we've hit the limit
        if (this.lastRequestTimes.length >= this.MAX_REQUESTS_PER_WINDOW) {
            const oldestRequest = this.lastRequestTimes[0];
            const waitTime = this.TIME_WINDOW - (now - oldestRequest);
            if (waitTime > 0) {
                await this.delay(waitTime + 100); // Add small buffer
            }
        }
        this.lastRequestTimes.push(now);
    }
    delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
    // Products
    async getProducts(params) {
        const response = await this.client.get(`/integration/product/sellers/${this.supplierId}/products`, { params });
        return response.data;
    }
    async createProducts(items) {
        const response = await this.client.post(`/integration/product/sellers/${this.supplierId}/products`, { items });
        return response.data;
    }
    async updateProduct(data) {
        const response = await this.client.put(`/integration/product/sellers/${this.supplierId}/products`, data);
        return response.data;
    }
    async updatePriceAndInventory(items) {
        const response = await this.client.post(`/integration/inventory/sellers/${this.supplierId}/products/price-and-inventory`, { items });
        return response.data;
    }
    async deleteProduct(barcode) {
        const response = await this.client.delete(`/integration/product/sellers/${this.supplierId}/products`, {
            params: { barcode }
        });
        return response.data;
    }
    async getBatchRequestStatus(batchRequestId) {
        const response = await this.client.get(`/integration/product/sellers/${this.supplierId}/products/batch-requests/${batchRequestId}`);
        return response.data;
    }
    async archiveProduct(productIds, archive) {
        const response = await this.client.put(`/integration/product/sellers/${this.supplierId}/products/archive-state`, {
            productIds,
            archive
        });
        return response.data;
    }
    // Orders
    async getOrders(params) {
        const response = await this.client.get(`/integration/order/sellers/${this.supplierId}/orders`, { params });
        return response.data;
    }
    async updateShipmentPackage(packageId, status) {
        const response = await this.client.put(`/integration/order/sellers/${this.supplierId}/shipment-packages/${packageId}`, { status });
        return response.data;
    }
    // Claims (Returns)
    async getClaims(params) {
        const response = await this.client.get(`/integration/order/sellers/${this.supplierId}/claims`, { params });
        return response.data;
    }
    async approveClaim(claimId, items) {
        const response = await this.client.put(`/claims/${claimId}/items/approve`, { items });
        return response.data;
    }
    async getClaimIssueReasons() {
        const response = await this.client.get('/integration/order/claim-issue-reasons');
        return response.data;
    }
    // Questions
    async getQuestions(params) {
        const response = await this.client.get(`/integration/qna/sellers/${this.supplierId}/questions/filter`, { params });
        return response.data;
    }
    async getQuestion(questionId) {
        const response = await this.client.get(`/integration/qna/sellers/${this.supplierId}/questions/${questionId}`);
        return response.data;
    }
    async answerQuestion(questionId, answer) {
        const response = await this.client.post(`/integration/qna/sellers/${this.supplierId}/questions/${questionId}/answers`, {
            text: answer
        });
        return response.data;
    }
    // Brands & Categories
    async getBrands(params) {
        const response = await this.client.get('/integration/product/brands', { params });
        return response.data;
    }
    async getBrandByName(name) {
        const response = await this.client.get('/integration/product/brands/by-name', { params: { name } });
        return response.data;
    }
    async getCategories() {
        const response = await this.client.get('/integration/product/product-categories');
        return response.data;
    }
    async getCategoryAttributes(categoryId) {
        const response = await this.client.get(`/integration/product/product-categories/${categoryId}/attributes`);
        return response.data;
    }
    // Addresses
    async getAddresses() {
        const response = await this.client.get(`/integration/sellers/${this.supplierId}/addresses`);
        return response.data;
    }
    // Test connection
    async testConnection() {
        try {
            await this.getAddresses();
            return { success: true, message: 'Connection successful' };
        }
        catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || error.message
            };
        }
    }
}
exports.default = TrendyolClient;
