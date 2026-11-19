-- Plik: biblioteka_4tia.sql (do wykonania w phpMyAdmin -> zakładka SQL)
CREATE DATABASE IF NOT EXISTS biblioteka_4tia
CHARACTER SET utf8mb4 COLLATE utf8mb4_polish_ci;

USE biblioteka_4tia;

CREATE TABLE autorzy (id INT AUTO_INCREMENT PRIMARY KEY,
    imie VARCHAR(50) NOT NULL,
    nazwisko VARCHAR(60) NOT NULL) ENGINE=InnoDB;

CREATE TABLE ksiazki (id INT AUTO_INCREMENT PRIMARY KEY,
    tytul VARCHAR(120) NOT NULL,
    rok_wydania INT NOT NULL,
    autor_id INT NOT NULL,
    CONSTRAINT fk_ksiazka_autor FOREIGN KEY (autor_id) REFERENCES autorzy(id) ON DELETE CASCADE) ENGINE=InnoDB;

CREATE TABLE wypozyczenia (id INT AUTO_INCREMENT PRIMARY KEY,
    czytelnik VARCHAR(80) NOT NULL,
    data_wyp DATE NOT NULL,
    ksiazka_id INT NOT NULL,
    CONSTRAINT fk_wyp_ksiazka FOREIGN KEY (ksiazka_id) REFERENCES ksiazki(id) ON DELETE CASCADE) ENGINE=InnoDB;

INSERT INTO autorzy (imie, nazwisko) VALUES
('Adam', 'Mickiewicz'),
('Olga', 'Tokarczuk'),
('Andrzej', 'Sapkowski');

INSERT INTO ksiazki (tytul, rok_wydania, autor_id) VALUES
('Pan Tadeusz', 1834, 1),
('Księgi Jakubowe', 2014, 2),
('Empuzjon', 2022, 2),
('Ostatnie życzenie', 1993, 3),
('Rozdroże kruków', 2024, 3);

INSERT INTO wypozyczenia (czytelnik, data_wyp, ksiazka_id) VALUES
('Jan Kowalski', '2026-10-01', 1),
('Anna Nowak', '2026-10-05', 3),
('Piotr Zieliński', '2026-10-10', 5),
('Maria Wiśniewska', '2026-10-12', 4);
