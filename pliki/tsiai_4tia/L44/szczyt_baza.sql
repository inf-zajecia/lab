-- Plik startowy TSiAI L44: Wypożyczalnia Szczyt
-- Utwórz bazę szczyt_proba (utf8mb4_polish_ci), kliknij ją i zaimportuj ten plik.
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

DROP TABLE IF EXISTS sprzet;

CREATE TABLE sprzet (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nazwa VARCHAR(80) NOT NULL,
    cena_doba DECIMAL(6, 2) NOT NULL,
    dostepny TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

INSERT INTO sprzet (id, nazwa, cena_doba, dostepny) VALUES
(1, 'Narty zjazdowe Carving 170 cm', 45.00, 1),
(2, 'Deska snowboardowa All-Mountain', 55.00, 1),
(3, 'Rakiety śnieżne górskie', 30.00, 1);
