-- MySQL dump 10.13  Distrib 8.0.31, for Win64 (x86_64)
--
-- Host: localhost    Database: ja_final_exam
-- ------------------------------------------------------
-- Server version	8.0.31

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `book`
--

DROP TABLE IF EXISTS `book`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `book` (
  `book_id` int NOT NULL AUTO_INCREMENT,
  `author` varchar(100) NOT NULL,
  `available_copies` int NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `isbn` varchar(20) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `total_copies` int NOT NULL,
  PRIMARY KEY (`book_id`),
  UNIQUE KEY `UKehpdfjpu1jm3hijhj4mm0hx9h` (`isbn`)
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `book`
--

LOCK TABLES `book` WRITE;
/*!40000 ALTER TABLE `book` DISABLE KEYS */;
INSERT INTO `book` VALUES (1,'Robert C. Martin',0,'978-0-13-235088-4.jpg','978-0-13-235088-4','Clean Code: A Handbook of Agile Software Craftsmanship',10),(2,'Robert C. Martin',4,'978-0-13-708107-3.jpg','978-0-13-708107-3','The Clean Coder: A Code of Conduct for Professional Programmers',5),(3,'Robert C. Martin',8,'978-0-13-449416-6.jpg','978-0-13-449416-6','Clean Architecture: A Craftsman Guide to Software Structure and Design',10),(4,'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',3,'978-0-201-63361-0.jpg','978-0-201-63361-0','Design Patterns: Elements of Reusable Object-Oriented Software',5),(5,'Martin Fowler',5,'978-0-13-475759-9.jpg','978-0-13-475759-9','Refactoring: Improving the Design of Existing Code',8),(6,'Andrew Hunt, David Thomas',7,'978-0-13-595705-9.jpg','978-0-13-595705-9','The Pragmatic Programmer: Your Journey To Mastery',10),(7,'Joshua Bloch',4,'978-0-13-468599-1.jpg','978-0-13-468599-1','Effective Java',6),(8,'Craig Walls',9,'978-1-61729-494-5.jpg','978-1-61729-494-5','Spring in Action',12),(9,'Jon Skeet',5,'978-1-61729-453-2.jpg','978-1-61729-453-2','C# in Depth',7),(10,'Luciano Ramalho',6,'978-1-491-94600-8.jpg','978-1-491-94600-8','Fluent Python',8),(11,'Gayle Laakmann McDowell',10,'978-0-9847828-5-7.jpg','978-0-9847828-5-7','Cracking the Coding Interview',15),(12,'Thomas H. Cormen',4,'978-0-262-03384-8.jpg','978-0-262-03384-8','Introduction to Algorithms',6),(13,'Aditya Bhargava',8,'978-1-61729-223-1.jpg','978-1-61729-223-1','Grokking Algorithms',10),(14,'Alex Xu',12,'978-1-7360491-1-2.jpg','978-1-7360491-1-2','System Design Interview – An Insider Guide',15),(15,'Alex Xu, Sahn Lam',9,'978-1-7360491-2-9.jpg','978-1-7360491-2-9','System Design Interview – An Insider Guide: Volume 2',10),(16,'Martin Kleppmann',7,'978-1-4493-7332-0.jpg','978-1-4493-7332-0','Designing Data-Intensive Applications',10),(17,'Eric Evans',3,'978-0-321-12521-7.jpg','978-0-321-12521-7','Domain-Driven Design: Tackling Complexity in the Heart of Software',5),(18,'Vaughn Vernon',5,'978-0-321-83457-7.jpg','978-0-321-83457-7','Implementing Domain-Driven Design',7),(19,'Gene Kim, Kevin Behr, George Spafford',8,'978-1-942788-29-4.jpg','978-1-942788-29-4','The Phoenix Project',10),(20,'Gene Kim, Jez Humble, Patrick Debois, John Willis',6,'978-1-942788-00-3.jpg','978-1-942788-00-3','The DevOps Handbook',8),(21,'Jez Humble, David Farley',4,'978-0-321-60191-9.jpg','978-0-321-60191-9','Continuous Delivery',5),(22,'Brendan Burns',5,'978-1-491-97644-9.jpg','978-1-491-97644-9','Designing Distributed Systems',7),(23,'Kelsey Hightower, Brendan Burns, Joe Beda',7,'978-1-492-04647-9.jpg','978-1-492-04647-9','Kubernetes Up and Running',9),(24,'Marijn Haverbeke',10,'978-1-59327-950-9.jpg','978-1-59327-950-9','Eloquent JavaScript',12),(25,'Kyle Simpson',8,'978-1-491-90424-4.jpg','978-1-491-90424-4','You Dont Know JS Yet: Get Started',10),(26,'Boris Cherny',6,'978-1-492-03765-1.jpg','978-1-492-03765-1','Programming TypeScript',8),(27,'Robin Wieruch',5,'978-1-7352361-0-0.jpg','978-1-7352361-0-0','The Road to React',7),(28,'Adam Freeman',7,'978-1-4842-5998-6.jpg','978-1-4842-5998-6','Pro ASP.NET Core 6',9),(29,'Baron Schwartz, Peter Zaitsev, Vadim Tkachenko',4,'978-1-492-08051-0.jpg','978-1-492-08051-0','High Performance MySQL',6),(30,'Alan Beaulieu',8,'978-1-492-05761-1.jpg','978-1-492-05761-1','Learning SQL',10),(31,'Kristof Kovacs',5,'978-1-4842-1330-8.jpg','978-1-4842-1330-8','MongoDB: The Definitive Guide',7),(32,'Mark Richards, Neal Ford',6,'978-1-492-04345-4.jpg','978-1-492-04345-4','Fundamentals of Software Architecture',8),(33,'Sam Newman',5,'978-1-492-04342-3.jpg','978-1-492-04342-3','Building Microservices',8),(34,'Sam Newman',4,'978-1-492-06317-9.jpg','978-1-492-06317-9','Monolith to Microservices',5),(35,'Stuart Russell, Peter Norvig',3,'978-0-13-461099-3.jpg','978-0-13-461099-3','Artificial Intelligence: A Modern Approach',5),(36,'Aurélien Géron',7,'978-1-492-03264-9.jpg','978-1-492-03264-9','Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow',10),(37,'Ian Goodfellow, Yoshua Bengio, Aaron Courville',4,'978-0-262-03561-3.jpg','978-0-262-03561-3','Deep Learning',6),(38,'François Chollet',6,'978-1-61729-443-3.jpg','978-1-61729-443-3','Deep Learning with Python',8),(39,'Michael T. Goodrich, Roberto Tamassia',5,'978-1-118-77133-4.jpg','978-1-118-77133-4','Data Structures and Algorithms in Java',7),(40,'Steve McConnell',8,'978-0-7356-1967-8.jpg','978-0-7356-1967-8','Code Complete: A Practical Handbook of Software Construction',10),(41,'Frederick P. Brooks Jr.',5,'978-0-201-83595-3.jpg','978-0-201-83595-3','The Mythical Man-Month',7),(42,'Michael C. Feathers',4,'978-0-13-117705-5.jpg','978-0-13-117705-5','Working Effectively with Legacy Code',6),(43,'Jon Duckett',9,'978-1-118-53164-8.jpg','978-1-118-53164-8','JavaScript and JQuery: Interactive Front-End Web Development',12),(44,'Jon Duckett',10,'978-1-118-00818-8.jpg','978-1-118-00818-8','HTML and CSS: Design and Build Websites',15),(45,'Daniel P. Bovet, Marco Cesati',3,'978-0-596-00565-8.jpg','978-0-596-00565-8','Understanding the Linux Kernel',5),(46,'W. Richard Stevens',4,'978-0-321-63497-9.jpg','978-0-321-63497-9','Advanced Programming in the UNIX Environment',5),(47,'Ross J. Anderson',5,'978-1-119-64278-7.jpg','978-1-119-64278-7','Security Engineering: A Guide to Building Dependable Distributed Systems',6),(48,'William Stallings',6,'978-0-13-444428-4.jpg','978-0-13-444428-4','Cryptography and Network Security',8),(49,'Nicole Forsgren, Jez Humble, Gene Kim',8,'978-1-942788-33-1.jpg','978-1-942788-33-1','Accelerate: The Science of Lean Software and DevOps',10),(50,'Tom DeMarco, Timothy Lister',5,'978-0-321-93411-6.jpg','978-0-321-93411-6','Peopleware: Productive Projects and Teams',7);
/*!40000 ALTER TABLE `book` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-09-13 10:13:01
