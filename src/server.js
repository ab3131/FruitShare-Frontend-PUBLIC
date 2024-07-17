const express = require('express.js');
const path = require('path')
const app = express();

// Set the cross-opener-policy header
app.use((req, res, next) => {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popup');
    next();
});