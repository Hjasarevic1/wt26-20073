const express = require('express');
const Sequelize = require('sequelize');
const path = require('path');

const app = express();

const sequelize = new Sequelize('wt_lv9', 'root', '', {
    host: 'localhost',
    dialect: 'mysql',
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

const Prijava = sequelize.define('prijava', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    kontakt: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    internaNapomena: {
        type: Sequelize.TEXT
    }
}, {
    tableName: 'prijave',
    timestamps: false
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'prijave.html'));
});

app.get('/prijave', async (req, res) => {
    try {
        const prijave = await Prijava.findAll({
            attributes: ['id', 'naziv']
        });
        res.json(prijave);
    } catch (err) {
        console.error(err);
        res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

// GET pojedinačne prijave po ID-u
app.get('/prijave/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'Neispravan ID prijave.' });
    }

    try {
        const prijava = await Prijava.findByPk(id, {
            attributes: ['id', 'naziv']
        });
        if (!prijava) {
            return res.status(404).json({ poruka: 'Prijava nije pronađena.' });
        }
        res.json(prijava);
    } catch (err) {
        console.error(err);
        res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

sequelize.sync().then(async () => {
    const broj = await Prijava.count();
    if (broj === 0) {
        await Prijava.bulkCreate([
            { naziv: 'Prijava za radionicu A', kontakt: 'marko@example.com', internaNapomena: 'Vip gost, odobriti odmah' },
            { naziv: 'Prijava za konferenciju', kontakt: 'ana@example.com', internaNapomena: 'Provjeriti uplatu kotizacije' },
            { naziv: 'Prijava za hackathon', kontakt: 'emir@example.com', internaNapomena: 'Tim još nije kompletan' }
        ]);
        console.log('Početne prijave su ubačene u bazu.');
    }

    app.listen(3001, () => {
        console.log('Sequelize server za Zadatak 2 radi na http://localhost:3001');
    });
}).catch(err => {
    console.error('Greška pri povezivanju na bazu:', err);
});