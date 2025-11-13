// src/utils/converterCEP.js

// Função simples que usa a API pública do ViaCEP + Nominatim (OpenStreetMap)
export async function converterCEP(cep) {
  try {
    // 1. Normaliza o CEP (tira traços e espaços)
    const cepLimpo = cep.replace(/\D/g, "");

    // 2. Busca o endereço via ViaCEP
    const viaCepResponse = await fetch(
      `https://viacep.com.br/ws/${cepLimpo}/json/`
    );
    const dados = await viaCepResponse.json();

    if (dados.erro) throw new Error("CEP inválido");

    // 3. Monta o endereço completo para geocodificar
    const endereco = `${dados.logradouro}, ${dados.localidade}, ${dados.uf}, Brasil`;

    // 4. Usa o Nominatim (OpenStreetMap) pra buscar lat/lng
    const geoResponse = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        endereco
      )}`
    );
    const geoData = await geoResponse.json();

    if (!geoData.length) throw new Error("Não foi possível converter o CEP.");

    const { lat, lon } = geoData[0];
    return { lat: parseFloat(lat), lng: parseFloat(lon) };
  } catch (error) {
    console.error("Erro na conversão de CEP:", error);
    return null;
  }
}
