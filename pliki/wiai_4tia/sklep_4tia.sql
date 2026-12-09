-- Plik: sklep_4tia.sql
-- Przed importem utwórz bazę (np. sklep_4tia, kodowanie utf8mb4_polish_ci),
-- kliknij jej nazwę w lewym panelu phpMyAdmin i dopiero potem uruchom Import!
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

DROP TABLE IF EXISTS zamowienia;
DROP TABLE IF EXISTS produkty;
DROP TABLE IF EXISTS kategorie;

CREATE TABLE kategorie (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nazwa VARCHAR(60) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE produkty (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kategoria_id INT NOT NULL,
    nazwa VARCHAR(100) NOT NULL,
    cena DECIMAL(8, 2) NOT NULL,
    stan_magazynowy INT NOT NULL DEFAULT 0,
    zdjecie VARCHAR(100) NOT NULL DEFAULT 'produkt_domyslny.jpg',
    CONSTRAINT fk_prod_kat FOREIGN KEY (kategoria_id) REFERENCES kategorie(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE zamowienia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produkt_id INT NOT NULL,
    klient VARCHAR(80) NOT NULL,
    ilosc INT NOT NULL,
    data_zamowienia DATE NOT NULL,
    CONSTRAINT fk_zam_prod FOREIGN KEY (produkt_id) REFERENCES produkty(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

INSERT INTO kategorie (id, nazwa) VALUES
(1, 'Peryferia'),
(2, 'Podzespoły'),
(3, 'Monitory'),
(4, 'Audio i Akcesoria');

INSERT INTO produkty (id, kategoria_id, nazwa, cena, stan_magazynowy, zdjecie) VALUES
(1, 1, 'Klawiatura Mechaniczna Pro', 299.00, 12, 'klawiatura.jpg'),
(2, 1, 'Mysz Gamingowa 16000 DPI', 149.90, 18, 'mysz.jpg'),
(3, 2, 'Dysk SSD NVMe 1TB', 369.00, 9, 'ssd.jpg'),
(4, 2, 'Pamięć RAM 32GB DDR5', 459.00, 7, 'ram.jpg'),
(5, 2, 'GeForce RTX 4060 8GB', 1399.00, 6, 'rtx4060.jpg'),
(6, 3, 'Monitor 27 IPS 144Hz', 899.00, 8, 'monitor.jpg'),
(7, 3, 'Monitor 24 Biurowy FHD', 489.00, 11, 'monitor24.jpg'),
(8, 4, 'Głośniki Biurkowe 2.0 USB', 119.00, 14, 'glosniki.jpg');

INSERT INTO zamowienia (id, produkt_id, klient, ilosc, data_zamowienia) VALUES
(1, 1, 'Jan Kowalski', 2, '2026-11-10'),
(2, 3, 'Anna Nowak', 1, '2026-11-12'),
(3, 5, 'Piotr Zieliński', 1, '2026-11-15'),
(4, 6, 'Maria Wiśniewska', 3, '2026-11-18');
