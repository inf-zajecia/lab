-- Plik startowy TSiAI L46-L47: Wypożyczalnia Rowerów BałtykRide Gdańsk
-- Utwórz bazę rowery (utf8mb4_polish_ci), kliknij ją w lewym panelu i zaimportuj ten plik.
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

DROP TABLE IF EXISTS wypozyczenia;
DROP TABLE IF EXISTS rowery;
DROP TABLE IF EXISTS typy;

CREATE TABLE typy (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nazwa VARCHAR(60) NOT NULL,
    stawka_godz DECIMAL(6, 2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE rowery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    typ_id INT NOT NULL,
    model VARCHAR(90) NOT NULL,
    dostepny TINYINT(1) NOT NULL DEFAULT 1,
    CONSTRAINT fk_rowery_typy FOREIGN KEY (typ_id) REFERENCES typy(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE wypozyczenia (
    id INT AUTO_INCREMENT PRIMARY KEY,
    rower_id INT NOT NULL,
    klient VARCHAR(80) NOT NULL,
    liczba_godzin INT NOT NULL,
    data_wypozyczenia DATE NOT NULL,
    CONSTRAINT fk_wyp_rowery FOREIGN KEY (rower_id) REFERENCES rowery(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

INSERT INTO typy (id, nazwa, stawka_godz) VALUES
(1, 'Rower miejski', 20.00),
(2, 'Rower górski MTB', 25.00),
(3, 'Rower elektryczny', 40.00);

INSERT INTO rowery (id, typ_id, model, dostepny) VALUES
(1, 1, 'Gazelle CityGo 28', 1),
(2, 1, 'Kross Trans 3.0', 1),
(3, 2, 'Trek Marlin 6', 1),
(4, 2, 'Giant Talon 2', 0),
(5, 3, 'Ecobike Traffic E-Bike', 1);

INSERT INTO wypozyczenia (id, rower_id, klient, liczba_godzin, data_wypozyczenia) VALUES
(1, 1, 'Jan Kowalski', 2, '2026-05-12'),
(2, 3, 'Anna Nowak', 3, '2026-05-14'),
(3, 5, 'Piotr Zieliński', 1, '2026-05-15');
