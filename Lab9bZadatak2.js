const express = require('express');
const mysql = require('mysql');
const path = require('path');

const app = express();

const con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'wt_lv9'
});

con.connect((err) => {
    if (err) {
        console.error('Greška pri povezivanju na bazu:', err);
        return;
    }
    console.log('Uspješno povezano na MySQL bazu (wt_lv9)!');
});

// Serviranje HTML stranice
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'prijave.html'));
});

// GET lista svih prijava
app.get('/prijave', (req, res) => {
    con.query('SELECT id, naziv FROM prijave', (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška na serveru.' });
        res.json(rows);
    });
});

// GET pojedinačne prijave po ID-u
app.get('/prijave/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'Neispravan ID prijave.' });
    }

    con.query('SELECT id, naziv FROM prijave WHERE id = ?', [id], (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška na serveru.' });
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Prijava nije pronađena.' });
        }
        res.json(rows[0]);
    });
});

app.listen(3001, () => {
    console.log('Server za Zadatak 2 radi na http://localhost:3001');
});