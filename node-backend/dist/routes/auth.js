"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Verify token (for testing)
router.get('/verify', auth_1.authenticate, (req, res) => {
    res.json({
        success: true,
        user: req.user
    });
});
// Get current user profile
router.get('/me', auth_1.authenticate, (req, res) => {
    res.json({
        uid: req.user?.uid,
        email: req.user?.email
    });
});
exports.default = router;
