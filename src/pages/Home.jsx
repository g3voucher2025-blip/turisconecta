export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Bem-vindo ao TurisConecta
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          Sua plataforma completa para explorar turismo, eventos e conectar com
          viajantes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              📍 Mapa
            </h3>
            <p className="text-gray-600">
              Explore destinos turísticos interativos
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              🎉 Eventos
            </h3>
            <p className="text-gray-600">
              Descubra eventos incríveis na sua região
            </p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              👤 Conecte-se
            </h3>
            <p className="text-gray-600">
              Faça login e compartilhe suas experiências
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
