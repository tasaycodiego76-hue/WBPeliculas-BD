// Archivo de rutas para controlar la lógica de la tabla: peliculas
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ==========================================
// LISTADO GENERAL (Incluye Eliminar en la vista)
// ==========================================
router.get("/", async (req, res) => {
  try {
    const query = "SELECT * FROM peliculas";

    // El método query devuelve una MATRIZ [rows, fields]
    const [rows] = await db.query(query);

    // Devolvemos los datos obtenidos como JSON
    res.json({
      success: true,
      data: rows,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error con la Comunicación al servidor",
      error: err.message,
    });
  }
});

// ==========================================
// BUSCADOR (Se encarga de buscar por ID)
// ==========================================
router.get("/:id", async (req, res) => {
  try {
    const query = "SELECT * FROM peliculas WHERE idpelicula = ?";

    const [rows] = await db.query(query, [req.params.id]);

    // Validar si la película existe
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No se encontró la película con ese ID",
      });
    }

    // Devolvemos la película encontrada
    res.json({
      success: true,
      data: rows[0],
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error con la Comunicación al servidor",
      error: err.message,
    });
  }
});

// ==========================================
// REGISTRO (Solo se encarga de insertar)
// ==========================================
router.post("/", async (req, res) => {
  try {
    const query =
      "INSERT INTO peliculas (titulo, duracionmin, genero, Alanzamiento) VALUES (?, ?, ?, ?)";

    // Deserializar los datos recibidos del cuerpo (req.body)
    const { titulo, duracionmin, genero, Alanzamiento } = req.body;

    // Validaciones estrictas del Web Service
    if (!titulo || titulo.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el título de la película" });
    }

    if (!duracionmin) {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere la duración en minutos" });
    }

    if (!genero || genero.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el género de la película" });
    }

    if (!Alanzamiento) {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el año de lanzamiento (Alanzamiento)" });
    }

    const values = [titulo, duracionmin, genero, Alanzamiento];

    // Ejecutar la inserción
    const [result] = await db.query(query, values);

    // Informar el éxito de la operación
    res.status(201).json({
      success: true,
      message: "Película Registrada Correctamente",
      id: result.insertId,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error con la Comunicación al servidor",
      error: err.message,
    });
  }
});

// ==========================================
// EDITAR / ACTUALIZAR
// ==========================================
router.put("/:id", async (req, res) => {
  try {
    const query = `
      UPDATE peliculas SET
        titulo = ?,
        duracionmin = ?,
        genero = ?,
        Alanzamiento = ?
      WHERE idpelicula = ?
    `;

    // ¿Existe el ID de la película que solicitan actualizar?
    const [resultPelicula] = await db.query(
      "SELECT * FROM peliculas WHERE idpelicula = ?",
      [req.params.id]
    );

    if (resultPelicula.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No encontramos la película con el ID: ${req.params.id}`,
      });
    }

    // Deserializar los datos nuevos
    const { titulo, duracionmin, genero, Alanzamiento } = req.body;

    // Validaciones para asegurar la integridad de los datos entrantes
    if (!titulo || titulo.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el título de la película" });
    }

    if (!duracionmin) {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere la duración en minutos" });
    }

    if (!genero || genero.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el género de la película" });
    }

    if (!Alanzamiento) {
      return res
        .status(400)
        .json({ success: false, message: "Se requiere el año de lanzamiento (Alanzamiento)" });
    }

    const values = [titulo, duracionmin, genero, Alanzamiento, req.params.id];

    // Ejecutar la actualización
    await db.query(query, values);

    res.json({
      success: true,
      message: "Película Actualizada Correctamente",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error con la Comunicación al servidor",
      error: err.message,
    });
  }
});

// ==========================================
// ELIMINAR 
// ==========================================
router.delete("/:id", async (req, res) => {
  try {
    const query = "DELETE FROM peliculas WHERE idpelicula = ?";
    
    const [result] = await db.query(query, [req.params.id]);

    // Comprobar si realmente eliminó una fila
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "No existe la película que desea eliminar",
      });
    }

    res.json({
      success: true,
      message: "Película Eliminada Correctamente",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error con la Comunicación al servidor",
      error: err.message,
    });
  }
});

module.exports = router;