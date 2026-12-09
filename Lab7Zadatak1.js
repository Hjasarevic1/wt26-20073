const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.get('/unos', function (req, res) {
    res.sendFile(path.join(__dirname, 'forma.html'));
});
app.post('/', function (req, res) {
    let tijelo = req.body;
    let novaLinija =
        tijelo.ime + ',' +
        tijelo.prezime + ',' +
        tijelo.adresa + ',' +
        tijelo.broj_telefona;

    fs.appendFile('imenik.txt', novaLinija + '\r\n', function (err) {
        if (err) {
            res.status(500).send('Upis nije uspio.');
            return;
        }
        fs.readFile('imenik.txt', 'utf-8', function (errRead, data) {
            if (errRead) {
                res.status(500).send('Greška prilikom čitanja imenika.');
                return;
            }

            const redovi = data.split(/\r?\n/);
            let tabelaHtml = `
                <!DOCTYPE html>
                <html lang="bs">
                <head><meta charset="UTF-8"><title>Imenik</title></head>
                <body>
                    <h2>Lista svih zapisa iz imenika</h2>
                    <table border="1" cellpadding="6" cellspacing="0">
                        <tr>
                            <th>Ime</th>
                            <th>Prezime</th>
                            <th>Adresa</th>
                            <th>Broj telefona</th>
                        </tr>
            `;

            for (let i = 0; i < redovi.length; i++) {
                if (redovi[i].trim() === '') continue;
                const kolone = redovi[i].split(',');
                tabelaHtml += `
                    <tr>
                        <td>${kolone[0] || ''}</td>
                        <td>${kolone[1] || ''}</td>
                        <td>${kolone[2] || ''}</td>
                        <td>${kolone[3] || ''}</td>
                    </tr>
                `;
            }

            tabelaHtml += `
                    </table>
                    <br>
                    <a href="/unos">Dodaj novi zapis</a>
                </body>
                </html>
            `;

            res.status(200).send(tabelaHtml);
        });
    });
});

app.listen(8080, function () {
    console.log('Server za LV7 Zadatak 1 pokrenut na http://localhost:8080/unos');
});