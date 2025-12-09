-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 21, 2024 at 01:55 PM
-- Server version: 10.4.22-MariaDB
-- PHP Version: 8.1.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vueproject`
--

-- --------------------------------------------------------

--
-- Table structure for table `tblcheckout`
--

CREATE TABLE `tblcheckout` (
  `oid` int(10) NOT NULL,
  `pid` varchar(20) NOT NULL,
  `quantity` varchar(10) NOT NULL,
  `totalp` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tblcheckout`
--

INSERT INTO `tblcheckout` (`oid`, `pid`, `quantity`, `totalp`) VALUES
(1, 'V003', '1', '1.8'),
(2, 'F002', '2', '2.4'),
(3, 'V003', '1', '45'),
(4, 'V002', '1', '54');

-- --------------------------------------------------------

--
-- Table structure for table `tblenquiry`
--

CREATE TABLE `tblenquiry` (
  `eid` int(11) NOT NULL,
  `uname` varchar(30) NOT NULL,
  `uemail` varchar(30) NOT NULL,
  `usub` varchar(50) NOT NULL,
  `message` varchar(1000) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tblenquiry`
--

INSERT INTO `tblenquiry` (`eid`, `uname`, `uemail`, `usub`, `message`) VALUES
(1, '1', '2@g.com', '3', '4'),
(2, '1', '2@g.com', '3', '4'),
(3, '1', '2@g.com', '3', '4'),
(4, '1', '2@g.com', '3', '4'),
(5, 'ww', 'ryanwong@gmail.com', 'A', 'B'),
(6, 'w2', 'ryan@gmail.com', 'wong', 'hello'),
(7, 'ww', 'ww@gmail.com', 'eee', 'fff'),
(8, 'ww', 'w@gmail.com', 'f', 'r'),
(9, 'ww', 'w@gmail.com', 'fff', 'www'),
(10, 'www', '12@gmail.co', '111@gmail.com', 'hello'),
(11, 'www', '12@gmail.co', '111@gmail.com', 'hello'),
(12, 'www', '12@gmail.co', '111@gmail.com', 'hello'),
(13, 'www', '12@g.com', 'bbb', 'ccc'),
(14, 'www', 'w@g.com', 'eee', 'ddd'),
(15, 'www', 'w@gmail.com', 'bbb', 'c'),
(16, 'w', 'w@g.com', 'eee', 'ddd'),
(17, 'ww', 'w@gmai.com', 'ee', 'dd'),
(18, 'ww', 'w@g.com', 'ee', 'dd'),
(19, 'ww', 'w@g.co', 'bbb', 'ccc'),
(20, 'ww', 'w@g.co', 'bbb', 'ccc'),
(21, 'ww', '12@g.com', 'dd', 'dd'),
(22, 'ww', 'w@g.com', 'ab', 'cd'),
(23, 'ww', 'w@g.com', 'ab', 'cd'),
(24, 'ww', 'w@g.com', 'ab', 'cdffff'),
(25, 'ww', 'w@g.com', 'ab', 'cd'),
(26, 'ww', 'w@g.com', 'ab', 'cd'),
(27, 'ww', 'w@g.com', 'ab', 'cd');

-- --------------------------------------------------------

--
-- Table structure for table `tblproduct`
--

CREATE TABLE `tblproduct` (
  `pnum` int(10) NOT NULL,
  `code` varchar(20) NOT NULL,
  `pimg` varchar(100) NOT NULL,
  `pname` varchar(100) NOT NULL,
  `pdescr` varchar(300) NOT NULL,
  `pprice` float NOT NULL,
  `ptype` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tblproduct`
--

INSERT INTO `tblproduct` (`pnum`, `code`, `pimg`, `pname`, `pdescr`, `pprice`, `ptype`) VALUES
(1, 'F001', 'img/product/663cade686b39.jpeg', 'Apple (10KG)', 'Juicy and sweet fruit', 68, 'fruit'),
(2, 'F002', 'img/product/663cadf6b2f8d.jpeg', 'Banana (1KG)', 'Yellow and curved fruit', 12, 'fruit'),
(3, 'F003', 'img/product/663cae189522c.jpeg', 'Orange (3KG)', 'Citrus fruit with tangy flavor', 18, 'fruit'),
(4, 'F004', 'img/product/663cae21db18e.jpeg', 'Strawberry (5KG)', 'Small, red, and juicy fruit', 45, 'fruit'),
(5, 'F005', 'img/product/663cae3ad8c77.jpeg', 'Grapes (5KG)', 'Small, round, and sweet fruit', 78, 'fruit'),
(6, 'V001', 'img/product/6648bdc45a4d2.jpeg', 'Carrot (5kg)', 'Fresh and crunchy orange carrots', 54.5, 'vegetable'),
(7, 'V002', 'img/product/6648bde193f44.jpeg', 'Broccoli (5kg)', 'Organic green broccoli florets', 54, 'vegetable'),
(8, 'V003', 'img/product/6648bded943af.jpg', 'Spinach (3kg)', 'Fresh leafy green spinach', 45, 'vegetable'),
(9, 'V004', 'img/product/6648be38b6fb1.jpg', 'Tomato (4kg)', 'Vibrant and sweet red capsicums', 40, 'vegetable'),
(10, 'V005', 'img/product/6648be427c384.jpeg', 'Bell Pepper (7kg)', 'Crisp and fresh green cabbage', 40.5, 'vegetable'),
(11, 'S001', 'img/product/663caefee040c.jpeg', 'Lettuce Seedling', 'Young lettuce plant ready for planting', 0.8, 'seedling'),
(12, 'S002', 'img/product/663caf1166234.jpeg', 'Tomato Seedling', 'Small tomato plant ready for transplantation', 1, 'seedling'),
(13, 'S003', 'img/product/663caf33856b3.jpeg', 'Pepper Seedling', 'Young pepper plant suitable for growing', 1.2, 'seedling'),
(14, 'S004', 'img/product/663caf28da9c2.jpeg', 'Cucumber Seedling', 'Healthy cucumber plant ready for potting', 1.1, 'seedling'),
(15, 'S005', 'img/product/663caf74c0603.jpeg', 'Herb Seedling Mix', 'Assorted herb seedlings for herb garden', 1.5, 'seedling'),
(19, 'V007', 'img/product/6648bdc45a4d2.jpeg', 'Carrot (10kg)', 'Fresh and crunchy orange carrots', 85, 'vegetable'),
(20, 'V006', 'img/product/6648bde193f44.jpeg', 'Broccoli (10kg)', 'Organic green broccoli florets', 105, 'vegetable'),
(21, 'V008', 'img/product/6648bded943af.jpg', 'Spinach (6kg)', 'Fresh leafy green spinach', 75, 'vegetable'),
(22, 'V009', 'img/product/6648be38b6fb1.jpg', 'Tomato (8kg)', 'Vibrant and sweet red capsicums', 68.5, 'vegetable'),
(23, 'V0010', 'img/product/6648be427c384.jpeg', 'Bell Pepper (10kg)', 'Crisp and fresh green cabbage', 80.5, 'vegetable');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tblcheckout`
--
ALTER TABLE `tblcheckout`
  ADD PRIMARY KEY (`oid`);

--
-- Indexes for table `tblenquiry`
--
ALTER TABLE `tblenquiry`
  ADD PRIMARY KEY (`eid`);

--
-- Indexes for table `tblproduct`
--
ALTER TABLE `tblproduct`
  ADD PRIMARY KEY (`pnum`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tblcheckout`
--
ALTER TABLE `tblcheckout`
  MODIFY `oid` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `tblenquiry`
--
ALTER TABLE `tblenquiry`
  MODIFY `eid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `tblproduct`
--
ALTER TABLE `tblproduct`
  MODIFY `pnum` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
