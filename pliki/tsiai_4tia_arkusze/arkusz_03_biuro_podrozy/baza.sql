-- Baza danych: podroze
-- Arkusz 03 — Biuro Podróży Horyzont (INF.03)
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS `podroze`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_polish_ci;

USE `podroze`;

DROP TABLE IF EXISTS `rezerwacje`;
DROP TABLE IF EXISTS `wycieczki`;
DROP TABLE IF EXISTS `zdjecia`;

CREATE TABLE `zdjecia` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nazwaPliku` VARCHAR(100) NOT NULL,
  `podpis` VARCHAR(120) NOT NULL,
  PRIMARY KEY (`id`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE `wycieczki` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `zdjecia_id` INT UNSIGNED NOT NULL,
  `dataWyjazdu` DATE NOT NULL,
  `cel` VARCHAR(120) NOT NULL,
  `cena` DECIMAL(8,2) NOT NULL,
  `dostepna` TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_wycieczki_zdjecia` FOREIGN KEY (`zdjecia_id`) REFERENCES `zdjecia` (`id`) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE `rezerwacje` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `wycieczki_id` INT UNSIGNED NOT NULL,
  `klient` VARCHAR(100) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `liczba_osob` TINYINT UNSIGNED NOT NULL,
  `data_zgloszenia` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_rezerwacje_wycieczki` FOREIGN KEY (`wycieczki_id`) REFERENCES `wycieczki` (`id`) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

INSERT INTO `zdjecia` (`id`, `nazwaPliku`, `podpis`) VALUES
(1, 'gdansk.svg', 'Gdańsk — Żuraw nad Motławą'),
(2, 'tatry.svg', 'Tatry — Morskie Oko o świcie'),
(3, 'mazury.svg', 'Mazury — Szlak Wielkich Jezior'),
(4, 'krakow.svg', 'Kraków — Sukiennice i Rynek Główny'),
(5, 'wroclaw.svg', 'Wrocław — Ostrów Tumski nad Odrą'),
(6, 'bieszczady.svg', 'Bieszczady — Połonina Wetlińska');

INSERT INTO `wycieczki` (`id`, `zdjecia_id`, `dataWyjazdu`, `cel`, `cena`, `dostepna`) VALUES
(1, 2, '2026-06-14', 'Zakopane i Morskie Oko (4 dni)', 1690.00, 1),
(2, 3, '2026-06-28', 'Rejs po Wielkich Jeziorach Mazurskich (3 dni)', 1250.00, 1),
(3, 4, '2026-07-05', 'Kraków i Wieliczka — szlak historyczny (3 dni)', 1180.00, 1),
(4, 5, '2026-07-19', 'Wrocław i Góry Stołowe (4 dni)', 1420.00, 1),
(5, 6, '2026-08-09', 'Bieszczady — wędrówki połoninami (5 dni)', 1840.00, 1),
(6, 1, '2026-05-10', 'Trójmiasto Weekend (wyjazd archiwalny)', 890.00, 0);

INSERT INTO `rezerwacje` (`id`, `wycieczki_id`, `klient`, `email`, `liczba_osob`) VALUES
(1, 1, 'Anna Kowalska', 'anna.kowalska@example.pl', 2),
(2, 2, 'Michał Nowak', 'm.nowak@example.pl', 4),
(3, 3, 'Karolina Zielińska', 'k.zielinska@example.pl', 3);
