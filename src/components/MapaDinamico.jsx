// src/pages/MapaDinamico.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.jsx";
import MapaMotor from "./MapaMotor";

import { converterCEP } from "../utils/converterCEP";

export default function MapaDinamico() {
  const [pontos, setPontos] = useState([]);

  //   useEffect(() => {
  //     async function testarConversao() {
  //       // testa o CEP da Praça da Sé - São Paulo
  //       const resultado = await converterCEP("01001000");
  //       console.log("Resultado da conversão:", resultado);
  //     }

  //     testarConversao();
  //   }, []);

  useEffect(() => {
    const carregar = async () => {
      try {
        const snapPontos = await getDocs(collection(db, "pontos_turisticos"));
        const snapEventos = await getDocs(collection(db, "eventos"));

        const dados = [
          ...snapPontos.docs.map((d) => ({ ...d.data(), tipo: "Ponto" })),
          ...snapEventos.docs.map((d) => ({ ...d.data(), tipo: "Evento" })),
        ];

        setPontos(dados);
      } catch (e) {
        console.error("Erro ao buscar dados:", e);
      }
    };

    carregar();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold text-center mb-4">Mapa da Cidade</h2>
      <MapaMotor pontos={pontos} />
    </div>
  );
}
