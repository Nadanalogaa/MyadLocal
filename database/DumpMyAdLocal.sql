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
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agency`
--

LOCK TABLES `agency` WRITE;
/*!40000 ALTER TABLE `agency` DISABLE KEYS */;
-- INSERT INTO `agency` VALUES (1,'Madhan','Rajan','madhan.rajan@gmail.com','+918394788908','Electronic City, Bangalore','Mega Arts',1),(2,'Kannan','Raman','kannan.raman@gmail.com','9976512893','Jaya Nagar, Bangalore','SS Entertainment Inc',1),(3,'Ravi','Kumar','ravi.kumar@gmail.com','7882390812','Perambalur, Perambalur','Ravi Agencies',1),(4,'Manu','Raj','manu.raj@gmail.com','8898760020','Ariyalur, Ariyalur','Manu Arts',2);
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
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `advertiser`
--

LOCK TABLES `advertiser` WRITE;
/*!40000 ALTER TABLE `advertiser` DISABLE KEYS */;
-- INSERT INTO `advertiser` VALUES (1,'ZUDIO INC','','','','zudio@gmail.com','9586970242','Tambaram, Chennai','Tata Group Inc',1),(2,'Suresh','Babu','','','suresh.nilastores@gmail.com','9943490811','Guindy, Chennai','Nila Stores',1),(3,'Ram','Kumar','','','info@q2m.in','9940313015','Gowrivakkam, Chennai','Q2M technologies Pvt Ltd',2),(4,'Kevin','Pal','','','madurai.reliance@gmail.com','+918920238935','K.K Nagar, Madurai','Reliance Madurai',1),(5,'Anand','Kumar','','','anand@gmail.com','9983719234','Chennai','HKY Pvt Ltd',NULL),(10,'test2','test2','','','test2@gmail.com','9943490811','Chennai','test2',NULL);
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
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `networkowner`
--

LOCK TABLES `networkowner` WRITE;
/*!40000 ALTER TABLE `networkowner` DISABLE KEYS */;
-- INSERT INTO `networkowner` VALUES (1,'Sanjay','Raja','sanjay@gmail.com','+119203493489','London','ClearTech Digital',1),(2,'Ravi','Kumar','ravi@gmail.com','7898723781','Sweden','Spar Group',1);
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
  PRIMARY KEY (`ID`),
  UNIQUE KEY `ID_UNIQUE` (`ID`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `staff`
--

LOCK TABLES `staff` WRITE;
/*!40000 ALTER TABLE `staff` DISABLE KEYS */;
INSERT INTO `staff` VALUES (2,'Praveena','Praveena','praveens@gmail.com','8970623154','Jaya Nagar, Bangalore'),(3,'Rani','Rani','rani@gmail.com','8799012901','Anna Nagar, Chennai'),(4,'Jaya','Jaya','jaya@gmail.com','9923489001','Bhoomi Nagar, Trichy');
/*!40000 ALTER TABLE `staff` ENABLE KEYS */;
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
CREATE TABLE SCREEN (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    SERIAL_NO VARCHAR(255) NOT NULL,
    SCREEN_TYPE VARCHAR(255) NOT NULL,
    SCREEN_IDENTIFICATION_ID VARCHAR(255) NOT NULL,
    STORE_SCREEN_ID VARCHAR(255),
    SCREEN_NO VARCHAR(255),
    TOTAL_SCREENS INT,
    SCREEN_LOCATION VARCHAR(255),
    OWNER VARCHAR(255),
    STORE_NAME VARCHAR(255),
    RETAIL_GROUP VARCHAR(255),  
    ADDRESS VARCHAR(255),
    POST_CODE VARCHAR(50),
    COUNTY VARCHAR(255),
    COUNTRY VARCHAR(255),
    SCREEN_IMAGE VARCHAR(255),  
    CSV_FILE VARCHAR(255),      
    IMAGE_FILE VARCHAR(255),    
    IS_DELETED BOOLEAN DEFAULT FALSE,  
    CREATED_BY INT,             
    UPDATED_BY INT,             
    CREATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UPDATED_AT TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
