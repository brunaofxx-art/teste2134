// API de Clima para StreamElements - Brasil
// Open-Meteo: gratuita, sem chave de API

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  const lugar = req.query.local || req.query.city || req.query.location;

  if (!lugar) {
    return res.status(400).send("Informe o local! Ex: ?local=Goiania,GO");
  }

  try {
    const localBusca = lugar.includes("Brasil") || lugar.includes("Brazil")
      ? lugar
      : `${lugar}, Brasil`;

    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(localBusca)}&count=5&language=pt&format=json`;
    const geoRes = await fetch(geoUrl);
    const geoData = await geoRes.json();

    let resultado = null;

    if (geoData.results && geoData.results.length > 0) {
      resultado = geoData.results.find(r => r.country_code === "BR") || geoData.results[0];
    }

    // Se não achou, tenta só com a cidade (última parte após vírgula)
    if (!resultado) {
      const partes = lugar.split(",");
      if (partes.length >= 2) {
        const cidade = partes[partes.length - 1].trim() + ", Brasil";
        const geoRes2 = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=3&language=pt&format=json`
        );
        const geoData2 = await geoRes2.json();
        if (geoData2.results && geoData2.results.length > 0) {
          resultado = geoData2.results.find(r => r.country_code === "BR") || geoData2.results[0];
        }
      }
    }

    if (!resultado) {
      return res.status(404).send(`Local "${lugar}" nao encontrado. Tente: Goiania,GO ou Setor+Sul,Goiania`);
    }

    const texto = await buscarClima(resultado, lugar);
    return res.status(200).send(texto);

  } catch (err) {
    console.error(err);
    return res.status(500).send("Erro ao buscar clima. Tente novamente.");
  }
};

async function buscarClima(geo, nomeOriginal) {
  const { latitude, longitude, name, admin1 } = geo;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,weathercode,windspeed_10m,winddirection_10m,relativehumidity_2m,visibility,surface_pressure&wind_speed_unit=kmh&timezone=America%2FSao_Paulo`;

  const weatherRes = await fetch(url);
  const weatherData = await weatherRes.json();
  const c = weatherData.current;

  const tempC = c.temperature_2m.toFixed(1);
  const tempF = ((c.temperature_2m * 9) / 5 + 32).toFixed(1);
  const senseC = c.apparent_temperature.toFixed(1);
  const senseF = ((c.apparent_temperature * 9) / 5 + 32).toFixed(1);
  const emoji = codigoEmoji(c.weathercode);
  const desc = codigoDescricao(c.weathercode);
  const vento = c.windspeed_10m.toFixed(1);
  const ventoMph = (c.windspeed_10m / 1.609).toFixed(1);
  const direcao = grausDirecao(c.winddirection_10m);
  const umidade = c.relativehumidity_2m;
  const vis = c.visibility ? (c.visibility / 1000).toFixed(0) : "N/A";
  const visMi = c.visibility ? (c.visibility / 1609).toFixed(0) : "N/A";
  const pressao = c.surface_pressure ? c.surface_pressure.toFixed(0) : "N/A";

  // Nome de exibição: mostra bairro + cidade quando possível
  const partes = nomeOriginal.split(",");
  let nomeExib;
  if (partes.length >= 2 && partes[0].trim().toLowerCase() !== name.toLowerCase()) {
    nomeExib = `${partes[0].trim()}, ${name}${admin1 ? " - " + admin1 : ""}`;
  } else {
    nomeExib = `${name}${admin1 ? ", " + admin1 : ""}`;
  }

  return `${nomeExib}: ${emoji} ${tempC} C (${tempF} F). Sensacao: ${senseC} C (${senseF} F). ${desc}. Vento ${direcao} a ${vento} km/h (${ventoMph} mph). Umidade: ${umidade}%. Visibilidade: ${vis} km. Pressao: ${pressao} hPa.`;
}

function grausDirecao(g) {
  const d = ["Norte","NE","Leste","SE","Sul","SO","Oeste","NO"];
  return d[Math.round(g / 45) % 8];
}

function codigoEmoji(code) {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code <= 49) return "🌫️";
  if (code <= 59) return "🌦️";
  if (code <= 69) return "🌧️";
  if (code <= 79) return "🌨️";
  if (code <= 84) return "🌧️";
  if (code <= 94) return "⛈️";
  return "🌩️";
}

function codigoDescricao(code) {
  const m = {0:"Ceu limpo",1:"Principalmente limpo",2:"Parcialmente nublado",3:"Nublado",45:"Neblina",48:"Geada com neblina",51:"Garoa fraca",53:"Garoa moderada",55:"Garoa intensa",61:"Chuva fraca",63:"Chuva moderada",65:"Chuva forte",71:"Neve fraca",73:"Neve moderada",75:"Neve intensa",77:"Granizo",80:"Pancadas fracas",81:"Pancadas moderadas",82:"Pancadas fortes",95:"Tempestade",96:"Tempestade com granizo",99:"Tempestade forte"};
  if (m[code]) return m[code];
  if (code >= 40 && code <= 49) return "Neblina";
  if (code >= 50 && code <= 59) return "Garoa";
  if (code >= 60 && code <= 69) return "Chuva";
  if (code >= 80 && code <= 84) return "Pancadas de chuva";
  if (code >= 85 && code <= 94) return "Tempestade";
  return "Tempo variado";
}
