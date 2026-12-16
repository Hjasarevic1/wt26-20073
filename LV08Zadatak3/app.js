const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
    secret: 'tajni-kljuc-nacrt',
    resave: false,
    saveUninitialized: true
}));

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

const DOZVOLJENE_KATEGORIJE = ['Edukacija', 'Sport', 'Kultura', 'Volontiranje'];

// Prikaz Pug stranice
app.get('/', (req, res) => {
    res.render('nacrt', { kategorije: DOZVOLJENE_KATEGORIJE });
});

// Dohvatanje nacrta iz trenutne sesije
app.get('/nacrt', (req, res) => {
    if (!req.session.nacrt) {
        return res.json({
            postoji: false,
            poruka: 'Nema sačuvanog nacrta.'
        });
    }

    res.json({
        postoji: true,
        nacrt: req.session.nacrt
    });
});

// Čuvanje nacrta u trenutnu sesiju
app.post('/nacrt', (req, res) => {
    const { naslov, opis, kategorija } = req.body;

    if (!kategorija || !DOZVOLJENE_KATEGORIJE.includes(kategorija)) {
        return res.status(400).json({
            poruka: 'Greška: Odabrana kategorija nije ispravna.'
        });
    }

    req.session.nacrt = {
        naslov: (naslov || '').trim(),
        opis: (opis || '').trim(),
        kategorija: kategorija
    };

    res.json({
        poruka: 'Nacrt je uspješno sačuvan!'
    });
});

// Brisanje nacrta isključivo iz trenutne sesije
app.delete('/nacrt', (req, res) => {
    delete req.session.nacrt;
    res.json({
        poruka: 'Nacrt je obrisan iz sesije.'
    });
});

app.listen(3000, () => {
    console.log('Server radi na http://localhost:3000');
});