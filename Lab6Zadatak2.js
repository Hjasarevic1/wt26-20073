const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {
    const parsiraniUrl = url.parse(req.url, true);
    const putanja = parsiraniUrl.pathname;
    const format = parsiraniUrl.query.format;
    if (req.method === 'GET' && putanja === '/sazetak') {
        fs.readFile('podaci.csv', 'utf-8', function (err, data) {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Greška prilikom čitanja datoteke podaci.csv.');
                return;
            }

            const redovi = data.split(/\r?\n/);
            let ukupnoSati = 0;
            let ukupnoJedinica = 0;
            let brojZapisa = 0;

            for (let i = 1; i < redovi.length; i++) {
                if (redovi[i].trim() === '') continue;

                const kolone = redovi[i].split(',');
                ukupnoSati += Number(kolone[1]);
                ukupnoJedinica += Number(kolone[2]);
                brojZapisa++;
            }
            const odabraniFormat = format ? format.toLowerCase() : 'json';
            if (odabraniFormat === 'json') {
                const sazetakObjekat = {
                    broj_zapisa: brojZapisa,
                    ukupno_sati: ukupnoSati,
                    ukupno_zavrsenih_jedinica: ukupnoJedinica
                };
                res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify(sazetakObjekat));

            } else if (odabraniFormat === 'xml') {
                const sazetakXml =
                    '<?xml version="1.0" encoding="UTF-8"?>\n' +
                    '<sazetak>\n' +
                    '  <broj_zapisa>' + brojZapisa + '</broj_zapisa>\n' +
                    '  <ukupno_sati>' + ukupnoSati + '</ukupno_sati>\n' +
                    '  <ukupno_zavrsenih_jedinica>' + ukupnoJedinica + '</ukupno_zavrsenih_jedinica>\n' +
                    '</sazetak>';

                res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
                res.end(sazetakXml);

            } else {
                res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Greška: Nepodržan format. Dozvoljeni formati su json i xml.');
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Ruta nije pronađena. Koristite GET /sazetak');
    }
}).listen(8080);

console.log('Server za Zadatak 2 pokrenut na http://localhost:8080');