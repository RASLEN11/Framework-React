-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 02, 2025 at 01:39 PM
-- Server version: 8.0.31
-- PHP Version: 8.0.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `paiement`
--

-- --------------------------------------------------------

--
-- Table structure for table `comptables`
--

DROP TABLE IF EXISTS `comptables`;
CREATE TABLE IF NOT EXISTS `comptables` (
  `user_id` int NOT NULL,
  `fullName` varchar(255) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  PRIMARY KEY (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `comptables`
--

INSERT INTO `comptables` (`user_id`, `fullName`, `email`, `password`, `status`) VALUES
(8, 'comptable1', 'comptable1@gmail.com', 'comptable1', 'Active');

-- --------------------------------------------------------

--
-- Table structure for table `coordinateurs`
--

DROP TABLE IF EXISTS `coordinateurs`;
CREATE TABLE IF NOT EXISTS `coordinateurs` (
  `user_id` int NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `fonction` varchar(100) NOT NULL,
  `cin` varchar(10) NOT NULL,
  `rib` varchar(24) NOT NULL,
  `banque` varchar(100) NOT NULL,
  `status` enum('Active','Inactive') DEFAULT 'Active',
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `coordinateurs`
--

INSERT INTO `coordinateurs` (`user_id`, `full_name`, `email`, `password`, `fonction`, `cin`, `rib`, `banque`, `status`, `createdAt`) VALUES
(7, 'coord1', 'coord@gmail.com', 'user213456', 'Coordinateur', '00000000', '0000000000000000000', 'UNKNOWN', 'Active', '2025-11-19 10:12:25');

-- --------------------------------------------------------

--
-- Table structure for table `formateurs`
--

DROP TABLE IF EXISTS `formateurs`;
CREATE TABLE IF NOT EXISTS `formateurs` (
  `user_id` int NOT NULL,
  `fullName` varchar(255) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `cin` varchar(10) DEFAULT NULL,
  `address` text NOT NULL,
  `rib` varchar(24) NOT NULL,
  `bank` varchar(100) NOT NULL,
  `createdAt` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `formateurs`
--

INSERT INTO `formateurs` (`user_id`, `fullName`, `email`, `password`, `cin`, `address`, `rib`, `bank`, `createdAt`) VALUES
(12, 'formatteur1', 'form1@gmail.com', 'formateur1', '00000000', 'Unknown', '00000000000000000000', 'Unknown', '2025-11-26 12:50:31'),
(13, 'formatteur2', 'form2@gmail.com', 'formateur2', '00000000', 'Unknown', '00000000000000000000', 'Unknown', '2025-11-28 11:39:04');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE IF NOT EXISTS `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(50) NOT NULL,
  `role` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT 'user',
  PRIMARY KEY (`user_id`)
) ENGINE=MyISAM AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `password`, `role`) VALUES
(1, 'meskini5', 'themeskini@gmail.com', 'meskini123456', 'admin');
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
