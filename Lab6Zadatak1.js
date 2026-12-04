const http = require('http');
const fs = require('fs');

http.createServer(function (req, res) {
    if (req.method === 'GET') {
        fs.readFile('imenik.txt', function (err, data) {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ greska: 'Greška prilikom čitanja datoteke imenik.txt.' }));
                return;
            }

            // Konverzija buffera u string (utf-8) i razdvajanje po redovima
            const sadrzaj = data.toString('utf-8');
            const redovi = sadrzaj.split(/\r?\n/);
            const imenikNiz = [];

            for (let i = 0; i < redovi.length; i++) {
                // Preskačemo eventualne prazne redove
                if (redovi[i].trim() === '') continue;

                const kolone = redovi[i].split(',');
                if (kolone.length === 4) {
                    imenikNiz.push({
                        ime: kolone[0].trim(),
                        prezime: kolone[1].trim(),
                        adresa: kolone[2].trim(),
                        broj_telefona: kolone[3].trim()
                    });
                }
            }

            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(imenikNiz));
        });
    } else {
        res.writeHead(405, {
            'Allow': 'GET',
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Dozvoljena je samo GET metoda.');
    }
}).listen(8080);

console.log('Server pokrenut na http://localhost:8080');