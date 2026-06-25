export type LineStatus = 'active' | 'construction' | 'tender' | 'hizray';

export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
  lines: string[];
  isHub?: boolean;
  realEstateIndex?: number; // 1-10, speculative real estate hype score
  description?: string;
}

export interface Edge {
  id: string;
  from: string;
  to: string;
  line: string;
  lineName: string;
  status: LineStatus;
  travelTime: number; // minutes
  color: string;
  isHizray?: boolean;
}

export interface LineInfo {
  id: string;
  name: string;
  status: LineStatus;
  color: string;
  description: string;
  yearAvailable: number;
}

// ─── STATIONS ────────────────────────────────────────────────────────────────
export const stations: Station[] = [
  // === FAR WEST ===
  {
    id: 'hadimkoy',
    name: 'Hadımköy',
    lat: 41.0842, lng: 28.5234,
    lines: ['M3', 'HIZRAY'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Batı kapısı – Avrupa\'ya açılan lojistik hub'
  },
  {
    id: 'tuyap',
    name: 'TÜYAP / TEM',
    lat: 41.0683, lng: 28.5712,
    lines: ['M3', 'HIZRAY'],
    realEstateIndex: 8,
    description: 'Uluslararası fuar ve kongre merkezi'
  },
  {
    id: 'olimpiyat',
    name: 'Olimpiyat / Başakşehir',
    lat: 41.0735, lng: 28.6389,
    lines: ['M3'],
    realEstateIndex: 7,
    description: 'Yeni gelişim koridoru'
  },
  {
    id: 'ikitelli',
    name: 'İkitelli / MASKO',
    lat: 41.0678, lng: 28.7812,
    lines: ['M3', 'M9'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Sanayiden yaşama – en hızlı dönüşen ilçe',
  },
  {
    id: 'mahmutbey',
    name: 'Mahmutbey',
    lat: 41.0542, lng: 28.7934,
    lines: ['M3', 'M7'],
    isHub: true,
    realEstateIndex: 7,
    description: 'Batı Avrupa yakası transfer noktası'
  },
  // === EUROPEAN CENTER ===
  {
    id: 'yenibosna',
    name: 'Yenibosna / Havalimanı',
    lat: 40.9981, lng: 28.8234,
    lines: ['M1A'],
    isHub: true,
    realEstateIndex: 8,
    description: 'İstanbul Havalimanı bağlantı koridoru'
  },
  {
    id: 'bagcilar',
    name: 'Bağcılar',
    lat: 41.0345, lng: 28.8456,
    lines: ['M1A', 'T1'],
    realEstateIndex: 6,
  },
  {
    id: 'gayrettepe',
    name: 'Gayrettepe / İstanbul Havalimanı',
    lat: 41.0705, lng: 28.9989,
    lines: ['M11'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Havalimanı ekspres – şehrin en değerli transfer noktası'
  },
  {
    id: 'mecidiyekoy',
    name: 'Mecidiyeköy',
    lat: 41.0664, lng: 28.9937,
    lines: ['M2', 'M7', 'HIZRAY'],
    isHub: true,
    realEstateIndex: 10,
    description: 'Kuzey-Güney ticaret aksı – süper hub'
  },
  {
    id: 'levent',
    name: 'Levent / Maslak',
    lat: 41.0784, lng: 29.0123,
    lines: ['M2'],
    realEstateIndex: 10,
    description: 'İstanbul\'un Wall Street\'i'
  },
  {
    id: 'osmanbey',
    name: 'Osmanbey / Şişli',
    lat: 41.0589, lng: 28.9878,
    lines: ['M2'],
    realEstateIndex: 8,
  },
  {
    id: 'taksim',
    name: 'Taksim',
    lat: 41.0369, lng: 28.9850,
    lines: ['M2', 'F1'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Şehrin kalbi'
  },
  {
    id: 'yenikapi',
    name: 'Yenikapı',
    lat: 41.0054, lng: 28.9512,
    lines: ['M1A', 'M2', 'Marmaray', 'HIZRAY'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Mega transfer – Avrupa ve Asya yakasının göbeği'
  },
  {
    id: 'atakoy',
    name: 'Ataköy / Şirinevler',
    lat: 40.9876, lng: 28.8712,
    lines: ['Marmaray', 'M9'],
    isHub: true,
    realEstateIndex: 8,
    description: 'Marmaray-M9 kavşağı'
  },
  {
    id: 'bakirkoy',
    name: 'Bakırköy',
    lat: 40.9796, lng: 28.8723,
    lines: ['Marmaray'],
    realEstateIndex: 7,
  },
  // === BOSPHORUS CROSSING ===
  {
    id: 'sirkeci',
    name: 'Sirkeci / Eminönü',
    lat: 41.0166, lng: 28.9758,
    lines: ['Marmaray'],
    isHub: true,
    realEstateIndex: 8,
    description: 'Tarihi yarımadanın kapısı'
  },
  // === ASIAN SIDE WEST ===
  {
    id: 'uskudar',
    name: 'Üsküdar',
    lat: 41.0236, lng: 29.0151,
    lines: ['Marmaray', 'M5'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Asya yakasının merkezi'
  },
  {
    id: 'sogutlucesme',
    name: 'Söğütlüçeşme',
    lat: 40.9941, lng: 29.0574,
    lines: ['Marmaray', 'HIZRAY'],
    isHub: true,
    realEstateIndex: 10,
    description: 'Doğu-Batı HIZRAY kavşağı – sıfır nokta'
  },
  {
    id: 'idealtepe',
    name: 'İdealtepe',
    lat: 40.9578, lng: 29.1089,
    lines: ['Marmaray'],
    realEstateIndex: 6,
    description: 'Güney sahil koridoru'
  },
  {
    id: 'bostanci',
    name: 'Bostancı',
    lat: 40.9636, lng: 29.0958,
    lines: ['Marmaray', 'M4'],
    isHub: true,
    realEstateIndex: 8,
    description: 'Güneydoğu sahil transfer noktası'
  },
  {
    id: 'kadikoy',
    name: 'Kadıköy',
    lat: 40.9905, lng: 29.0228,
    lines: ['M4', 'Marmaray'],
    isHub: true,
    realEstateIndex: 10,
    description: 'Asya\'nın en trend mahallesi'
  },
  {
    id: 'ayriyok',
    name: 'Ayrılık Çeşmesi',
    lat: 40.9998, lng: 29.0437,
    lines: ['M4', 'M5'],
    isHub: true,
    realEstateIndex: 7,
  },
  // === ASIAN SIDE SOUTH-EAST ===
  {
    id: 'sabiha',
    name: 'Sabiha Gökçen Havalimanı',
    lat: 40.8983, lng: 29.3093,
    lines: ['M4', 'HIZRAY'],
    isHub: true,
    realEstateIndex: 9,
    description: 'Anadolu havalimanı – HIZRAY bağlantısıyla değer kazanıyor'
  },
  {
    id: 'pendik',
    name: 'Pendik',
    lat: 40.8757, lng: 29.2345,
    lines: ['Marmaray', 'M4'],
    isHub: true,
    realEstateIndex: 7,
    description: 'YHT + Metro kavşağı'
  },
  {
    id: 'tuzla_marina',
    name: 'Tuzla Marina',
    lat: 40.8183, lng: 29.3567,
    lines: ['M4', 'HIZRAY'],
    isHub: false,
    realEstateIndex: 10,
    description: 'Asya\'nın yükselen marina bölgesi – HIZRAY ile patlama bekleniyor'
  },
  // === NORTHERN ASIAN ===
  {
    id: 'umraniye',
    name: 'Ümraniye',
    lat: 41.0238, lng: 29.1183,
    lines: ['M2', 'construction'],
    realEstateIndex: 8,
    description: 'Hızlı gelişen teknoloji koridoru'
  },
  // === M9 CORRIDOR (BASAKSEHIR-GAYRETTEPE) ===
  {
    id: 'ikitelli_m9',
    name: 'İkitelli Organize Sanayi',
    lat: 41.0612, lng: 28.7923,
    lines: ['M9'],
    realEstateIndex: 8,
    description: 'Sanayi→Konut dönüşüm bölgesi'
  },
];

// ─── LINE METADATA ────────────────────────────────────────────────────────────
export const lineInfo: LineInfo[] = [
  {
    id: 'Marmaray',
    name: 'Marmaray',
    status: 'active',
    color: '#00B4D8',
    description: 'Boğaz altı tünel – Avrupa\'dan Asya\'ya kesintisiz',
    yearAvailable: 2026,
  },
  {
    id: 'M1A',
    name: 'M1A Havalimanı',
    status: 'active',
    color: '#e63946',
    description: 'Yenikapı–Atatürk Havalimanı metro hattı',
    yearAvailable: 2026,
  },
  {
    id: 'M2',
    name: 'M2 Yenikapı–Hacıosman',
    status: 'active',
    color: '#e9c46a',
    description: 'Kuzey-güney ana metro koridoru',
    yearAvailable: 2026,
  },
  {
    id: 'M3',
    name: 'M3 Kirazlı–Olimpiyat',
    status: 'active',
    color: '#8338ec',
    description: 'Batı Avrupa yakası metro hattı',
    yearAvailable: 2026,
  },
  {
    id: 'M4',
    name: 'M4 Kadıköy–Sabiha Gökçen',
    status: 'active',
    color: '#fb8500',
    description: 'Asya yakası ana koridoru',
    yearAvailable: 2026,
  },
  {
    id: 'M5',
    name: 'M5 Üsküdar–Çekmeköy',
    status: 'active',
    color: '#2dc653',
    description: 'Üsküdar kuzey koridoru',
    yearAvailable: 2026,
  },
  {
    id: 'M7',
    name: 'M7 Mahmutbey–Kabataş',
    status: 'active',
    color: '#ff6b6b',
    description: 'Orta avrupa yakası koridoru',
    yearAvailable: 2026,
  },
  {
    id: 'M9',
    name: 'M9 Ataköy–İkitelli',
    status: 'construction',
    color: '#a8dadc',
    description: 'Sahil–sanayi kavşağı, 2028 açılış hedefi',
    yearAvailable: 2030,
  },
  {
    id: 'M11',
    name: 'M11 Gayrettepe–İstanbul Havalimanı',
    status: 'active',
    color: '#f4a261',
    description: 'Havalimanı ekspres metro hattı',
    yearAvailable: 2026,
  },
  {
    id: 'HIZRAY',
    name: 'HIZRAY – Ekspres Koridoru',
    status: 'hizray',
    color: '#ff006e',
    description: '2050 vizyon projesi – 350km/h manyetik süspansiyon',
    yearAvailable: 2050,
  },
];

// ─── EDGES (CONNECTIONS) ─────────────────────────────────────────────────────
export const edges: Edge[] = [
  // === MARMARAY ===
  { id: 'e1', from: 'bakirkoy', to: 'atakoy', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 5, color: '#00B4D8' },
  { id: 'e2', from: 'atakoy', to: 'yenikapi', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 7, color: '#00B4D8' },
  { id: 'e3', from: 'yenikapi', to: 'sirkeci', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 4, color: '#00B4D8' },
  { id: 'e4', from: 'sirkeci', to: 'uskudar', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 6, color: '#00B4D8' },
  { id: 'e5', from: 'uskudar', to: 'sogutlucesme', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 8, color: '#00B4D8' },
  { id: 'e6', from: 'sogutlucesme', to: 'bostanci', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 6, color: '#00B4D8' },
  { id: 'e7', from: 'bostanci', to: 'idealtepe', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 5, color: '#00B4D8' },
  { id: 'e8', from: 'idealtepe', to: 'pendik', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 12, color: '#00B4D8' },
  { id: 'e9', from: 'pendik', to: 'tuzla_marina', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 15, color: '#00B4D8' },

  // === M1A ===
  { id: 'e10', from: 'yenikapi', to: 'bagcilar', line: 'M1A', lineName: 'M1A', status: 'active', travelTime: 12, color: '#e63946' },
  { id: 'e11', from: 'bagcilar', to: 'yenibosna', line: 'M1A', lineName: 'M1A', status: 'active', travelTime: 8, color: '#e63946' },

  // === M2 ===
  { id: 'e12', from: 'yenikapi', to: 'taksim', line: 'M2', lineName: 'M2', status: 'active', travelTime: 10, color: '#e9c46a' },
  { id: 'e13', from: 'taksim', to: 'osmanbey', line: 'M2', lineName: 'M2', status: 'active', travelTime: 3, color: '#e9c46a' },
  { id: 'e14', from: 'osmanbey', to: 'mecidiyekoy', line: 'M2', lineName: 'M2', status: 'active', travelTime: 4, color: '#e9c46a' },
  { id: 'e15', from: 'mecidiyekoy', to: 'levent', line: 'M2', lineName: 'M2', status: 'active', travelTime: 5, color: '#e9c46a' },

  // === M3 (WEST CORRIDOR) ===
  { id: 'e16', from: 'bagcilar', to: 'mahmutbey', line: 'M3', lineName: 'M3', status: 'active', travelTime: 10, color: '#8338ec' },
  { id: 'e17', from: 'mahmutbey', to: 'ikitelli', line: 'M3', lineName: 'M3', status: 'active', travelTime: 8, color: '#8338ec' },
  { id: 'e18', from: 'ikitelli', to: 'olimpiyat', line: 'M3', lineName: 'M3', status: 'active', travelTime: 10, color: '#8338ec' },
  { id: 'e19', from: 'olimpiyat', to: 'tuyap', line: 'M3', lineName: 'M3', status: 'active', travelTime: 12, color: '#8338ec' },
  { id: 'e20', from: 'tuyap', to: 'hadimkoy', line: 'M3', lineName: 'M3', status: 'active', travelTime: 8, color: '#8338ec' },

  // === M4 (ASIAN CORRIDOR) ===
  { id: 'e21', from: 'kadikoy', to: 'ayriyok', line: 'M4', lineName: 'M4', status: 'active', travelTime: 4, color: '#fb8500' },
  { id: 'e22', from: 'ayriyok', to: 'bostanci', line: 'M4', lineName: 'M4', status: 'active', travelTime: 12, color: '#fb8500' },
  { id: 'e23', from: 'bostanci', to: 'pendik', line: 'M4', lineName: 'M4', status: 'active', travelTime: 15, color: '#fb8500' },
  { id: 'e24', from: 'pendik', to: 'sabiha', line: 'M4', lineName: 'M4', status: 'active', travelTime: 20, color: '#fb8500' },
  { id: 'e25', from: 'sabiha', to: 'tuzla_marina', line: 'M4', lineName: 'M4', status: 'active', travelTime: 18, color: '#fb8500' },

  // === M5 ===
  { id: 'e26', from: 'uskudar', to: 'ayriyok', line: 'M5', lineName: 'M5', status: 'active', travelTime: 6, color: '#2dc653' },

  // === M7 ===
  { id: 'e27', from: 'mahmutbey', to: 'mecidiyekoy', line: 'M7', lineName: 'M7', status: 'active', travelTime: 18, color: '#ff6b6b' },

  // === M9 (CONSTRUCTION) ===
  { id: 'e28', from: 'atakoy', to: 'ikitelli_m9', line: 'M9', lineName: 'M9', status: 'construction', travelTime: 20, color: '#a8dadc' },
  { id: 'e29', from: 'ikitelli_m9', to: 'ikitelli', line: 'M9', lineName: 'M9', status: 'construction', travelTime: 5, color: '#a8dadc' },

  // === M11 ===
  { id: 'e30', from: 'mecidiyekoy', to: 'gayrettepe', line: 'M11', lineName: 'M11', status: 'active', travelTime: 3, color: '#f4a261' },

  // === HIZRAY – Süper Ekspres ===
  // Batı koridoru: Hadımköy → Mecidiyeköy
  { id: 'h1', from: 'hadimkoy', to: 'tuyap', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 2, color: '#ff006e', isHizray: true },
  { id: 'h2', from: 'tuyap', to: 'mecidiyekoy', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 4, color: '#ff006e', isHizray: true },
  // Merkez: Mecidiyeköy → Yenikapı → Söğütlüçeşme
  { id: 'h3', from: 'mecidiyekoy', to: 'yenikapi', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 3, color: '#ff006e', isHizray: true },
  { id: 'h4', from: 'yenikapi', to: 'sogutlucesme', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 2, color: '#ff006e', isHizray: true },
  // Doğu koridoru: Söğütlüçeşme → Sabiha → Tuzla
  { id: 'h5', from: 'sogutlucesme', to: 'sabiha', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 5, color: '#ff006e', isHizray: true },
  { id: 'h6', from: 'sabiha', to: 'tuzla_marina', line: 'HIZRAY', lineName: 'HIZRAY Ekspres', status: 'hizray', travelTime: 3, color: '#ff006e', isHizray: true },

  // Kadıköy → Üsküdar (Marmaray bağlantısı)
  { id: 'e31', from: 'kadikoy', to: 'uskudar', line: 'Marmaray', lineName: 'Marmaray', status: 'active', travelTime: 5, color: '#00B4D8' },
];

// ─── YEAR AVAILABILITY MAP ────────────────────────────────────────────────────
export function getAvailableStatuses(year: number): LineStatus[] {
  if (year >= 2050) return ['active', 'construction', 'tender', 'hizray'];
  if (year >= 2030) return ['active', 'construction', 'tender'];
  return ['active'];
}

// Station lookup map
export const stationMap = Object.fromEntries(stations.map(s => [s.id, s]));
