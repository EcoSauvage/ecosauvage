(() => {
  const title = document.querySelector('.territory-title');
  const counter = title?.querySelector('.home-counter-trigger');
  const hero = document.querySelector('.territory-hero');
  if (!title || !counter || !hero) return;

  const zones = ['Nord-Ouest', 'Nord-Est', 'Sud-Ouest', 'Sud-Est'];
  const weatherLocations = [
    { latitude: 48.3904, longitude: -4.4861 },
    { latitude: 48.5734, longitude: 7.7521 },
    { latitude: 44.8378, longitude: -0.5792 },
    { latitude: 43.7102, longitude: 7.2620 }
  ];
  const bubbles = document.createElement('div');
  bubbles.className = 'wrap home-bubbles';

  const communityBubble = document.createElement('button');
  communityBubble.type = 'button';
  communityBubble.className = 'home-info-trigger';
  communityBubble.dataset.openChapter = 'meteo-messages';
  communityBubble.setAttribute('aria-label', 'Ouvrir la météo partagée et les messages du territoire');
  communityBubble.innerHTML = '<span class="home-bubble-label" id="communityBubbleHeading">Le ciel sauvage</span><span class="home-bubble-copy home-bubble-carousel"><span id="communityBubbleLine1">Relevé météo en attente</span><span id="communityBubbleLine2"></span></span>';

  const calendarBubble = document.createElement('button');
  calendarBubble.type = 'button';
  calendarBubble.className = 'home-info-trigger';
  calendarBubble.dataset.openChapter = 'calendrier-sauvage';
  calendarBubble.setAttribute('aria-label', 'Ouvrir le calendrier sauvage et les heures vivantes');
  calendarBubble.innerHTML = '<span class="home-bubble-label" id="calendarBubbleSeason">L’Éveil · 1/4ᵉ saison</span><span class="home-bubble-copy" id="calendarBubbleDate">Date du calendrier sauvage</span><span class="home-bubble-copy" id="calendarBubbleTime">Heure vivante</span>';
  calendarBubble.querySelectorAll('#calendarBubbleSeason, #calendarBubbleDate, #calendarBubbleTime').forEach(node => { node.dataset.noWild = ''; });
  bubbles.append(communityBubble, calendarBubble, counter);
  hero.prepend(bubbles);

  const calendar = document.createElement('section');
  calendar.id = 'calendrier-sauvage';
  calendar.className = 'wrap section calendar-detail';
  calendar.innerHTML = '<p class="eyebrow">LE TEMPS SAUVAGE</p><h2>Le calendrier suit la Terre.</h2><div class="calendar-today"><strong id="calendarWildSeason">L’Éveil · 1/4ᵉ saison</strong><strong id="calendarWildDate">Date du calendrier sauvage</strong><time id="calendarFrenchDate">Date française</time><time id="calendarFrenchTime">Heure française</time><span id="calendarWildHour">Heure vivante</span></div><div class="calendar-detail-grid"><article><h3>Les saisons</h3><p>Chaque saison commence au jour 0 d’un équinoxe ou d’un solstice. Ses trois mois se partagent aussi régulièrement que possible les jours jusqu’au passage suivant.</p></article><article><h3>Les heures vivantes</h3><p>Le jour est partagé en 12 heures variables, du lever au coucher du Soleil. La nuit se divise en quatre veilles, selon sa durée réelle.</p></article></div><a class="button" href="assets/calendrier-ecosauvage-ans-1-a-10.pdf" target="_blank" rel="noopener">Ouvrir le calendrier · ans 1 à 10 ↗</a>';
  calendar.querySelectorAll('#calendarWildSeason, #calendarWildDate, #calendarFrenchDate, #calendarFrenchTime, #calendarWildHour').forEach(node => { node.dataset.noWild = ''; });

  const community = document.createElement('section');
  community.id = 'meteo-messages';
  community.className = 'wrap section community-detail';
  community.innerHTML = '<p class="eyebrow">OBSERVATIONS & NOUVELLES</p><h2>Le ciel des horizons.</h2><p class="community-intro">Le temps au moment présent, puis le gel attendu avant la prochaine aube.</p><div class="weather-zones"><article data-zone="Nord-Ouest"><h3>Nord-Ouest</h3><p class="weather-current">Température · temps en attente</p><p class="weather-frost">Gel à venir · en attente</p></article><article data-zone="Nord-Est"><h3>Nord-Est</h3><p class="weather-current">Température · temps en attente</p><p class="weather-frost">Gel à venir · en attente</p></article><article data-zone="Sud-Ouest"><h3>Sud-Ouest</h3><p class="weather-current">Température · temps en attente</p><p class="weather-frost">Gel à venir · en attente</p></article><article data-zone="Sud-Est"><h3>Sud-Est</h3><p class="weather-current">Température · temps en attente</p><p class="weather-frost">Gel à venir · en attente</p></article></div><p id="weatherStatus" class="community-detail-note" aria-live="polite">Relevés en cours de chargement…</p><p class="community-detail-note">Crédit météo : <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> · modèles Météo-France · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p><a class="button" href="mailto:contact@ecosauvage.fr?subject=Observation%20m%C3%A9t%C3%A9o%20%C3%89coSauvage&amp;body=Zone%20(Nord-Ouest%2C%20Nord-Est%2C%20Sud-Ouest%2C%20Sud-Est)%20%3A%0ATemp%C3%A9rature%20ext%C3%A9rieure%20%3A%0ACiel%20(soleil%2C%20nuages%2C%20brouillard%2C%20pluie%2C%20neige%2C%20gel)%20%3A%0AP%C3%A9riode%20(jour%2Fnuit)%20%3A%0AHeure%20du%20relev%C3%A9%20%3A">Proposer une observation météo ↗</a><div class="community-messages"><h3>Messages du territoire</h3><div id="communityMessageList"><p>Aucun message publié pour l’instant.</p></div><a class="text-link" href="mailto:contact@ecosauvage.fr?subject=Message%20ou%20actualit%C3%A9%20%C3%89coSauvage">Proposer un message ou une actu ↗</a></div><p class="community-detail-note">Les tendances météo sont affichées comme des repères par zone. Les propositions de messages arrivent actuellement par courriel.</p>';
  document.querySelector('#passeport')?.before(calendar, community);

  function latestWeather(zone) {
    return (window.ecoWeatherEntries || [])
      .filter(item => item.zone === zone && item.published !== false)
      .sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0))[0];
  }
  const welcomeMessages = [
    { title: 'Bienvenue sur le territoire', message: 'Cet espace relie les personnes de passage et les initiatives qui prennent soin du vivant.' },
    { title: 'Une observation ou une idée ?', message: 'Vous pouvez proposer une météo, une actualité ou une initiative par message.' }
  ];
  function publishedMessages() {
    return [...welcomeMessages, ...(window.ecoPublishedMessages || []).filter(item => item.published !== false)];
  }
  function skyIcon(item) {
    if (item.icon) return item.icon;
    const code = Number(item.weatherCode);
    if (code === 45 || code === 48) return '🌫️';
    if ([56, 57, 66, 67].includes(code)) return '🧊';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️';
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) return code >= 95 ? '⛈️' : '🌧️';
    if ([1, 2, 3].includes(code)) return '☁️';
    if (code === 0) return '☀️';
    const state = String(item.condition || '').toLowerCase();
    if (/neig/.test(state)) return '❄️';
    if (/gel|givre/.test(state)) return '🧊';
    if (/pluie|averse/.test(state)) return '🌧️';
    if (/brouillard|brume/.test(state)) return '🌫️';
    if (/nuage|couvert/.test(state)) return '☁️';
    if (/soleil|clair|ensoleill/.test(state)) return '☀️';
    return '🌡️';
  }
  function frostLine(item) {
    if (!item?.frostWindow) return 'Gel à venir · en attente';
    const window = item.frostWindow;
    if (item.frostRisk === null) return `Gel non estimé ${window}`;
    return item.frostRisk ? `Gel prévu ${window}` : `Pas de gel ${window}`;
  }
  function shorten(text, maximum = 58) {
    const value = String(text || 'Message du territoire').replace(/\s+/g, ' ').trim();
    return value.length > maximum ? `${value.slice(0, maximum - 1)}…` : value;
  }
  function buildCommunityQueue() {
    const queue = zones.map(zone => {
      const item = latestWeather(zone);
      const temperature = Number.isFinite(Number(item?.temperature)) ? `${Math.round(Number(item.temperature))}°C` : 'Température en attente';
      return { kind: 'weather', heading: `Météo · ${zone}`, line1: `${temperature} · ${skyIcon(item || {})} ${item?.condition || 'temps variable'}`, line2: frostLine(item) };
    });
    const messages = publishedMessages();
    if (messages.length) {
      messages.forEach(item => queue.push({ kind: 'message', heading: 'Actus & messages', line1: shorten(item.title || 'Message du territoire', 48), line2: shorten(item.message || item.text || '', 58) }));
    } else {
      queue.push({ kind: 'message', heading: 'Actus & messages', line1: 'Aucun message publié', line2: 'Les nouvelles du territoire apparaîtront ici.' });
    }
    return queue;
  }
  let feedIndex = 0;
  function refreshCommunity() {
    for (const zone of zones) {
      const item = latestWeather(zone);
      const current = document.querySelector(`.weather-zones [data-zone="${zone}"] .weather-current`);
      const frost = document.querySelector(`.weather-zones [data-zone="${zone}"] .weather-frost`);
      if (current) current.textContent = item ? `${Math.round(Number(item.temperature))}°C · ${skyIcon(item)} ${item.condition}` : 'Température · temps en attente';
      if (frost) frost.textContent = frostLine(item);
    }
    const queue = buildCommunityQueue();
    const item = queue[feedIndex % queue.length];
    feedIndex = (feedIndex + 1) % queue.length;
    const heading = document.getElementById('communityBubbleHeading');
    const line = document.querySelector('.home-bubble-carousel');
    const line1 = document.getElementById('communityBubbleLine1');
    const line2 = document.getElementById('communityBubbleLine2');
    line.classList.add('is-changing');
    window.setTimeout(() => {
      heading.textContent = item.heading;
      line1.textContent = item.line1;
      line2.textContent = item.line2;
      line.classList.remove('is-changing');
    }, 160);
    const list = document.getElementById('communityMessageList');
    const messages = publishedMessages();
    list.replaceChildren(...messages.map(item => {
      const article = document.createElement('article');
      const heading = document.createElement('h4');
      const message = document.createElement('p');
      heading.textContent = item.title || 'Message du territoire';
      message.textContent = item.message || item.text || '';
      article.append(heading, message);
      return article;
    }));
  }

  const dateParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const fullDate = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
  const shortDate = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris', day: 'numeric', month: 'short'
  });
  const frenchTime = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  const solarOffset = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Paris', timeZoneName: 'longOffset', hour: '2-digit'
  });

  function isoFrenchDate(now) {
    const parts = Object.fromEntries(dateParts.formatToParts(now).map(part => [part.type, part.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  }
  function weatherDescription(code) {
    const value = Number(code);
    if (value === 0) return { condition: 'ensoleillé', icon: '☀️', severity: 0 };
    if ([1, 2, 3].includes(value)) return { condition: value === 3 ? 'couvert' : 'nuageux', icon: '☁️', severity: 1 };
    if ([45, 48].includes(value)) return { condition: 'brouillard', icon: '🌫️', severity: 2 };
    if ([56, 57, 66, 67].includes(value)) return { condition: 'précipitations verglaçantes', icon: '🧊', severity: 5, frost: true };
    if ([71, 73, 75, 77, 85, 86].includes(value)) return { condition: 'neige', icon: '❄️', severity: 4 };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(value)) return { condition: 'pluvieux', icon: '🌧️', severity: 3 };
    if ([95, 96, 99].includes(value)) return { condition: 'orageux', icon: '⛈️', severity: 5 };
    return { condition: 'ciel variable', icon: '🌡️', severity: 0 };
  }
  function forecastFrostRisk(hourly, start, end) {
    const samples = hourly.time.map((time, index) => {
      const rawTemperature = hourly.temperature_2m[index];
      const rawCode = hourly.weather_code[index];
      return {
        time,
        temperature: rawTemperature === null || rawTemperature === undefined ? NaN : Number(rawTemperature),
        code: rawCode === null || rawCode === undefined ? NaN : Number(rawCode)
      };
    }).filter(item => item.time >= start && item.time < end && Number.isFinite(item.temperature) && Number.isFinite(item.code));
    if (!samples.length) return null;
    const minimum = Math.min(...samples.map(item => item.temperature));
    const freezingWeather = samples.some(item => weatherDescription(item.code).frost);
    return minimum <= 1 || freezingWeather;
  }
  async function loadWeatherForecast() {
    const status = document.getElementById('weatherStatus');
    try {
      const params = new URLSearchParams({
        latitude: weatherLocations.map(location => location.latitude).join(','),
        longitude: weatherLocations.map(location => location.longitude).join(','),
        current: 'temperature_2m,weather_code,is_day',
        hourly: 'temperature_2m,weather_code',
        daily: 'sunrise,sunset',
        forecast_days: '2',
        timezone: 'Europe/Paris',
        temperature_unit: 'celsius'
      });
      const response = await fetch(`https://api.open-meteo.com/v1/meteofrance?${params}`, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Météo indisponible (${response.status})`);
      const result = await response.json();
      const locations = Array.isArray(result) ? result : [result];
      const today = isoFrenchDate(new Date());
      const entries = [];
      zones.forEach((zone, index) => {
        const location = locations[index];
        if (!location?.current || !location?.hourly?.time || !location?.daily?.time) return;
        const dayIndex = location.daily.time.indexOf(today);
        if (dayIndex < 0) return;
        const sunrise = location.daily.sunrise?.[dayIndex];
        const sunset = location.daily.sunset?.[dayIndex];
        const nextSunrise = location.daily.sunrise?.[dayIndex + 1];
        if (!sunrise || !sunset || !nextSunrise) return;
        const currentTime = location.current.time;
        const isDay = Number(location.current.is_day) === 1;
        const beforeTodaySunrise = currentTime < sunrise;
        const frostStart = isDay ? sunset : currentTime;
        const frostEnd = isDay || !beforeTodaySunrise ? nextSunrise : sunrise;
        const frostWindow = isDay ? 'cette nuit' : 'avant le lever';
        const frostRisk = forecastFrostRisk(location.hourly, frostStart, frostEnd);
        const current = weatherDescription(location.current.weather_code);
        entries.push({
          zone,
          temperature: Number(location.current.temperature_2m),
          weatherCode: Number(location.current.weather_code),
          condition: current.condition,
          icon: current.icon,
          frostRisk: frostRisk === null ? null : Boolean(frostRisk || current.frost),
          frostWindow,
          updatedAt: new Date().toISOString(),
          published: true
        });
      });
      window.ecoWeatherEntries = entries;
      if (status) {
        const availableZones = new Set(entries.map(item => item.zone)).size;
        status.textContent = availableZones === zones.length
          ? 'Temps actuel relevé; gel estimé pour la prochaine nuit ou jusqu’au lever.'
          : `Prévisions partielles · ${availableZones}/4 zones disponibles.`;
      }
      refreshCommunity();
    } catch {
      if (status && !(window.ecoWeatherEntries || []).length) status.textContent = 'Prévisions météo momentanément indisponibles.';
    }
  }
  function wildCalendarDate(iso) {
    const starts = window.ecoCalendarSeasons || [];
    let season = null;
    for (const candidate of starts) {
      if (candidate.date > iso) break;
      season = candidate;
    }
    const springStarts = starts.filter(item => item.kind === 0 && item.date <= iso);
    if (!season || springStarts.length === 0) return { full: 'Le calendrier sauvage reste à compléter pour cette date.', short: 'Date à compléter' };
    const [sy, sm, sd] = season.date.split('-').map(Number);
    const [dy, dm, dd] = iso.split('-').map(Number);
    const offset = Math.round((Date.UTC(dy, dm - 1, dd) - Date.UTC(sy, sm - 1, sd)) / 86400000);
    const nextSeason = starts.find(candidate => candidate.date > season.date);
    const seasonLength = nextSeason
      ? Math.round((Date.parse(`${nextSeason.date}T00:00:00Z`) - Date.parse(`${season.date}T00:00:00Z`)) / 86400000)
      : 90;
    const monthLengths = Array.from({ length: 3 }, (_, index) => Math.floor(seasonLength / 3) + (index < seasonLength % 3 ? 1 : 0));
    const firstMonth = season.kind * 3 + 1;
    let monthIndex = 0;
    let monthStartOffset = 0;
    while (monthIndex < 2 && offset >= monthStartOffset + monthLengths[monthIndex]) {
      monthStartOffset += monthLengths[monthIndex];
      monthIndex += 1;
    }
    const localDay = offset - monthStartOffset;
    const month = firstMonth + monthIndex;
    const day = offset === 0 ? 0 : localDay + (monthIndex === 0 ? 0 : 1);
    const year = springStarts.length - 1;
    const monthOrdinal = month === 1 ? '1er' : `${month}e`;
    const dayOrdinal = day === 1 ? '1er' : `${day}e`;
    const datePhrase = day === 0
      ? `Jour 0 du ${monthOrdinal} mois de l’an ${year}`
      : `${dayOrdinal} jour du ${monthOrdinal} mois de l’an ${year}`;
    return { full: datePhrase, day, month, year, monthDayCount: monthLengths[monthIndex] - (monthIndex === 0 ? 1 : 0), seasonNumber: season.kind + 1 };
  }
  function offsetMinutes(iso) {
    const atNoon = new Date(`${iso}T12:00:00Z`);
    const zone = solarOffset.formatToParts(atNoon).find(part => part.type === 'timeZoneName')?.value || 'GMT+00:00';
    const match = zone.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
    if (!match) return 0;
    return (match[1] === '-' ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3] || 0));
  }
  function dayOfYear(y, m, d) {
    return Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 86400000);
  }
  function fallbackSunTimes(iso) {
    const [year, month, day] = iso.split('-').map(Number);
    const n = dayOfYear(year, month, day);
    const yearLength = new Date(Date.UTC(year, 1, 29)).getUTCMonth() === 1 ? 366 : 365;
    const gamma = 2 * Math.PI / yearLength * (n - 1);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
    const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
    const lat = 45.3058 * Math.PI / 180;
    const zenith = 90.833 * Math.PI / 180;
    const cosHour = Math.cos(zenith) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl);
    if (cosHour < -1 || cosHour > 1) return null;
    const hourAngle = Math.acos(cosHour) * 180 / Math.PI;
    const noonUtc = 720 - 4 * 4.1098 - eq;
    const offset = offsetMinutes(iso);
    return { rise: Math.round(noonUtc - 4 * hourAngle + offset), set: Math.round(noonUtc + 4 * hourAngle + offset) };
  }
  function clockMinutes(text) {
    const [h, m] = text.split(':').map(Number);
    return h * 60 + m;
  }
  function sunTimes(iso) {
    const saved = window.ecoCalendarSun?.[iso];
    if (saved) return { rise: clockMinutes(saved.rise), set: clockMinutes(saved.set) };
    return fallbackSunTimes(iso);
  }
  function shiftDate(iso, days) {
    const [y, m, d] = iso.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + days));
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
  }
  function displayClock(minutes) {
    const relativeDay = Math.floor(minutes / 1440);
    const minuteOfDay = ((minutes % 1440) + 1440) % 1440;
    const value = `${String(Math.floor(minuteOfDay / 60)).padStart(2, '0')}:${String(minuteOfDay % 60).padStart(2, '0')}`;
    return value + (relativeDay > 0 ? ' le lendemain' : relativeDay < 0 ? ' la veille' : '');
  }
  function ordinalShort(number) {
    return number === 1 ? '1re' : `${number}e`;
  }
  function livingHour(iso, nowMinute) {
    const today = sunTimes(iso);
    if (!today) return { short: 'heure à préciser', sentence: 'Repère solaire indisponible.' };
    if (nowMinute >= today.rise && nowMinute < today.set) {
      const length = (today.set - today.rise) / 12;
      const index = Math.min(11, Math.floor((nowMinute - today.rise) / length));
      const start = Math.round(today.rise + index * length);
      const end = Math.round(start + length);
      return {
        number: index + 1,
        total: 12,
        label: 'heure du jour',
        sentence: `${index + 1}/12ᵉ heure du jour.`
      };
    }
    let start, end, current;
    if (nowMinute >= today.set) {
      const tomorrow = sunTimes(shiftDate(iso, 1));
      if (!tomorrow) return { short: 'veille à préciser', sentence: 'Repère de veille indisponible.' };
      start = today.set; end = 1440 + tomorrow.rise; current = nowMinute;
    } else {
      const yesterday = sunTimes(shiftDate(iso, -1));
      if (!yesterday) return { short: 'veille à préciser', sentence: 'Repère de veille indisponible.' };
      start = yesterday.set - 1440; end = today.rise; current = nowMinute;
    }
    const length = (end - start) / 4;
    const index = Math.max(0, Math.min(3, Math.floor((current - start) / length)));
    const watchStart = Math.round(start + index * length);
    const watchEnd = Math.round(watchStart + length);
    return {
      number: index + 1,
      total: 4,
      label: 'veille de la nuit',
      sentence: `${index + 1}/4ᵉ veille de la nuit.`
    };
  }
  function updateFrenchCalendar() {
    const now = new Date();
    const iso = isoFrenchDate(now);
    const dateText = fullDate.format(now);
    const parts = Object.fromEntries(frenchTime.formatToParts(now).map(part => [part.type, part.value]));
    const nowMinute = Number(parts.hour) * 60 + Number(parts.minute);
    const date = wildCalendarDate(iso);
    const hour = livingHour(iso, nowMinute);
    const isWild = window.ecoLanguage?.isWild ?? true;
    const translate = window.ecoLanguage?.translate || (value => value);
    const wildDate = date.day === 0
      ? `0 · ${translate('jour')} · ${translate('mois')} ${date.month} / 12 · ${translate('an')} ${date.year}`
      : `${date.day}/${date.monthDayCount} · ${translate('jour')} · ${date.month}/12 · ${translate('mois')} · ${date.year}`;
    const wildHour = `${hour.number}/${hour.total} · ${translate(hour.label)}`;
    const frenchClock = `${parts.hour} h ${parts.minute}`;
    const seasonNames = ['L’Éveil', 'La Pleine lumière', 'La Mue', 'La Veille'];
    const seasonName = seasonNames[date.seasonNumber - 1];
    const seasonText = isWild
      ? `${translate(seasonName)} · ${date.seasonNumber}/4`
      : `${seasonName} · ${date.seasonNumber}/4<sup>e</sup> saison`;
    const shownDate = isWild ? `${wildDate} (${dateText})` : dateText;
    const shownHour = isWild ? `${wildHour} (${frenchClock})` : frenchClock;
    document.getElementById('calendarWildSeason').innerHTML = seasonText;
    document.getElementById('calendarBubbleSeason').innerHTML = seasonText;
    document.getElementById('calendarWildDate').innerHTML = shownDate;
    document.getElementById('calendarFrenchDate').textContent = dateText;
    document.getElementById('calendarFrenchDate').hidden = true;
    document.getElementById('calendarFrenchTime').textContent = frenchClock;
    document.getElementById('calendarFrenchTime').hidden = true;
    document.getElementById('calendarWildHour').innerHTML = shownHour;
    document.getElementById('calendarBubbleDate').innerHTML = shownDate;
    document.getElementById('calendarBubbleTime').innerHTML = shownHour;
  }
  updateFrenchCalendar();
  refreshCommunity();
  loadWeatherForecast();
  window.addEventListener('eco-language-change', updateFrenchCalendar);
  window.setInterval(updateFrenchCalendar, 15000);
  window.setInterval(refreshCommunity, 5000);
  window.setInterval(loadWeatherForecast, 30 * 60 * 1000);
})();
