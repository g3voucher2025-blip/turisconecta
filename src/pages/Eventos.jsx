export default function Eventos() {
  const eventos = [
    {
      id: 1,
      titulo: "Festival de Verão",
      data: "15 de Dezembro",
      local: "Praia Central",
    },
    {
      id: 2,
      titulo: "Show de Música",
      data: "20 de Dezembro",
      local: "Parque Municipal",
    },
    {
      id: 3,
      titulo: "Feira Gastronômica",
      data: "25 de Dezembro",
      local: "Centro da Cidade",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-8">Eventos</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventos.map((evento) => (
            <div
              key={evento.id}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-blue-600 mb-2">
                {evento.titulo}
              </h2>
              <p className="text-gray-700 mb-3">
                <span className="font-semibold">📅 Data:</span> {evento.data}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">📍 Local:</span> {evento.local}
              </p>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium">
                Saiba Mais
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
