-- Baza danych: wedkowanie
-- Arkusz 01 — Portal Wędkarski (INF.03)
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS `wedkowanie`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_polish_ci;

USE `wedkowanie`;

DROP TABLE IF EXISTS `lowisko`;
DROP TABLE IF EXISTS `okres_ochronny`;
DROP TABLE IF EXISTS `ryby`;

CREATE TABLE `ryby` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nazwa` VARCHAR(60) NOT NULL,
  `wystepowanie` VARCHAR(120) NOT NULL,
  `styl_zycia` TINYINT UNSIGNED NOT NULL COMMENT '1 = drapieżnik, 2 = spokojnego żeru',
  PRIMARY KEY (`id`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE `okres_ochronny` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ryby_id` INT UNSIGNED NOT NULL,
  `od_miesiaca` TINYINT UNSIGNED NOT NULL,
  `do_miesiaca` TINYINT UNSIGNED NOT NULL,
  `wymiar_ochronny` SMALLINT UNSIGNED NOT NULL COMMENT 'w cm',
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_okres_ryby` FOREIGN KEY (`ryby_id`) REFERENCES `ryby` (`id`) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

CREATE TABLE `lowisko` (`id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `ryby_id` INT UNSIGNED NOT NULL,
  `akwen` VARCHAR(100) NOT NULL,
  `wojewodztwo` VARCHAR(60) NOT NULL,
  `rodzaj` TINYINT UNSIGNED NOT NULL COMMENT '1 = morze, 2 = jezioro, 3 = rzeka, 4 = staw',
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_lowisko_ryby` FOREIGN KEY (`ryby_id`) REFERENCES `ryby` (`id`) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_polish_ci;

INSERT INTO `ryby` (`id`, `nazwa`, `wystepowanie`, `styl_zycia`) VALUES
(1, 'Szczupak pospolity', 'rzeki, jeziora, zastoiska', 1),
(2, 'Sandacz pospolity', 'duże rzeki i zbiorniki zaporowe', 1),
(3, 'Sum europejski', 'głębokie rzeki, starorzecza', 1),
(4, 'Okoń europejski', 'jeziora, rzeki, stawy', 1),
(5, 'Pstrąg potokowy', 'chłodne rzeki i potoki górskie', 1),
(6, 'Karp królewski', 'stawy, jeziora, wolne rzeki', 2),
(7, 'Leszcz', 'jeziora i wolno płynące rzeki', 2),
(8, 'Lin', 'zarośnięte stawy i jeziora', 2),
(9, 'Troć wędrowna', 'Bałtyk i rzeki Pomorza', 1);

INSERT INTO `okres_ochronny` (`id`, `ryby_id`, `od_miesiaca`, `do_miesiaca`, `wymiar_ochronny`) VALUES
(1, 1, 1, 4, 50),
(2, 2, 1, 5, 50),
(3, 3, 1, 5, 70),
(4, 4, 0, 0, 18),
(5, 5, 9, 12, 30),
(6, 6, 0, 0, 30),
(7, 7, 0, 0, 0),
(8, 9, 10, 12, 35);

INSERT INTO `lowisko` (`id`, `ryby_id`, `akwen`, `wojewodztwo`, `rodzaj`) VALUES
(1, 1, 'Jezioro Żarnowieckie', 'Pomorskie', 2),
(2, 3, 'Wisła (dolny bieg)', 'Pomorskie', 3),
(3, 9, 'Słupia', 'Pomorskie', 3),
(4, 5, 'Radunia', 'Pomorskie', 3),
(5, 2, 'Zalew Zegrzyński', 'Mazowieckie', 2),
(6, 1, 'Jezioro Śniardwy', 'Warmińsko-Mazurskie', 2),
(7, 3, 'Odra (Ścinawa)', 'Dolnośląskie', 3),
(8, 4, 'Narew', 'Mazowieckie', 3),
(9, 6, 'Stawy Milickie', 'Dolnośląskie', 4),
(10, 9, 'Zatoka Gdańska', 'Pomorskie', 1);
