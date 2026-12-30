CREATE DATABASE IF NOT EXISTS wt_lv9;
USE wt_lv9;

DROP TABLE IF EXISTS artikli;
CREATE TABLE artikli (
    id INT AUTO_INCREMENT PRIMARY KEY,
    naziv VARCHAR(100) NOT NULL,
    kolicina INT NOT NULL CHECK (kolicina >= 0)
);

INSERT INTO artikli (naziv, kolicina) VALUES
('Laptop', 10),
('Miš', 25),
('Tastatura', 0),
('Monitor', 5);