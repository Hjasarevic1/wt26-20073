const express = require('express');
const mysql = require('mysql');

const app = express();
app.use(express.json());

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

// GET ruta za pregled trenutne količine odabranog artikla
app.get('/artikal/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'Neispravan ID artikla.' });
    }

    con.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [id], (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška na serveru.' });
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        }
        res.json(rows[0]);
    });
});

// POST ruta za izdavanje artikla
app.post('/izdaj', (req, res) => {
    const id = Number(req.body.id);
    const kolicina = Number(req.body.kolicina);

    // Validacija ID-a i količine
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'ID artikla mora biti pozitivan cijeli broj.' });
    }
    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: 'Količina za izdavanje mora biti pozitivan cijeli broj.' });
    }

    // Prvo provjeravamo da li artikal uopšte postoji
    con.query('SELECT id, kolicina FROM artikli WHERE id = ?', [id], (err, rows) => {
        if (err) return res.status(500).json({ poruka: 'Greška pri čitanju iz baze.' });
        if (rows.length === 0) {
            return res.status(404).json({ poruka: 'Traženi artikal ne postoji u bazi.' });
        }

        // Atomarni UPDATE: smanjuje količinu SAMO ako je trenutna količina >= tražene
        con.query(
            'UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
            [kolicina, id, kolicina],
            (errUpdate, result) => {
                if (errUpdate) {
                    return res.status(500).json({ poruka: 'Greška pri ažuriranju zalihe.' });
                }

                if (result.affectedRows === 0) {
                    return res.status(409).json({ poruka: 'Nedovoljno stanje na zalihama za traženo izdavanje.' });
                }

                res.status(200).json({
                    poruka: `Uspješno izdato ${kolicina} komada artikla (ID: ${id}).`
                });
            }
        );
    });
});

app.listen(3000, () => {
    console.log('Server za Zadatak 1 radi na http://localhost:3000');
});