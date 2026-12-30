USE wt_lv9;

DROP TABLE IF EXISTS prijave;
CREATE TABLE prijave (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kontakt VARCHAR(100) NOT NULL,
    internaNapomena TEXT
);

INSERT INTO prijave (naziv, kontakt, internaNapomena) VALUES
('Prijava za radionicu A', 'marko@example.com', 'Vip gost, odobriti odmah'),
('Prijava za konferenciju', 'ana@example.com', 'Provjeriti uplatu kotizacije'),
('Prijava za hackathon', 'emir@example.com', 'Tim još nije kompletan');