-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Apr 09, 2026 at 10:03 AM
-- Server version: 8.0.30
-- PHP Version: 7.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `resto`
--

-- --------------------------------------------------------

--
-- Table structure for table `trx_food_delivery`
--

CREATE TABLE `trx_food_delivery` (
  `id` int NOT NULL,
  `title` varchar(100) NOT NULL,
  `status` enum('pending','progress','done') NOT NULL,
  `priority` enum('low','medium','high') NOT NULL,
  `description` text,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `trx_food_delivery`
--

INSERT INTO `trx_food_delivery` (`id`, `title`, `status`, `priority`, `description`, `updated_at`, `created_at`) VALUES
(2, 'Ini untuk VIP', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:49:57'),
(3, 'Ini untuk VIP 2', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:05'),
(4, 'Ini untuk VIP 3', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:09'),
(5, 'Ini untuk VIP 4', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:14'),
(6, 'Ini untuk VIP 5', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:17'),
(7, 'Ini untuk VIP 6', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:20'),
(8, 'Ini untuk VIP 7', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:22'),
(9, 'Ini untuk VIP 8', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:26'),
(10, 'Ini untuk VIP 9', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:29'),
(11, 'Ini untuk VIP 10', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:32'),
(12, 'Ini untuk VIP 11', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:35'),
(13, 'Ini untuk VIP 12', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:38'),
(14, 'Ini untuk VIP 13', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:40'),
(15, 'Ini untuk VIP 14', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:44'),
(16, 'Ini untuk VIP 15', 'pending', 'high', 'lorem ipsum', NULL, '2026-04-09 09:50:47');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `trx_food_delivery`
--
ALTER TABLE `trx_food_delivery`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `trx_food_delivery`
--
ALTER TABLE `trx_food_delivery`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
