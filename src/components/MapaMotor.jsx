// src/components/MapaMotor.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapaMotor({ pontos }) {
  // Centro e limites de São Paulo
  const centro = [-23.55, -46.63];
  const limites = [
    [-24.1, -47.2], // sudoeste
    [-23.3, -46.3], // nordeste
  ];

  return (
    <MapContainer
      center={centro}
      zoom={12}
      scrollWheelZoom={true}
      style={{ height: "80vh", width: "100%" }}
      maxBounds={limites}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {pontos.map((p, i) => (
        <Marker key={i} position={[p.lat, p.lng]}>
          <Popup>
            <strong>{p.nome}</strong>
            <br />
            {p.tipo}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
