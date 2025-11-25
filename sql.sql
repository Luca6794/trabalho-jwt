DROP DATABASE IF EXISTS exemplo_jwt;
CREATE DATABASE exemplo_jwt CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE exemplo_jwt;

drop table credenciais;

CREATE TABLE credenciais (
  usuario VARCHAR(100) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  PRIMARY KEY (`usuario`)
);
