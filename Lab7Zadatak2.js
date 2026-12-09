const express = require('express');
const app = express();
const ponude = [
    { id: 1, naziv: 'Osnovni web paket', cijena: 300 },
    { id: 2, naziv: 'Poslovni web paket', cijena: 650 },
    { id: 3, naziv: 'E-commerce paket', cijena: 1200 },
    { id: 4, naziv: 'Održavanje i SEO', cijena: 150 }
];

/*
1. ZAŠTO EXPRESS TUMAČI RIJEČ "izvjestaj" KAO PARAMETAR ":id"?
   Express upoređuje dolazni URL sa definisanim rutama tačno onim redoslijedom
   kojim su registrovane u kodu (odozgo prema dolje).
   Kada bismo rutu GET /ponude/:id registrovali PRIJE rute GET /ponude/izvjestaj:
   - Dio ":id" je dinamički parametar rute koji hvata bilo koji tekst
     na tom mjestu putanje.
   - Na zahtjev GET /ponude/izvjestaj, Express prvo nailazi na /ponude/:id,
     zaključuje da postoji poklapanje i dodjeljuje req.params.id = "izvjestaj".
   - Zatim u našoj funkciji pokušava pretvoriti "izvjestaj" u broj (dobija NaN),
     ne pronalazi nijednu ponudu s tim ID-jem i vraća HTTP status 404.
   - Zbog toga se ruta GET /ponude/izvjestaj postavljena ispod nikada ne bi ni
     izvršila (ostala bi zasjenjena parametarskom rutom).

2. RJEŠENJE 1 (IMPLEMENTIRANO U NASTAVKU): PROMJENA REDOSLIJEDA RUTA
   - Specifična (statička) ruta GET /ponude/izvjestaj se registruje PRIJE
     dinamičke rute GET /ponude/:id.
   - Na taj način Express prvo provjerava da li je putanja tačno "/ponude/izvjestaj".
     Ako jeste, izvršava se izvještaj. Ako nije (npr. "/ponude/2"), Express
     nastavlja dalje i pogađa rutu "/ponude/:id".

3. RJEŠENJE 2 (DRUGI PRISTUP): PROMJENA PUTANJE ZA IZVJEŠTAJ
   - Problem smo mogli riješiti tako da ruta za izvještaj nema istu strukturu
     putanje kao pojedinačna ponuda (da se ne preklapa sa obrascem /ponude/:id).
   - Na primjer, ruta za izvještaj bi mogla glasiti:
       app.get('/izvjestaj', ...)  ili  app.get('/ponude/statistika/izvjestaj', ...)
   - U tom slučaju redoslijed registracije ruta ne bi bio bitan jer nijedna od
     tih putanja ne odgovara obrascu "/ponude/<neki_id>".
*/

//Zbirni izvještaj - registrovana PRIJE /ponude/:id kako bi se izbjegao konflikt
app.get('/ponude/izvjestaj', function (req, res) {
    const ukupanBrojPonuda = ponude.length;
    let ukupnaVrijednost = 0;

    for (let i = 0; i < ponude.length; i++) {
        ukupnaVrijednost += ponude[i].cijena;
    }

    res.status(200).json({
        ukupan_broj_ponuda: ukupanBrojPonuda,
        ukupna_vrijednost: ukupnaVrijednost
    });
});

//Dohvat pojedinačne ponude po ID-u - registrovana NAKON statičke rute za izvještaj
app.get('/ponude/:id', function (req, res) {
    const trazeniId = Number(req.params.id);

    const pronadjenaPonuda = ponude.find(function (ponuda) {
        return ponuda.id === trazeniId;
    });

    if (!pronadjenaPonuda) {
        res.status(404).json({
            greska: 'Ponuda sa traženim identifikatorom ne postoji.'
        });
        return;
    }

    res.status(200).json(pronadjenaPonuda);
});

app.listen(8080, function () {
    console.log('Server za LV7 Zadatak 2 je pokrenut na http://localhost:8080');
});