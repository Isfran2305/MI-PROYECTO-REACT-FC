import { Routes, Route } from "react-router-dom";
import Card from "./components/Card";
import Bienvenida from "./components/Bienvenida";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Card />} />
      <Route path="/bienvenida" element={<Bienvenida />} />
    </Routes>
  );
}

export default App;