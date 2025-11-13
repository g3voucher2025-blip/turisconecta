export default function Mapa() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Mapa Turístico
        </h1>
        <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center border-2 border-gray-300">
          <p className="text-gray-600 text-lg">
            🗺️ Mapa interativo será implementado aqui
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Destino 1</h3>
            <p className="text-gray-600">Descrição do destino turístico</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Destino 2</h3>
            <p className="text-gray-600">Descrição do destino turístico</p>
          </div>
        </div>
      </div>
    </div>
  );
}
