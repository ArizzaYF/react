import { useEffect, useState } from "react";
import PokemonGame from "./PokemonGame";

function App() {
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    fetch("/api/mensaje")
      .then((res) => res.json())
      .then((data) => setMensaje(data.texto));
  }, []);

  return (
    <div style={{ backgroundColor: "#0d0d1a", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ color: "#fff", textAlign: "center" }}>Frontend conectado</h1>
      <p style={{ color: "#aaa", textAlign: "center" }}>{mensaje}</p>
      <hr style={{ borderColor: "#333" }} />
      <PokemonGame />
    </div>
  );
}

export default App;