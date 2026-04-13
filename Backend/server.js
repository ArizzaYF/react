import express from "express";
import cors from "cors";

// Crea una instancia de la aplicación Express
const app = express();
// Define el puerto del servidor
const PORT = 3000;

// Habilita CORS para permitir peticiones desde otros dominios
app.use(cors());
// Middleware para parsear el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Ruta de prueba (GET)
app.get("/api/mensaje", (req, res) => {
  res.json({ texto: "Hola desde el backend " });
});

// ===================================
// JUEGO: ADIVINA EL NÚMERO
// Número secreto inicial
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Reiniciar el juego
app.get("/api/start", (req, res) => {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  res.json({
    mensaje: "Nuevo juego iniciado. Adivina un número entre 1 y 100.",
    numeroSecreto // ⚠️ solo para depuración
  });
});

// Endpoint para adivinar
app.post("/api/guess", (req, res) => {
  const intento = req.body.numero;

  if (!intento && intento !== 0) {
    return res.status(400).json({ mensaje: "Debes enviar un número." });
  }

  if (intento < numeroSecreto) {
    res.json({ mensaje: "El número secreto es mayor 🔼" });
  } else if (intento > numeroSecreto) {
    res.json({ mensaje: "El número secreto es menor 🔽" });
  } else {
    res.json({ mensaje: "🎉 ¡Correcto! Adivinaste el número." });
  }
});

// ===========================
// JUEGO: ADIVINA EL POKÉMON
// ===========================

// Endpoint para obtener un Pokémon aleatorio con pistas
app.get("/api/pokemon/random", async (req, res) => {
  try {
    const id = Math.floor(Math.random() * 151) + 1;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    const speciesResponse = await fetch(data.species.url);
    const speciesData = await speciesResponse.json();

    const pistas = {
      id: data.id,
      tipos: data.types.map(t => t.type.name),
      altura: data.height,
      peso: data.weight,
      color: speciesData.color.name,
      ataques: data.moves.slice(0, 4).map(m => m.move.name),
      _nombre: data.name
    };

    res.json(pistas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener el Pokémon" });
  }
});

// Endpoint para verificar el intento del jugador
app.post("/api/pokemon/guess", (req, res) => {
  const { intento, nombreReal } = req.body;

  if (!intento || !nombreReal) {
    return res.status(400).json({ mensaje: "Faltan datos." });
  }

  const correcto = intento.toLowerCase().trim() === nombreReal.toLowerCase().trim();

  if (correcto) {
    res.json({ resultado: "correcto", mensaje: `¡Correcto! Es ${nombreReal} 🎉` });
  } else {
    res.json({ resultado: "incorrecto", mensaje: `Incorrecto, el Pokémon era ${nombreReal} 😢` });
  }
});

// Inicia el servidor y escucha en el puerto definido
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});