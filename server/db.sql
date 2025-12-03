CREATE DATABASE IF NOT EXISTS crud_react_tutorial;
USE crud_react_tutorial;

CREATE TABLE IF NOT EXISTS usuarios (
  idusuarios INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(45) NOT NULL,
  email VARCHAR(110) NOT NULL,
  telefone VARCHAR(15),
  sexo VARCHAR(15),
  data_nasc DATE,
  senha VARCHAR(45),
  cidade VARCHAR(45),
  estado VARCHAR(45),
  endereco VARCHAR(45)
);
