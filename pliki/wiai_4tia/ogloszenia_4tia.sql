-- Plik: ogloszenia_4tia.sql
CREATE DATABASE IF NOT EXISTS ogloszenia_4tia CHARACTER SET utf8mb4 COLLATE utf8mb4_polish_ci;
USE ogloszenia_4tia;

CREATE TABLE ogloszenia (id INT AUTO_INCREMENT PRIMARY KEY,
    tytul VARCHAR(100) NOT NULL,
    kategoria VARCHAR(40) NOT NULL,
    cena DECIMAL(10, 2) NOT NULL,
    data_dodania DATETIME DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB;

INSERT INTO ogloszenia (tytul, kategoria, cena) VALUES
('Korepetycje z matematyki i INF.03', 'Edukacja', 80.00),
('Rower szosowy 28 cali', 'Sport', 1450.00),
('Karta graficzna RTX 3060', 'Elektronika', 1100.00);

-- Tabela do zadania 12.2 (w bazie ogloszenia_4tia lub bezpiecznej):
CREATE TABLE IF NOT EXISTS uzytkownicy (id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(50) NOT NULL UNIQUE,
    haslo_hash VARCHAR(255) NOT NULL,
    bio TEXT) ENGINE=InnoDB;
