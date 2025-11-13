import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Mapa from "./pages/Mapa";
import Eventos from "./pages/Eventos";
import Login from "./pages/Login";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mapa" element={<Mapa />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}
