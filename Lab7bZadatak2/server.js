const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

// Ruta za prvi resurs (npr. sala 1)
app.get('/resurs1', (req, res) => {
    const slobodnaMjesta = Math.floor(Math.random() * 31); // 0 - 30
    res.json({
        naziv: "Računarska sala S1",
        vrijednost: slobodnaMjesta
    });
});

// Ruta za drugi resurs (npr. oprema)
app.get('/resurs2', (req, res) => {
    const dostupno = Math.floor(Math.random() * 16); // 0 - 15
    res.json({
        naziv: "Arduino setovi",
        vrijednost: dostupno
    });
});

app.listen(3000, () => {
    console.log('Server pokrenut na http://localhost:3000');
});