-- Plik: sklep_4tia.sql
CREATE DATABASE IF NOT EXISTS sklep_4tia CHARACTER SET utf8mb4 COLLATE utf8mb4_polish_ci;
USE sklep_4tia;

CREATE TABLE kategorie (id INT AUTO_INCREMENT PRIMARY KEY,
    nazwa VARCHAR(60) NOT NULL) ENGINE=InnoDB;

CREATE TABLE produkty (id INT AUTO_INCREMENT PRIMARY KEY,
    nazwa VARCHAR(100) NOT NULL,
    cena DECIMAL(10, 2) NOT NULL,
    zdjecie VARCHAR(100) NOT NULL,
    kategoria_id INT NOT NULL,
    CONSTRAINT fk_prod_kat FOREIGN KEY (kategoria_id) REFERENCES kategorie(id)) ENGINE=InnoDB;

INSERT INTO kategorie (nazwa) VALUES ('Peryferia'), ('Podzespoły'), ('Monitory');

INSERT INTO produkty (nazwa, cena, zdjecie, kategoria_id) VALUES
('Klawiatura Mechaniczna Pro', 299.00, 'klawiatura.jpg', 1),
('Mysz Gamingowa 16000 DPI', 149.90, 'mysz.jpg', 1),
('Dysk SSD NVMe 1TB', 369.00, 'ssd.jpg', 2),
('Pamięć RAM 32GB DDR5', 459.00, 'ram.jpg', 2),
('Monitor 27 IPS 144Hz', 899.00, 'monitor.jpg', 3);
