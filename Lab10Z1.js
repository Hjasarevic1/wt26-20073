const express = require('express');
const { Sequelize, Op } = require('sequelize');

const app = express();
app.use(express.json());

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

// Definiranje modela Artikal
const Artikal = sequelize.define('artikal', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    naziv: {
        type: Sequelize.STRING(100),
        allowNull: false
    },
    kolicina: {
        type: Sequelize.INTEGER,
        allowNull: false,
        validate: {
            min: 0
        }
    }
}, {
    tableName: 'artikli',
    timestamps: false
});

// GET ruta za pregled trenutne količine odabranog artikla
app.get('/artikal/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'Neispravan ID artikla.' });
    }

    try {
        const artikal = await Artikal.findByPk(id);
        if (!artikal) {
            return res.status(404).json({ poruka: 'Artikal ne postoji.' });
        }
        res.json(artikal);
    } catch (err) {
        console.error(err);
        res.status(500).json({ poruka: 'Greška na serveru.' });
    }
});

// POST ruta za izdavanje artikla
app.post('/izdaj', async (req, res) => {
    const id = Number(req.body.id);
    const kolicina = Number(req.body.kolicina);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ poruka: 'ID artikla mora biti pozitivan cijeli broj.' });
    }
    if (!Number.isInteger(kolicina) || kolicina <= 0) {
        return res.status(400).json({ poruka: 'Količina za izdavanje mora biti pozitivan cijeli broj.' });
    }

    try {
        const artikal = await Artikal.findByPk(id);
        if (!artikal) {
            return res.status(404).json({ poruka: 'Traženi artikal ne postoji u bazi.' });
        }

        const [brojAzuriranih] = await Artikal.update(
            { kolicina: sequelize.literal(`kolicina - ${kolicina}`) },
            {
                where: {
                    id: id,
                    kolicina: { [Op.gte]: kolicina }
                }
            }
        );

        if (brojAzuriranih === 0) {
            return res.status(409).json({ poruka: 'Nedovoljno stanje na zalihama za traženo izdavanje.' });
        }

        res.status(200).json({
            poruka: `Uspješno izdato ${kolicina} komada artikla (ID: ${id}).`
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ poruka: 'Greška pri ažuriranju zalihe.' });
    }
});

sequelize.sync().then(async () => {
    const broj = await Artikal.count();
    if (broj === 0) {
        await Artikal.bulkCreate([
            { naziv: 'Laptop', kolicina: 10 },
            { naziv: 'Miš', kolicina: 25 },
            { naziv: 'Tastatura', kolicina: 0 },
            { naziv: 'Monitor', kolicina: 5 }
        ]);
        console.log('Početni artikli su ubačeni u bazu.');
    }

    app.listen(3000, () => {
        console.log('Sequelize server za Zadatak 1 radi na http://localhost:3000');
    });
}).catch(err => {
    console.error('Greška pri povezivanju na bazu:', err);
});