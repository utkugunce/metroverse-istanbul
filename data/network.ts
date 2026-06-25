export type LineStatus = 'active' | 'construction' | 'tender' | 'future';
export type LineType = 'metro' | 'marmaray' | 'tram' | 'funicular' | 'hizray' | 'metrobus';

export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
  lines: string[];
  isHub?: boolean;
  district?: string;
}

export interface Line {
  id: string;
  name: string;
  shortName: string;
  type: LineType;
  status: LineStatus;
  color: string;
  textColor?: string;
  yearOpen: number;
  stations: string[]; // ordered station IDs
}

export interface Connection {
  from: string;
  to: string;
  line: string;
  minutes: number;
  walkMinutes?: number; // transfer walk time if applicable
}

// ── STATIONS ──────────────────────────────────────────────────────────────────
export const STATIONS: Station[] = [
  // HIZRAY & West
  { id: 'hadimkoy',    name: 'Hadımköy',             lat: 41.0842, lng: 28.5234, lines: ['M3','HZ'], isHub: true,  district: 'Arnavutköy' },
  { id: 'tuyap',       name: 'TÜYAP',                lat: 41.0683, lng: 28.5712, lines: ['M3','HZ'],               district: 'Büyükçekmece' },
  { id: 'olimpiyat',   name: 'Olimpiyat / Başakşehir',lat:41.0735, lng: 28.6389, lines: ['M3'],                    district: 'Başakşehir' },
  { id: 'ikitelli',    name: 'İkitelli / MASKO',     lat: 41.0678, lng: 28.7812, lines: ['M3','M9'], isHub: true,  district: 'Küçükçekmece' },
  { id: 'mahmutbey',   name: 'Mahmutbey',            lat: 41.0542, lng: 28.7934, lines: ['M3','M7'], isHub: true,  district: 'Bağcılar' },
  { id: 'bagcilar',    name: 'Bağcılar',             lat: 41.0345, lng: 28.8456, lines: ['M1','M3','T1'],          district: 'Bağcılar' },

  // Airport & NW
  { id: 'gayrettepe',  name: 'Gayrettepe',           lat: 41.0705, lng: 28.9989, lines: ['M2','M11'], isHub: true, district: 'Beşiktaş' },
  { id: 'ist_airport', name: 'İstanbul Havalimanı',  lat: 41.2727, lng: 28.7519, lines: ['M11'],      isHub: true, district: 'Arnavutköy' },

  // M2 North-South spine
  { id: 'haciosman',   name: 'Hacıosman',            lat: 41.1076, lng: 29.0325, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'maslak',      name: 'Maslak',               lat: 41.0982, lng: 29.0183, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'levent',      name: '4. Levent',            lat: 41.0784, lng: 29.0123, lines: ['M2'],                    district: 'Beşiktaş' },
  { id: 'mecidiyekoy', name: 'Mecidiyeköy',          lat: 41.0664, lng: 28.9937, lines: ['M2','M7','HZ'], isHub: true, district: 'Şişli' },
  { id: 'osmanbey',    name: 'Osmanbey',             lat: 41.0589, lng: 28.9878, lines: ['M2'],                    district: 'Şişli' },
  { id: 'taksim',      name: 'Taksim',               lat: 41.0369, lng: 28.9850, lines: ['M2','F1'], isHub: true,  district: 'Beyoğlu' },
  { id: 'sishane',     name: 'Şişhane',              lat: 41.0286, lng: 28.9742, lines: ['M2'],                    district: 'Beyoğlu' },
  { id: 'vezneciler',  name: 'Vezneciler',           lat: 41.0163, lng: 28.9596, lines: ['M2'],                    district: 'Fatih' },
  { id: 'yenikapi',    name: 'Yenikapı',             lat: 41.0054, lng: 28.9512, lines: ['M1','M2','MR','HZ'], isHub: true, district: 'Fatih' },

  // M1 East-West
  { id: 'ataturk_hav', name: 'Atatürk Hav. (Tarihi)',lat:40.9769, lng: 28.8156, lines: ['M1'],                    district: 'Bakırköy' },
  { id: 'yenibosna',   name: 'Yenibosna',           lat: 40.9981, lng: 28.8234, lines: ['M1'],                    district: 'Bahçelievler' },

  // Marmaray
  { id: 'bakirkoy',    name: 'Bakırköy',             lat: 40.9796, lng: 28.8723, lines: ['MR'],                    district: 'Bakırköy' },
  { id: 'atakoy',      name: 'Ataköy-Şirinevler',   lat: 40.9876, lng: 28.8712, lines: ['MR','M9'], isHub: true,  district: 'Bakırköy' },
  { id: 'yenimahalle', name: 'Yenimahalle',          lat: 41.0012, lng: 28.9123, lines: ['MR'],                    district: 'Zeytinburnu' },
  { id: 'kazlicesme',  name: 'Kazlıçeşme',          lat: 41.0034, lng: 28.9267, lines: ['MR'],                    district: 'Zeytinburnu' },
  { id: 'sirkeci',     name: 'Sirkeci',              lat: 41.0166, lng: 28.9758, lines: ['MR'], isHub: true,       district: 'Fatih' },
  { id: 'uskudar',     name: 'Üsküdar',              lat: 41.0236, lng: 29.0151, lines: ['MR','M5'], isHub: true,  district: 'Üsküdar' },
  { id: 'ayrlik',      name: 'Ayrılık Çeşmesi',     lat: 40.9998, lng: 29.0437, lines: ['MR','M4'], isHub: true,  district: 'Üsküdar' },
  { id: 'sogutlucesme',name: 'Söğütlüçeşme',        lat: 40.9941, lng: 29.0574, lines: ['MR','HZ'], isHub: true,  district: 'Kadıköy' },
  { id: 'bostanci',    name: 'Bostancı',             lat: 40.9636, lng: 29.0958, lines: ['MR','M4'], isHub: true,  district: 'Kadıköy' },
  { id: 'idealtepe',   name: 'İdealtepe',            lat: 40.9578, lng: 29.1089, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'maltepe',     name: 'Maltepe',              lat: 40.9352, lng: 29.1320, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'kartal',      name: 'Kartal',               lat: 40.9073, lng: 29.1889, lines: ['MR','M4'], isHub: true,  district: 'Kartal' },
  { id: 'pendik',      name: 'Pendik',               lat: 40.8757, lng: 29.2345, lines: ['MR','M4'], isHub: true,  district: 'Pendik' },
  { id: 'gebze',       name: 'Gebze',                lat: 40.8024, lng: 29.4319, lines: ['MR'],                    district: 'Gebze' },

  // M4 Asian side
  { id: 'kadikoy',     name: 'Kadıköy',              lat: 40.9905, lng: 29.0228, lines: ['M4','MR'], isHub: true,  district: 'Kadıköy' },
  { id: 'goztepe',     name: 'Göztepe',              lat: 40.9735, lng: 29.0604, lines: ['M4'],                    district: 'Kadıköy' },
  { id: 'sabiha',      name: 'Sabiha Gökçen Hav.',   lat: 40.8983, lng: 29.3093, lines: ['M4','HZ'], isHub: true,  district: 'Pendik' },
  { id: 'tuzla',       name: 'Tuzla Marina',         lat: 40.8183, lng: 29.3567, lines: ['M4','HZ'],               district: 'Tuzla' },

  // M5
  { id: 'cekmekoy',    name: 'Çekmeköy',             lat: 41.0444, lng: 29.1839, lines: ['M5'],                    district: 'Çekmeköy' },
  { id: 'umraniye',    name: 'Ümraniye',             lat: 41.0238, lng: 29.1183, lines: ['M5'],                    district: 'Ümraniye' },

  // M7
  { id: 'kabatas',     name: 'Kabataş',              lat: 41.0319, lng: 29.0047, lines: ['M7','F1'], isHub: true,  district: 'Beşiktaş' },
  { id: 'fulya',       name: 'Fulya',                lat: 41.0530, lng: 28.9987, lines: ['M7'],                    district: 'Şişli' },

  // M9 (construction)
  { id: 'ikitelli_m9', name: 'İkitelli OSB',         lat: 41.0612, lng: 28.7923, lines: ['M9'],                    district: 'Küçükçekmece' },

  // T1 Tram
  { id: 'kabatas_t',   name: 'Kabataş (Tramvay)',    lat: 41.0305, lng: 29.0056, lines: ['T1'],                    district: 'Beşiktaş' },
  { id: 'sultanahmet', name: 'Sultanahmet',          lat: 41.0054, lng: 28.9768, lines: ['T1'],                    district: 'Fatih' },
  { id: 'eminonu',     name: 'Eminönü',              lat: 41.0166, lng: 28.9700, lines: ['T1'],                    district: 'Fatih' },
  { id: 'zeytinburnu', name: 'Zeytinburnu',          lat: 41.0021, lng: 28.9003, lines: ['T1','MR'],               district: 'Zeytinburnu' },

  // HIZRAY-only nodes
  { id: 'hz_merkez',   name: 'HIZRAY Merkez İstasyonu', lat: 41.0100, lng: 28.9650, lines: ['HZ'], isHub: true,   district: 'Fatih' },
];

// ── LINES ──────────────────────────────────────────────────────────────────────
export const LINES: Line[] = [
  {
    id: 'MR', name: 'Marmaray', shortName: 'MR',
    type: 'marmaray', status: 'active', color: '#0072BC', textColor: '#fff', yearOpen: 2013,
    stations: ['gebze','pendik','kartal','maltepe','idealtepe','bostanci','sogutlucesme','ayrlik','uskudar','sirkeci','yenikapi','kazlicesme','yenimahalle','atakoy','bakirkoy'],
  },
  {
    id: 'M1', name: 'M1 Yenikapı–Atatürk Hav.', shortName: 'M1',
    type: 'metro', status: 'active', color: '#E3000F', textColor: '#fff', yearOpen: 1989,
    stations: ['yenikapi','yenibosna','ataturk_hav','bagcilar'],
  },
  {
    id: 'M2', name: 'M2 Yenikapı–Hacıosman', shortName: 'M2',
    type: 'metro', status: 'active', color: '#F5A623', textColor: '#fff', yearOpen: 2000,
    stations: ['yenikapi','vezneciler','sishane','taksim','osmanbey','mecidiyekoy','gayrettepe','levent','maslak','haciosman'],
  },
  {
    id: 'M3', name: 'M3 Kirazlı–Olimpiyat', shortName: 'M3',
    type: 'metro', status: 'active', color: '#7B2D8B', textColor: '#fff', yearOpen: 2013,
    stations: ['bagcilar','mahmutbey','ikitelli','olimpiyat','tuyap','hadimkoy'],
  },
  {
    id: 'M4', name: 'M4 Kadıköy–Tuzla', shortName: 'M4',
    type: 'metro', status: 'active', color: '#F7941D', textColor: '#fff', yearOpen: 2012,
    stations: ['kadikoy','ayrlik','goztepe','bostanci','kartal','pendik','sabiha','tuzla'],
  },
  {
    id: 'M5', name: 'M5 Üsküdar–Çekmeköy', shortName: 'M5',
    type: 'metro', status: 'active', color: '#009A44', textColor: '#fff', yearOpen: 2017,
    stations: ['uskudar','umraniye','cekmekoy'],
  },
  {
    id: 'M7', name: 'M7 Kabataş–Mahmutbey', shortName: 'M7',
    type: 'metro', status: 'active', color: '#EF4444', textColor: '#fff', yearOpen: 2020,
    stations: ['kabatas','fulya','mecidiyekoy','mahmutbey'],
  },
  {
    id: 'M9', name: 'M9 Ataköy–İkitelli', shortName: 'M9',
    type: 'metro', status: 'construction', color: '#64B5F6', textColor: '#fff', yearOpen: 2028,
    stations: ['atakoy','ikitelli_m9','ikitelli'],
  },
  {
    id: 'M11', name: 'M11 Gayrettepe–İstanbul Hav.', shortName: 'M11',
    type: 'metro', status: 'active', color: '#FF6B35', textColor: '#fff', yearOpen: 2023,
    stations: ['gayrettepe','ist_airport'],
  },
  {
    id: 'T1', name: 'T1 Kabataş–Bağcılar', shortName: 'T1',
    type: 'tram', status: 'active', color: '#4CAF50', textColor: '#fff', yearOpen: 1992,
    stations: ['kabatas_t','sultanahmet','eminonu','yenikapi','zeytinburnu','bagcilar'],
  },
  {
    id: 'F1', name: 'F1 Kabataş–Taksim', shortName: 'F1',
    type: 'funicular', status: 'active', color: '#9C27B0', textColor: '#fff', yearOpen: 2006,
    stations: ['kabatas','taksim'],
  },
  {
    id: 'HZ', name: 'HIZRAY 2050 Ekspres', shortName: 'HZ',
    type: 'hizray', status: 'future', color: '#FF006E', textColor: '#fff', yearOpen: 2050,
    stations: ['hadimkoy','tuyap','mecidiyekoy','hz_merkez','yenikapi','sogutlucesme','sabiha','tuzla'],
  },
];

// ── CONNECTIONS (GRAPH EDGES) ──────────────────────────────────────────────────
export const CONNECTIONS: Connection[] = [
  // Marmaray
  { from: 'gebze',        to: 'pendik',       line: 'MR', minutes: 15 },
  { from: 'pendik',       to: 'kartal',       line: 'MR', minutes: 8  },
  { from: 'kartal',       to: 'maltepe',      line: 'MR', minutes: 5  },
  { from: 'maltepe',      to: 'idealtepe',    line: 'MR', minutes: 4  },
  { from: 'idealtepe',    to: 'bostanci',     line: 'MR', minutes: 6  },
  { from: 'bostanci',     to: 'sogutlucesme', line: 'MR', minutes: 5  },
  { from: 'sogutlucesme', to: 'ayrlik',       line: 'MR', minutes: 7  },
  { from: 'ayrlik',       to: 'uskudar',      line: 'MR', minutes: 4  },
  { from: 'uskudar',      to: 'sirkeci',      line: 'MR', minutes: 6  },
  { from: 'sirkeci',      to: 'yenikapi',     line: 'MR', minutes: 4  },
  { from: 'yenikapi',     to: 'kazlicesme',   line: 'MR', minutes: 3  },
  { from: 'kazlicesme',   to: 'yenimahalle',  line: 'MR', minutes: 3  },
  { from: 'yenimahalle',  to: 'atakoy',       line: 'MR', minutes: 4  },
  { from: 'atakoy',       to: 'bakirkoy',     line: 'MR', minutes: 5  },
  // M1
  { from: 'yenikapi',     to: 'yenibosna',    line: 'M1', minutes: 10 },
  { from: 'yenibosna',    to: 'ataturk_hav',  line: 'M1', minutes: 8  },
  { from: 'yenibosna',    to: 'bagcilar',     line: 'M1', minutes: 6  },
  // M2
  { from: 'yenikapi',     to: 'vezneciler',   line: 'M2', minutes: 3  },
  { from: 'vezneciler',   to: 'sishane',      line: 'M2', minutes: 2  },
  { from: 'sishane',      to: 'taksim',       line: 'M2', minutes: 2  },
  { from: 'taksim',       to: 'osmanbey',     line: 'M2', minutes: 3  },
  { from: 'osmanbey',     to: 'mecidiyekoy',  line: 'M2', minutes: 4  },
  { from: 'mecidiyekoy',  to: 'gayrettepe',   line: 'M2', minutes: 3  },
  { from: 'gayrettepe',   to: 'levent',       line: 'M2', minutes: 4  },
  { from: 'levent',       to: 'maslak',       line: 'M2', minutes: 4  },
  { from: 'maslak',       to: 'haciosman',    line: 'M2', minutes: 3  },
  // M3
  { from: 'bagcilar',     to: 'mahmutbey',    line: 'M3', minutes: 8  },
  { from: 'mahmutbey',    to: 'ikitelli',     line: 'M3', minutes: 6  },
  { from: 'ikitelli',     to: 'olimpiyat',    line: 'M3', minutes: 10 },
  { from: 'olimpiyat',    to: 'tuyap',        line: 'M3', minutes: 12 },
  { from: 'tuyap',        to: 'hadimkoy',     line: 'M3', minutes: 8  },
  // M4
  { from: 'kadikoy',      to: 'ayrlik',       line: 'M4', minutes: 4  },
  { from: 'ayrlik',       to: 'goztepe',      line: 'M4', minutes: 5  },
  { from: 'goztepe',      to: 'bostanci',     line: 'M4', minutes: 7  },
  { from: 'bostanci',     to: 'kartal',       line: 'M4', minutes: 12 },
  { from: 'kartal',       to: 'pendik',       line: 'M4', minutes: 10 },
  { from: 'pendik',       to: 'sabiha',       line: 'M4', minutes: 20 },
  { from: 'sabiha',       to: 'tuzla',        line: 'M4', minutes: 18 },
  // M5
  { from: 'uskudar',      to: 'umraniye',     line: 'M5', minutes: 12 },
  { from: 'umraniye',     to: 'cekmekoy',     line: 'M5', minutes: 10 },
  // M7
  { from: 'kabatas',      to: 'fulya',        line: 'M7', minutes: 5  },
  { from: 'fulya',        to: 'mecidiyekoy',  line: 'M7', minutes: 4  },
  { from: 'mecidiyekoy',  to: 'mahmutbey',    line: 'M7', minutes: 18 },
  // M9 (construction - still routable)
  { from: 'atakoy',       to: 'ikitelli_m9',  line: 'M9', minutes: 15 },
  { from: 'ikitelli_m9',  to: 'ikitelli',     line: 'M9', minutes: 5  },
  // M11
  { from: 'gayrettepe',   to: 'ist_airport',  line: 'M11', minutes: 35 },
  // T1
  { from: 'kabatas_t',    to: 'sultanahmet',  line: 'T1', minutes: 10 },
  { from: 'sultanahmet',  to: 'eminonu',      line: 'T1', minutes: 3  },
  { from: 'eminonu',      to: 'yenikapi',     line: 'T1', minutes: 5  },
  { from: 'yenikapi',     to: 'zeytinburnu',  line: 'T1', minutes: 8  },
  { from: 'zeytinburnu',  to: 'bagcilar',     line: 'T1', minutes: 12 },
  // F1
  { from: 'kabatas',      to: 'taksim',       line: 'F1', minutes: 3  },
  // HIZRAY (future)
  { from: 'hadimkoy',     to: 'tuyap',        line: 'HZ', minutes: 2  },
  { from: 'tuyap',        to: 'mecidiyekoy',  line: 'HZ', minutes: 4  },
  { from: 'mecidiyekoy',  to: 'hz_merkez',    line: 'HZ', minutes: 2  },
  { from: 'hz_merkez',    to: 'yenikapi',     line: 'HZ', minutes: 2  },
  { from: 'yenikapi',     to: 'sogutlucesme', line: 'HZ', minutes: 2  },
  { from: 'sogutlucesme', to: 'sabiha',       line: 'HZ', minutes: 5  },
  { from: 'sabiha',       to: 'tuzla',        line: 'HZ', minutes: 3  },
  // Transfers (walking)
  { from: 'kabatas',      to: 'kabatas_t',    line: 'WALK', minutes: 2, walkMinutes: 2 },
  { from: 'kadikoy',      to: 'sogutlucesme', line: 'WALK', minutes: 4, walkMinutes: 4 },
  { from: 'uskudar',      to: 'sirkeci',      line: 'WALK', minutes: 5, walkMinutes: 5 },
];

// helpers
export const STATION_MAP = Object.fromEntries(STATIONS.map(s => [s.id, s]));
export const LINE_MAP    = Object.fromEntries(LINES.map(l => [l.id, l]));

export function getLineColor(lineId: string): string {
  return LINE_MAP[lineId]?.color ?? '#888';
}

// Mock real-time arrival data (minutes until next vehicle)
export function getMockArrivals(stationId: string): { lineId: string; minutes: number; destination: string }[] {
  const station = STATION_MAP[stationId];
  if (!station) return [];
  const results: { lineId: string; minutes: number; destination: string }[] = [];
  for (const lineId of station.lines) {
    const line = LINE_MAP[lineId];
    if (!line || line.status === 'future') continue;
    const mins1 = 1 + Math.floor(Math.random() * 6);
    const mins2 = mins1 + 3 + Math.floor(Math.random() * 5);
    const lastStation = line.stations[line.stations.length - 1];
    const dest = STATION_MAP[lastStation]?.name ?? '';
    results.push({ lineId, minutes: mins1, destination: dest });
    results.push({ lineId, minutes: mins2, destination: dest });
  }
  return results.sort((a, b) => a.minutes - b.minutes);
}
