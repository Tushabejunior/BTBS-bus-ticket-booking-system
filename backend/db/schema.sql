-- BTBS MySQL Database Schema
-- Run this file once to initialize the database

CREATE DATABASE IF NOT EXISTS btbs;
USE btbs;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  username    VARCHAR(100) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Passengers table
CREATE TABLE IF NOT EXISTS passengers (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  passengerId  VARCHAR(100) NOT NULL UNIQUE,
  firstName    VARCHAR(100) NOT NULL,
  lastName     VARCHAR(100) NOT NULL,
  idNumber     VARCHAR(100) NOT NULL,
  telephone    VARCHAR(50)  NOT NULL,
  gender       VARCHAR(20)  NOT NULL,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Routes table
CREATE TABLE IF NOT EXISTS routes (
  id                INT AUTO_INCREMENT PRIMARY KEY,
  routeId           VARCHAR(100) NOT NULL UNIQUE,
  origin            VARCHAR(150) NOT NULL,
  destination       VARCHAR(150) NOT NULL,
  distance          VARCHAR(50)  NOT NULL,
  estimatedDuration VARCHAR(50)  NOT NULL,
  created_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tickets table (FK references passengers and routes)
CREATE TABLE IF NOT EXISTS tickets (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  ticketId      VARCHAR(100) NOT NULL UNIQUE,
  seatNumber    VARCHAR(20)  NOT NULL,
  travelDate    DATE         NOT NULL,
  ticketPrice   DECIMAL(10, 2) NOT NULL,
  paymentStatus VARCHAR(50)  NOT NULL,
  passengerId   INT          NOT NULL,
  routeId       INT          NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (passengerId) REFERENCES passengers(id) ON DELETE CASCADE,
  FOREIGN KEY (routeId)     REFERENCES routes(id)     ON DELETE CASCADE
);
