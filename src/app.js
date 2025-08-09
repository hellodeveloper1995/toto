const express = require('express');

const app = express();

app.get('/', async (req, res) => {
    res.send('Home page');
});

app.get('/about', async (req, res) => {
    res.send('About page');
});

module.exports = app;
