-- Active: 1780668856439@@127.0.0.1@3306@mysql

CREATE DATABASE bdmovies;

USE bdmovies;

CREATE TABLE peliculas (
    idpelicula   INT AUTO_INCREMENT PRIMARY KEY,
    titulo       VARCHAR(100)    NOT NULL,
    duracionmin  INT             NOT NULL,
    genero       ENUM('Animado', 'Drama', 'Comedia', 'Accion', 'Terror') NOT NULL,
    Alanzamiento YEAR            NOT NULL
) ENGINE = INNODB;

-- Insertar datos de prueba (Peliculas variadas para cada género)
INSERT INTO peliculas (titulo, duracionmin, genero, Alanzamiento) VALUES
('Toy Story', 81, 'Animado', 1995),
('The Godfather', 175, 'Drama', 1972),
('¿Qué pasó ayer?', 100, 'Comedia', 2009),
('Mad Max: Fury Road', 120, 'Accion', 2015),
('El Conjuro', 112, 'Terror', 2013);

-- Verificar que se hayan guardado correctamente
SELECT * FROM peliculas;