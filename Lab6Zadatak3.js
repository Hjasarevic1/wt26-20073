const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {
    const parsiraniUrl = url.parse(req.url, true);

    if (req.method === 'POST' && parsiraniUrl.pathname === '/provjera') {
        let tijeloZahtjeva = '';
        req.setEncoding('utf8');

        req.on('data', function (dio) {
            tijeloZahtjeva += dio;
        });

        req.on('end', function () {
            const parametri = new url.URLSearchParams(tijeloZahtjeva);
            const sifra = parametri.get('sifra');
            const kolicinaTekst = parametri.get('kolicina');
            const trazenaKolicina = Number(kolicinaTekst);

            if (!sifra || !kolicinaTekst || isNaN(trazenaKolicina) || !Number.isInteger(trazenaKolicina) || trazenaKolicina <= 0) {
                res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Greška: Morate poslati šifru i pozitivnu cijelu količinu.');
                return;
            }

            fs.readFile('katalog.csv', 'utf-8', function (err, data) {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                    res.end('Greška prilikom čitanja datoteke katalog.csv.');
                    return;
                }

                const redovi = data.split(/\r?\n/);
                let pronadjeniArtikl = null;

                for (let i = 1; i < redovi.length; i++) {
                    if (redovi[i].trim() === '') continue;

                    const kolone = redovi[i].split(',');
                    if (kolone[0].trim() === sifra.trim()) {
                        pronadjeniArtikl = {
                            sifra: kolone[0].trim(),
                            naziv: kolone[1].trim(),
                            dostupno: Number(kolone[2].trim())
                        };
                        break;
                    }
                }

                if (!pronadjeniArtikl) {
                    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                    res.end('Greška: Artikl sa šifrom ' + sifra + ' nije pronađen.');
                    return;
                }

                const moguceIzdavanje = pronadjeniArtikl.dostupno >= trazenaKolicina;
                const statusPoruka = moguceIzdavanje ? 'Dovoljna kolicina na stanju' : 'Nedovoljna kolicina na stanju';

                const xmlOdgovor =
                    '<?xml version="1.0" encoding="UTF-8"?>\n' +
                    '<provjera>\n' +
                    '  <sifra>' + pronadjeniArtikl.sifra + '</sifra>\n' +
                    '  <trazena_kolicina>' + trazenaKolicina + '</trazena_kolicina>\n' +
                    '  <dostupna_kolicina>' + pronadjeniArtikl.dostupno + '</dostupna_kolicina>\n' +
                    '  <moguce_izdati>' + moguceIzdavanje + '</moguce_izdati>\n' +
                    '  <poruka>' + statusPoruka + '</poruka>\n' +
                    '</provjera>';
                const statusKod = moguceIzdavanje ? 200 : 409;
                res.writeHead(statusKod, { 'Content-Type': 'application/xml; charset=utf-8' });
                res.end(xmlOdgovor);
            });
        });
    } else {
        res.writeHead(405, { 'Allow': 'POST', 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Dozvoljen je samo POST zahtjev na /provjera.');
    }
}).listen(8080);

console.log('Server za Zadatak 3 pokrenut na http://localhost:8080');