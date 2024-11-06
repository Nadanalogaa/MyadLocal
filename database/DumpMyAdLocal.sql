-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: localhost    Database: myadlocal
-- ------------------------------------------------------
-- Server version	9.0.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `agency`
--

DROP TABLE IF EXISTS `agency`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `agency` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `COMPANY_TYPE` varchar(128) NOT NULL,
  `COMPANY_NAME` varchar(128) NOT NULL,
  `REG_NO` varchar(128) NOT NULL,
  `VAT_NO` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `LANDLINE` varchar(64) NOT NULL,
  `MOBILE` varchar(64) NOT NULL,
  `ADDRESS` varchar(128) NOT NULL,
  `PASSWORD` varchar(64) DEFAULT NULL,
  `INDUSTRY_TYPE` int NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agency`
--

LOCK TABLES `agency` WRITE;
/*!40000 ALTER TABLE `agency` DISABLE KEYS */;
INSERT INTO `agency` VALUES (5,'Ram','Suresh','private_company_ltd','Reliance','VN19203','843795','ram@gmail.com','044-29484859','982948103934','Chennai','$2a$10$nGZW23RQ9adB.5gFACfJq.2ZcNfWCZWwZPzbpIcHtsBqPYUNtl9p.',1);
/*!40000 ALTER TABLE `agency` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `advertiser`
--

DROP TABLE IF EXISTS `advertiser`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `advertiser` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `COMPANY_TYPE` varchar(128) NOT NULL,
  `COMPANY_NAME` varchar(128) NOT NULL,
  `REG_NO` varchar(128) NOT NULL,
  `VAT_NO` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `LANDLINE` varchar(64) NOT NULL,
  `MOBILE` varchar(64) NOT NULL,
  `ADDRESS` varchar(128) NOT NULL,
  `PASSWORD` varchar(64) DEFAULT NULL,
  `INDUSTRY_TYPE` int DEFAULT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `advertiser`
--

LOCK TABLES `advertiser` WRITE;
/*!40000 ALTER TABLE `advertiser` DISABLE KEYS */;
INSERT INTO `advertiser` VALUES (11,'Suresh','Babu','private_company_ltd','Honeywell Inc','VN1001','837495','suresh@gmail.com','044-20393409','9943490811','Nandanam, Chennai','$2a$10$au2QmBDZEEsPZJuyWAIyB.xFLH53rTytazeOcs6UevbRP/pXhD6Ra',1);
/*!40000 ALTER TABLE `advertiser` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `networkowner`
--

DROP TABLE IF EXISTS `networkowner`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `networkowner` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `COMPANY_TYPE` varchar(128) NOT NULL,
  `COMPANY_NAME` varchar(128) NOT NULL,
  `REG_NO` varchar(128) NOT NULL,
  `VAT_NO` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `LANDLINE` varchar(64) NOT NULL,
  `MOBILE` varchar(64) NOT NULL,
  `ADDRESS` varchar(128) NOT NULL,
  `PASSWORD` varchar(64) DEFAULT NULL,
  `NETWORKTYPE` int NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `networkowner`
--

LOCK TABLES `networkowner` WRITE;
/*!40000 ALTER TABLE `networkowner` DISABLE KEYS */;
INSERT INTO `networkowner` VALUES (3,'Madhan','Ayyappan','public_company_ltd','Dellaware Ltd','VN527927','902040580','madhan@gmail.com','044-504565084','94859682849','Chennai','$2a$10$SDptQLhyW6Q3uS6e2kfruO4dOrSxQ9UNa4HjlJfLPSg2FtMSlIVsS',1);
/*!40000 ALTER TABLE `networkowner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `staff`
--

DROP TABLE IF EXISTS `staff`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `staff` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `PHONE` varchar(64) NOT NULL,
  `ADDRESS` varchar(128) DEFAULT NULL,
  `PASSWORD` varchar(256) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `staff`
--

LOCK TABLES `staff` WRITE;
/*!40000 ALTER TABLE `staff` DISABLE KEYS */;
INSERT INTO `staff` VALUES (2,'Praveena','Praveena','praveena@gmail.com','8970623154','Jaya Nagar, Bangalore','$2a$10$NL6b.76rnkOUz6gc6vijz.gQcDJILVbecoc3jxWDcSxyNIZNn4Xw6'),(3,'Rani','Rani','rani@gmail.com','8799012901','Anna Nagar, Chennai','$2a$10$3Q2uc9A.XEn3Kw22weamfOsiIUS/SLmPhy0helTJQ5Yo.IzEf6zja'),(4,'Jaya','Jaya','jaya@gmail.com','9923489001','Bhoomi Nagar, Trichy','$2a$10$kGWBlMWX2HzWq0RQZIN3QO/7TwbDOTM1p0vB5ky/tk2i6kMFy2ehu');
/*!40000 ALTER TABLE `staff` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `PHONE` varchar(64) NOT NULL,
  `ADDRESS` varchar(128) DEFAULT NULL,
  `ROLE` varchar(45) NOT NULL,
  `ROLE2` varchar(45) NOT NULL,
  `PASSWORD` varchar(256) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
INSERT INTO `admin` VALUES (1,'Sanjay','Raja','sanjay@gmail.com','8928390123','London','admin','superadmin','$2a$10$V3MUHIfFsQTV0DHYKUIC.e50TTeWP0d9drrA6qil3ty1fn3zEUEUm');
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `industrytype`
--

DROP TABLE IF EXISTS `industrytype`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `industrytype` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `NAME` varchar(128) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `industrytype`
--

LOCK TABLES `industrytype` WRITE;
/*!40000 ALTER TABLE `industrytype` DISABLE KEYS */;
INSERT INTO `industrytype` VALUES (1,'Retail'),(2,'Manufacturing'),(6,'HealthCare'),(7,'Entertainment'),(12,'banking'),(13,'Agriculture');
/*!40000 ALTER TABLE `industrytype` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `networktype`
--

DROP TABLE IF EXISTS `networktype`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `networktype` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `NAME` varchar(128) NOT NULL,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `networktype`
--

LOCK TABLES `networktype` WRITE;
/*!40000 ALTER TABLE `networktype` DISABLE KEYS */;
INSERT INTO `networktype` VALUES (1,'Wireless'),(2,'Cloud Network'),(4,'GAN'),(7,'Firewall');
/*!40000 ALTER TABLE `networktype` ENABLE KEYS */;
UNLOCK TABLES;

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;


-- Dump completed on 2024-10-06 21:15:34

--
-- Table structure for table `register`
--

DROP TABLE IF EXISTS `register`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `register` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `FIRSTNAME` varchar(128) NOT NULL,
  `LASTNAME` varchar(128) NOT NULL,
  `USER_TYPE` varchar(128) NOT NULL,
  `COMPANY_TYPE` varchar(128) NOT NULL,
  `COMPANY_NAME` varchar(128) NOT NULL,
  `REGISTRATION_NUMBER` varchar(128) NOT NULL,
  `VAT_NUMBER` varchar(128) NOT NULL,
  `EMAIL` varchar(64) NOT NULL,
  `LANDLINE_NO` varchar(64) NOT NULL,
  `MOBILE_NO` varchar(128) NOT NULL,
  `ADDRESS` varchar(64) NOT NULL,
  `IS_APPROVED` BOOLEAN DEFAULT FALSE,
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `register`
--

LOCK TABLES `register` WRITE;
/*!40000 ALTER TABLE `register` DISABLE KEYS */;
-- INSERT INTO `agency` VALUES (1,'Madhan','Rajan','madhan.rajan@gmail.com','+918394788908','Electronic City, Bangalore','Mega Arts',1),(2,'Kannan','Raman','kannan.raman@gmail.com','9976512893','Jaya Nagar, Bangalore','SS Entertainment Inc',1),(3,'Ravi','Kumar','ravi.kumar@gmail.com','7882390812','Perambalur, Perambalur','Ravi Agencies',1),(4,'Manu','Raj','manu.raj@gmail.com','8898760020','Ariyalur, Ariyalur','Manu Arts',2);
/*!40000 ALTER TABLE `register` ENABLE KEYS */;
UNLOCK TABLES;



--
-- Table structure for table `screen`
--

DROP TABLE IF EXISTS `screen`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `screen` (
  `ID` int NOT NULL AUTO_INCREMENT,
  `SERIAL_NO` varchar(255) NOT NULL,
  `SCREEN_TYPE` varchar(255) NOT NULL,
  `SCREEN_IDENTIFICATION_ID` varchar(255) NOT NULL,
  `STORE_SCREEN_ID` varchar(255) DEFAULT NULL,
  `SCREEN_NO` varchar(255) DEFAULT NULL,
  `TOTAL_SCREENS` int DEFAULT NULL,
  `SCREEN_LOCATION` varchar(255) DEFAULT NULL,
  `OWNER` varchar(255) DEFAULT NULL,
  `STORE_NAME` varchar(255) DEFAULT NULL,
  `RETAIL_GROUP` varchar(255) DEFAULT NULL,
  `ADDRESS` varchar(255) DEFAULT NULL,
  `POST_CODE` varchar(50) DEFAULT NULL,
  `COUNTY` varchar(255) DEFAULT NULL,
  `COUNTRY` varchar(255) DEFAULT NULL,
  `SCREEN_IMAGE` varchar(255) DEFAULT NULL,
  `CSV_FILE` varchar(255) DEFAULT NULL,
  `IMAGE_FILE` varchar(255) DEFAULT NULL,
  `IS_DELETED` tinyint(1) DEFAULT '0',
  `LAT` decimal(9,6) DEFAULT NULL,
  `LON` decimal(10,6) DEFAULT NULL,
  `RES_WIDTH` int DEFAULT NULL,
  `RES_HEIGHT` int DEFAULT NULL,
  `CREATED_BY` int DEFAULT NULL,
  `UPDATED_BY` int DEFAULT NULL,
  `CREATED_AT` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `UPDATED_AT` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `screen`
--

LOCK TABLES `screen` WRITE;
/*!40000 ALTER TABLE `screen` DISABLE KEYS */;
INSERT INTO `screen` VALUES (1,'SN001','Digital','ID001','STORE001','SCREEN001',5,'London','Owner A','Store A','Group A','1 Oxford Street','W1D 2DN','Greater London','UK',NULL,NULL,NULL,0,51.507400,-0.127800,1200,1078,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(2,'SN002','LED','ID002','STORE002','SCREEN002',3,'Manchester','Owner B','Store B','Group B','2 Market Street','M1 1PW','Greater Manchester','UK',NULL,NULL,NULL,0,53.480800,-2.242600,1280,720,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(3,'SN003','LCD','ID003','STORE003','SCREEN003',4,'Birmingham','Owner C','Store C','Group A','3 Bull Ring','B5 4BE','West Midlands','UK',NULL,NULL,NULL,0,52.486200,-1.890400,1920,1080,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(4,'SN004','Digital','ID004','STORE004','SCREEN004',6,'Liverpool','Owner D','Store D','Group C','4 Church Street','L1 1DA','Merseyside','UK',NULL,NULL,NULL,0,53.408400,-2.991600,800,600,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(5,'SN005','OLED','ID005','STORE005','SCREEN005',2,'Glasgow','Owner E','Store E','Group B','5 Buchanan Street','G1 2FF','Glasgow','UK',NULL,NULL,NULL,0,55.864200,-4.251800,1440,900,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(6,'SN006','Digital','ID006','STORE006','SCREEN006',8,'Leeds','Owner F','Store F','Group A','6 Briggate','LS1 6HF','West Yorkshire','UK',NULL,NULL,NULL,0,53.800800,-1.549100,1600,1200,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(7,'SN007','LED','ID007','STORE007','SCREEN007',7,'Newcastle','Owner G','Store G','Group C','7 Northumberland Street','NE1 7AF','Tyne and Wear','UK',NULL,NULL,NULL,0,54.978400,-1.617439,1024,768,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(8,'SN008','LCD','ID008','STORE008','SCREEN008',1,'Cardiff','Owner H','Store H','Group A','8 Queen Street','CF10 2HQ','Wales','UK',NULL,NULL,NULL,0,51.481600,-3.179100,1280,800,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(9,'SN009','Digital','ID009','STORE009','SCREEN009',10,'Bristol','Owner I','Store I','Group B','9 Broadmead','BS1 3HZ','Bristol','UK',NULL,NULL,NULL,0,51.454500,-2.587900,2560,1440,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(10,'SN010','OLED','ID010','STORE010','SCREEN010',9,'Sheffield','Owner J','Store J','Group C','10 Fargate','S1 2HE','South Yorkshire','UK',NULL,NULL,NULL,0,53.381100,-1.470100,1366,768,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(11,'SN011','LED','ID011','STORE011','SCREEN011',4,'Nottingham','Owner K','Store K','Group A','11 Victoria Centre','NG1 3QE','Nottinghamshire','UK',NULL,NULL,NULL,0,52.954800,-1.158100,1920,1200,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(12,'SN012','Digital','ID012','STORE012','SCREEN012',5,'Coventry','Owner L','Store L','Group B','12 West Orchards','CV1 1QS','West Midlands','UK',NULL,NULL,NULL,0,52.405800,-1.511000,1600,900,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(13,'SN013','LCD','ID013','STORE013','SCREEN013',3,'Leicester','Owner M','Store M','Group C','13 Highcross','LE1 4AN','Leicestershire','UK',NULL,NULL,NULL,0,52.636900,-1.139800,1280,1024,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(14,'SN014','OLED','ID014','STORE014','SCREEN014',6,'Edinburgh','Owner N','Store N','Group A','14 Princes Street','EH2 2AN','Scotland','UK',NULL,NULL,NULL,0,55.953300,-3.188300,1360,768,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58'),(15,'SN015','Digital','ID015','STORE015','SCREEN015',8,'Cardiff','Owner O','Store O','Group B','15 Castle Street','CF10 1BX','Wales','UK',NULL,NULL,NULL,0,51.481600,-3.179100,1920,1080,1,1,'2024-10-27 19:04:58','2024-10-27 19:04:58');
/*!40000 ALTER TABLE `screen` ENABLE KEYS */;
UNLOCK TABLES;