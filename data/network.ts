export type LineStatus = 'active' | 'construction' | 'tender' | 'future';
export type LineType = 'metro' | 'marmaray' | 'suburban' | 'tram' | 'funicular' | 'cable' | 'hizray' | 'monorail';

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
  yearOpen: number;
  stations: string[];
}

export interface Connection {
  from: string;
  to: string;
  line: string;
  minutes: number;
}

// ─── STATIONS ────────────────────────────────────────────────────────────────
export const STATIONS: Station[] = [

  // ══ HALKALI – GEBZE (Marmaray / Suburban) ══
  { id: 'halkali',       name: 'Halkalı',                lat: 41.0044, lng: 28.7792, lines: ['MR','SB'], isHub: true,  district: 'Küçükçekmece' },
  { id: 'kucukcekmece',  name: 'Küçükçekmece',           lat: 41.0015, lng: 28.7942, lines: ['MR'],                    district: 'Küçükçekmece' },
  { id: 'mustafakemalpasa', name: 'Mustafa Kemal Paşa',  lat: 41.0005, lng: 28.8082, lines: ['MR'],                    district: 'Küçükçekmece' },
  { id: 'florya',        name: 'Florya',                 lat: 40.9815, lng: 28.7804, lines: ['MR'],                    district: 'Bakırköy' },
  { id: 'yesilkoy',      name: 'Yeşilköy',               lat: 40.9776, lng: 28.8024, lines: ['MR'],                    district: 'Bakırköy' },
  { id: 'yesilkoy2',     name: 'Ataköy-Şirinevler',      lat: 40.9876, lng: 28.8712, lines: ['MR','M9'], isHub: true,  district: 'Bakırköy' },
  { id: 'bakirkoy',      name: 'Bakırköy',               lat: 40.9796, lng: 28.8723, lines: ['MR'],                    district: 'Bakırköy' },
  { id: 'bakirkoyzh',    name: 'Bakırköy-İDO',           lat: 40.9770, lng: 28.8692, lines: ['MR'],                    district: 'Bakırköy' },
  { id: 'yenimahalle',   name: 'Yenimahalle',            lat: 41.0012, lng: 28.9123, lines: ['MR'],                    district: 'Zeytinburnu' },
  { id: 'kazlicesme',    name: 'Kazlıçeşme',             lat: 41.0034, lng: 28.9267, lines: ['MR','T1'],               district: 'Zeytinburnu' },
  { id: 'yenikapi',      name: 'Yenikapı',               lat: 41.0054, lng: 28.9512, lines: ['MR','M1A','M2','T1'], isHub: true, district: 'Fatih' },
  { id: 'sirkeci',       name: 'Sirkeci',                lat: 41.0166, lng: 28.9758, lines: ['MR'],       isHub: true,  district: 'Fatih' },
  { id: 'uskudar',       name: 'Üsküdar',                lat: 41.0236, lng: 29.0151, lines: ['MR','M5'], isHub: true,  district: 'Üsküdar' },
  { id: 'ayrlik',        name: 'Ayrılık Çeşmesi',        lat: 40.9998, lng: 29.0437, lines: ['MR','M4'], isHub: true,  district: 'Üsküdar' },
  { id: 'sogutlucesme',  name: 'Söğütlüçeşme',           lat: 40.9941, lng: 29.0574, lines: ['MR','M4'], isHub: true,  district: 'Kadıköy' },
  { id: 'bostanci',      name: 'Bostancı',               lat: 40.9636, lng: 29.0958, lines: ['MR'],                    district: 'Kadıköy' },
  { id: 'kucukyali',     name: 'Küçükyalı',              lat: 40.9540, lng: 29.1121, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'idealtepe',     name: 'İdealtepe',              lat: 40.9478, lng: 29.1189, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'sehitkamil',    name: 'Şehit Kamil',            lat: 40.9412, lng: 29.1321, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'maltepe',       name: 'Maltepe',                lat: 40.9352, lng: 29.1320, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'cevizli',       name: 'Cevizli',                lat: 40.9203, lng: 29.1454, lines: ['MR'],                    district: 'Maltepe' },
  { id: 'atalar',        name: 'Atalar',                 lat: 40.9120, lng: 29.1589, lines: ['MR'],                    district: 'Kartal' },
  { id: 'kartal',        name: 'Kartal',                 lat: 40.9073, lng: 29.1889, lines: ['MR','M4'], isHub: true,  district: 'Kartal' },
  { id: 'yakacik',       name: 'Yakacık',                lat: 40.8980, lng: 29.2123, lines: ['MR'],                    district: 'Kartal' },
  { id: 'pendik',        name: 'Pendik',                 lat: 40.8757, lng: 29.2345, lines: ['MR','M4'], isHub: true,  district: 'Pendik' },
  { id: 'kaynarca',      name: 'Kaynarca',               lat: 40.8690, lng: 29.2567, lines: ['MR'],                    district: 'Pendik' },
  { id: 'tersane',       name: 'Tersane',                lat: 40.8645, lng: 29.2789, lines: ['MR'],                    district: 'Pendik' },
  { id: 'gulsuyu',       name: 'Güzelyalı',              lat: 40.8600, lng: 29.2934, lines: ['MR'],                    district: 'Pendik' },
  { id: 'dolayoba',      name: 'Doğu',                   lat: 40.8556, lng: 29.3123, lines: ['MR'],                    district: 'Pendik' },
  { id: 'osmangazi',     name: 'Osmangazi',              lat: 40.8478, lng: 29.3345, lines: ['MR'],                    district: 'Tuzla' },
  { id: 'tuzla_marmaray',name: 'Tuzla',                  lat: 40.8183, lng: 29.3567, lines: ['MR'],                    district: 'Tuzla' },
  { id: 'cayirbasi',     name: 'Çayırbaşı',              lat: 40.7978, lng: 29.3712, lines: ['MR'],                    district: 'Tuzla' },
  { id: 'tepeoren',      name: 'Tepören',                lat: 40.7812, lng: 29.3934, lines: ['MR'],                    district: 'Gebze' },
  { id: 'gebze',         name: 'Gebze',                  lat: 40.7024, lng: 29.4319, lines: ['MR'], isHub: true,       district: 'Gebze' },

  // ══ M1A: YENİKAPI – ATATÜRK HAV. ══
  { id: 'aksaray',       name: 'Aksaray',                lat: 41.0104, lng: 28.9534, lines: ['M1A','T1'],              district: 'Fatih' },
  { id: 'emniyet',       name: 'Emniyet-Fatih',          lat: 41.0135, lng: 28.9456, lines: ['M1A'],                   district: 'Fatih' },
  { id: 'topkapi',       name: 'Topkapı-Ulubatlı',       lat: 41.0178, lng: 28.9303, lines: ['M1A','T1'],              district: 'Fatih' },
  { id: 'bayrampaşa',    name: 'Bayrampaşa-Maltepe',     lat: 41.0278, lng: 28.9156, lines: ['M1A'],                   district: 'Bayrampaşa' },
  { id: 'sagmalcilar',   name: 'Sağmalcılar',            lat: 41.0334, lng: 28.9034, lines: ['M1A'],                   district: 'Bayrampaşa' },
  { id: 'kirazli',       name: 'Kirazlı',                lat: 41.0398, lng: 28.8934, lines: ['M1A','M3'], isHub: true, district: 'Bağcılar' },
  { id: 'istasyon',      name: 'İstasyon',               lat: 41.0423, lng: 28.8812, lines: ['M1A'],                   district: 'Bağcılar' },
  { id: 'devlet_yolu',   name: 'Devlet Yolu',            lat: 41.0434, lng: 28.8712, lines: ['M1A'],                   district: 'Bağcılar' },
  { id: 'bagcilar',      name: 'Bağcılar',               lat: 41.0345, lng: 28.8556, lines: ['M1A','T1'],              district: 'Bağcılar' },
  { id: 'guneshali',     name: 'Güneşli-Bahariye',       lat: 41.0289, lng: 28.8412, lines: ['M1A'],                   district: 'Bağcılar' },
  { id: 'esenler',       name: 'Esenler',                lat: 41.0256, lng: 28.8267, lines: ['M1A'],                   district: 'Esenler' },
  { id: 'menderes',      name: 'Menderes',               lat: 41.0178, lng: 28.8156, lines: ['M1A'],                   district: 'Bağcılar' },
  { id: 'ucyuzlu',       name: 'Üçyüzlü',               lat: 41.0112, lng: 28.8034, lines: ['M1A'],                   district: 'Bağcılar' },
  { id: 'baskent',       name: 'Başkentevleri',          lat: 41.0056, lng: 28.7934, lines: ['M1A'],                   district: 'Küçükçekmece' },
  { id: 'ataturk_hav',   name: 'Atatürk Hav. (Tarihi)', lat: 40.9769, lng: 28.8156, lines: ['M1A'],                   district: 'Bakırköy' },

  // ══ M1B: YENİKAPI – KIRAZLI (uzantı hattı) ══
  // M1A ile ortak güzergah, kirazli'ya kadar

  // ══ M2: YENİKAPI – HACIOSMAN ══
  { id: 'vezneciler',    name: 'Vezneciler',             lat: 41.0163, lng: 28.9596, lines: ['M2'],                    district: 'Fatih' },
  { id: 'haskoy',        name: 'Şişhane',                lat: 41.0286, lng: 28.9742, lines: ['M2'],                    district: 'Beyoğlu' },
  { id: 'taksim',        name: 'Taksim',                 lat: 41.0369, lng: 28.9850, lines: ['M2','F1'], isHub: true,  district: 'Beyoğlu' },
  { id: 'osmanbey',      name: 'Osmanbey',               lat: 41.0489, lng: 28.9878, lines: ['M2'],                    district: 'Şişli' },
  { id: 'mecidiyekoy',   name: 'Mecidiyeköy',            lat: 41.0664, lng: 28.9937, lines: ['M2','M7'], isHub: true,  district: 'Şişli' },
  { id: 'gayrettepe',    name: 'Gayrettepe',             lat: 41.0705, lng: 28.9989, lines: ['M2','M11'], isHub: true, district: 'Beşiktaş' },
  { id: 'levent',        name: 'Levent',                 lat: 41.0784, lng: 29.0123, lines: ['M2'],                    district: 'Beşiktaş' },
  { id: 'levent4',       name: '4. Levent',              lat: 41.0856, lng: 29.0134, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'sanayi',        name: 'Sanayi',                 lat: 41.0912, lng: 29.0167, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'maslak',        name: 'Maslak',                 lat: 41.0982, lng: 29.0183, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'darussafaka',   name: 'Darüşşafaka',            lat: 41.1012, lng: 29.0198, lines: ['M2'],                    district: 'Sarıyer' },
  { id: 'haciosman',     name: 'Hacıosman',              lat: 41.1076, lng: 29.0325, lines: ['M2'],                    district: 'Sarıyer' },

  // ══ M3: KIRAZLI – HADİMKÖY ══
  { id: 'olimpiyatkoy',  name: 'Olimpiyatköy',           lat: 41.0556, lng: 28.8234, lines: ['M3'],                    district: 'Bağcılar' },
  { id: 'baskent2',      name: 'Başak Konutları',        lat: 41.0612, lng: 28.8012, lines: ['M3'],                    district: 'Başakşehir' },
  { id: 'siteler',       name: 'Siteler',                lat: 41.0667, lng: 28.7856, lines: ['M3'],                    district: 'Başakşehir' },
  { id: 'ikitelli_osb',  name: 'İkitelli-OSB',           lat: 41.0723, lng: 28.7712, lines: ['M3'],                    district: 'Küçükçekmece' },
  { id: 'tuyap',         name: 'TÜYAP',                  lat: 41.0756, lng: 28.7456, lines: ['M3'],                    district: 'Büyükçekmece' },
  { id: 'cevre',         name: 'Çevre',                  lat: 41.0789, lng: 28.7123, lines: ['M3'],                    district: 'Büyükçekmece' },
  { id: 'olimpiyat',     name: 'Olimpiyat / Başakşehir', lat: 41.0823, lng: 28.6789, lines: ['M3'],                    district: 'Başakşehir' },
  { id: 'hadimkoy',      name: 'Hadımköy',               lat: 41.0842, lng: 28.5234, lines: ['M3'], isHub: true,       district: 'Arnavutköy' },

  // ══ M4: KADIKOY – SABIHA GÖKÇEN ══
  { id: 'kadikoy',       name: 'Kadıköy',                lat: 40.9905, lng: 29.0228, lines: ['M4','MR'], isHub: true,  district: 'Kadıköy' },
  { id: 'goztepe',       name: 'Göztepe',                lat: 40.9735, lng: 29.0604, lines: ['M4'],                    district: 'Kadıköy' },
  { id: 'yenisahra',     name: 'Yenisahra',              lat: 40.9698, lng: 29.0723, lines: ['M4'],                    district: 'Ataşehir' },
  { id: 'icerenkoy',     name: 'İçerenköy',              lat: 40.9645, lng: 29.0867, lines: ['M4'],                    district: 'Ataşehir' },
  { id: 'atasehir',      name: 'Ataşehir',               lat: 40.9589, lng: 29.1012, lines: ['M4'],                    district: 'Ataşehir' },
  { id: 'kayisdagi',     name: 'Kayışdağı',              lat: 40.9534, lng: 29.1156, lines: ['M4'],                    district: 'Ataşehir' },
  { id: 'es_yenidogan',  name: 'Esenkent',               lat: 40.9456, lng: 29.1345, lines: ['M4'],                    district: 'Sancaktepe' },
  { id: 'dumlupinar',    name: 'Dumlupınar',             lat: 40.9378, lng: 29.1534, lines: ['M4'],                    district: 'Sancaktepe' },
  { id: 'brandium',      name: 'Brandium',               lat: 40.9301, lng: 29.1723, lines: ['M4'],                    district: 'Sancaktepe' },
  { id: 'necip_fazil',   name: 'Necip Fazıl',            lat: 40.9223, lng: 29.1912, lines: ['M4'],                    district: 'Sancaktepe' },
  { id: 'sarigazi',      name: 'Sarıgazi',               lat: 40.9145, lng: 29.2101, lines: ['M4'],                    district: 'Sancaktepe' },
  { id: 'sancaktepe',    name: 'Sancaktepe',             lat: 40.9067, lng: 29.2345, lines: ['M4'], isHub: true,       district: 'Sancaktepe' },
  { id: 'sabiha',        name: 'Sabiha Gökçen Hav.',     lat: 40.8983, lng: 29.3093, lines: ['M4'], isHub: true,       district: 'Pendik' },

  // ══ M5: ÜSKÜDAR – ÇEKMEKÖY ══
  { id: 'fistikagaci',   name: 'Fıstıkağacı',            lat: 41.0267, lng: 29.0212, lines: ['M5'],                    district: 'Üsküdar' },
  { id: 'baglarbaşi',    name: 'Bağlarbaşı',             lat: 41.0289, lng: 29.0345, lines: ['M5'],                    district: 'Üsküdar' },
  { id: 'altunizade',    name: 'Altunizade',             lat: 41.0312, lng: 29.0478, lines: ['M5'],                    district: 'Üsküdar' },
  { id: 'kisikli',       name: 'Kısıklı',                lat: 41.0367, lng: 29.0634, lines: ['M5'],                    district: 'Üsküdar' },
  { id: 'bulgurlu',      name: 'Bulgurlu',               lat: 41.0423, lng: 29.0789, lines: ['M5'],                    district: 'Üsküdar' },
  { id: 'uskudar_mah',   name: 'Ümraniye',               lat: 41.0238, lng: 29.1183, lines: ['M5'],                    district: 'Ümraniye' },
  { id: 'parseller',     name: 'Parseller',              lat: 41.0312, lng: 29.1289, lines: ['M5'],                    district: 'Ümraniye' },
  { id: 'yunus',         name: 'Yunus',                  lat: 41.0378, lng: 29.1412, lines: ['M5'],                    district: 'Ümraniye' },
  { id: 'necatibey',     name: 'Necatibey',              lat: 41.0445, lng: 29.1523, lines: ['M5'],                    district: 'Ümraniye' },
  { id: 'mehmet_ak',     name: 'Mehmet Akif',            lat: 41.0512, lng: 29.1634, lines: ['M5'],                    district: 'Çekmeköy' },
  { id: 'tasdelen',      name: 'Taşdelen',               lat: 41.0578, lng: 29.1745, lines: ['M5'],                    district: 'Çekmeköy' },
  { id: 'cekmekoy',      name: 'Çekmeköy',               lat: 41.0645, lng: 29.1856, lines: ['M5'],                    district: 'Çekmeköy' },

  // ══ M6: LEVENT – BOĞAZIÇI ÜNİV. ══
  { id: 'bogazici_hisari',name: 'Boğaziçi Üniv.-Hisarüstü', lat: 41.0834, lng: 29.0534, lines: ['M6'],               district: 'Sarıyer' },

  // ══ M7: MAHMUTBEY – KABATAŞ ══
  { id: 'mahmutbey',     name: 'Mahmutbey',              lat: 41.0542, lng: 28.7934, lines: ['M7','M3'], isHub: true,  district: 'Bağcılar' },
  { id: 'bağcılar_m7',   name: 'Bağcılar Meydan',        lat: 41.0445, lng: 28.8156, lines: ['M7'],                   district: 'Bağcılar' },
  { id: 'kirazli_m7',    name: 'Kirazlı (M7)',           lat: 41.0398, lng: 28.8312, lines: ['M7'],                   district: 'Bağcılar' },
  { id: 'bakirkoy_m7',   name: 'Bakırköy Sahil',         lat: 40.9934, lng: 28.8756, lines: ['M7'],                   district: 'Bakırköy' },
  { id: 'basaksehir_m7', name: 'Başakşehir',             lat: 41.0623, lng: 28.8034, lines: ['M7'],                   district: 'Başakşehir' },
  { id: 'ikitelli',      name: 'İkitelli / MASKO',        lat: 41.0678, lng: 28.7912, lines: ['M7','M3'], isHub: true, district: 'Küçükçekmece' },
  { id: 'yenibosna',     name: 'Yenibosna',              lat: 40.9981, lng: 28.8234, lines: ['M7','M1A'],              district: 'Bahçelievler' },
  { id: 'sefakoy',       name: 'Sefaköy',                lat: 41.0056, lng: 28.8434, lines: ['M7'],                   district: 'Küçükçekmece' },
  { id: 'inkılap',       name: 'İnkılap',                lat: 41.0134, lng: 28.8623, lines: ['M7'],                   district: 'Bağcılar' },
  { id: 'atakoy_m7',     name: 'Ataköy',                 lat: 40.9912, lng: 28.8678, lines: ['M7'],                   district: 'Bakırköy' },
  { id: 'zeytinburnu_m7',name: 'Zeytinburnu',             lat: 41.0021, lng: 28.9003, lines: ['M7','T1'],              district: 'Zeytinburnu' },
  { id: 'alibeykoy',     name: 'Alibeyköy',              lat: 41.0567, lng: 28.9423, lines: ['M7'],                   district: 'Eyüpsultan' },
  { id: 'eyup',          name: 'Eyüp',                   lat: 41.0489, lng: 28.9345, lines: ['M7'],                   district: 'Eyüpsultan' },
  { id: 'sutluce',       name: 'Sütlüce',                lat: 41.0423, lng: 28.9487, lines: ['M7'],                   district: 'Beyoğlu' },
  { id: 'haskoy',        name: 'Halıcıoğlu',             lat: 41.0356, lng: 29.0012, lines: ['M7'],                   district: 'Beyoğlu' },
  { id: 'kasimpasa',     name: 'Kasımpaşa',              lat: 41.0323, lng: 29.0023, lines: ['M7'],                   district: 'Beyoğlu' },
  { id: 'pirpasa',       name: 'Pir Paşa',               lat: 41.0301, lng: 28.9978, lines: ['M7'],                   district: 'Beyoğlu' },
  { id: 'fulya',         name: 'Fulya',                  lat: 41.0530, lng: 28.9987, lines: ['M7'],                   district: 'Şişli' },
  { id: 'kabatas',       name: 'Kabataş',                lat: 41.0319, lng: 29.0047, lines: ['M7','F1'], isHub: true, district: 'Beşiktaş' },

  // ══ M8: BOSTANCI – PARSELLER ══
  { id: 'atasehir_m8',   name: 'Ataşehir Kuzey',         lat: 40.9878, lng: 29.1023, lines: ['M8'],                   district: 'Ataşehir' },
  { id: 'kyb_m8',        name: 'Küçükbakkalköy',         lat: 40.9789, lng: 29.1156, lines: ['M8'],                   district: 'Ataşehir' },

  // ══ M9: ATAKÖY – İKİTELLİ (İnşaat) ══
  { id: 'atakoy_m9',     name: 'Ataköy-Şirinevler (M9)', lat: 40.9876, lng: 28.8712, lines: ['M9'],                   district: 'Bakırköy' },
  { id: 'basibuyuk',     name: 'Başıbüyük',              lat: 41.0145, lng: 28.8267, lines: ['M9'],                   district: 'Maltepe' },
  { id: 'ikitelli_m9',   name: 'İkitelli OSB (M9)',      lat: 41.0612, lng: 28.7823, lines: ['M9'],                   district: 'Küçükçekmece' },

  // ══ M11: GAYRETTEPE – İST. HAVALİMANI ══
  { id: 'ist_airport',   name: 'İstanbul Havalimanı',    lat: 41.2727, lng: 28.7519, lines: ['M11'], isHub: true,     district: 'Arnavutköy' },
  { id: 'kag_m11',       name: 'Kağıthane',              lat: 41.0845, lng: 28.9789, lines: ['M11'],                  district: 'Kağıthane' },
  { id: 'hasdal',        name: 'Hasdal',                 lat: 41.1123, lng: 28.9456, lines: ['M11'],                  district: 'Eyüpsultan' },
  { id: 'bolahenk',      name: 'Bolağan',                lat: 41.1345, lng: 28.9123, lines: ['M11'],                  district: 'Eyüpsultan' },
  { id: 'arnavutkoy_m11',name: 'Arnavutköy',             lat: 41.1823, lng: 28.8456, lines: ['M11'],                  district: 'Arnavutköy' },
  { id: 'ispartakule',   name: 'İspartakule',            lat: 41.0923, lng: 28.7456, lines: ['M11','M3'], isHub: true,district: 'Arnavutköy' },

  // ══ T1: KABATAŞ – BAĞCILAR ══
  { id: 'kabatas_t',     name: 'Kabataş (T1)',           lat: 41.0305, lng: 29.0056, lines: ['T1'],                   district: 'Beşiktaş' },
  { id: 'findikli',      name: 'Fındıklı',               lat: 41.0278, lng: 29.0012, lines: ['T1'],                   district: 'Beyoğlu' },
  { id: 'tophane',       name: 'Tophane',                lat: 41.0245, lng: 28.9978, lines: ['T1'],                   district: 'Beyoğlu' },
  { id: 'karakoy',       name: 'Karaköy',                lat: 41.0223, lng: 28.9745, lines: ['T1'],                   district: 'Beyoğlu' },
  { id: 'eminonu',       name: 'Eminönü',                lat: 41.0166, lng: 28.9700, lines: ['T1'],                   district: 'Fatih' },
  { id: 'sirkeci_t',     name: 'Sirkeci (T1)',           lat: 41.0178, lng: 28.9745, lines: ['T1'],                   district: 'Fatih' },
  { id: 'gulhane',       name: 'Gülhane',                lat: 41.0134, lng: 28.9801, lines: ['T1'],                   district: 'Fatih' },
  { id: 'sultanahmet',   name: 'Sultanahmet',            lat: 41.0054, lng: 28.9768, lines: ['T1'],                   district: 'Fatih' },
  { id: 'beyazit',       name: 'Beyazıt-Kapalıçarşı',   lat: 41.0101, lng: 28.9656, lines: ['T1'],                   district: 'Fatih' },
  { id: 'laleli',        name: 'Laleli-Üniversite',      lat: 41.0145, lng: 28.9589, lines: ['T1'],                   district: 'Fatih' },
  { id: 'yusufpasa',     name: 'Yusufpaşa',              lat: 41.0167, lng: 28.9512, lines: ['T1'],                   district: 'Fatih' },
  { id: 'findikzade',    name: 'Fındıkzade',             lat: 41.0189, lng: 28.9423, lines: ['T1'],                   district: 'Fatih' },
  { id: 'haseki',        name: 'Haseki',                 lat: 41.0212, lng: 28.9345, lines: ['T1'],                   district: 'Fatih' },
  { id: 'vezneciler_t',  name: 'Vezneciler (T1)',        lat: 41.0145, lng: 28.9534, lines: ['T1'],                   district: 'Fatih' },
  { id: 'sarachane',     name: 'Saraçhane',              lat: 41.0223, lng: 28.9412, lines: ['T1'],                   district: 'Fatih' },
  { id: 'horhor',        name: 'Horhor',                 lat: 41.0234, lng: 28.9289, lines: ['T1'],                   district: 'Fatih' },
  { id: 'sehremini',     name: 'Şehremini',              lat: 41.0134, lng: 28.9289, lines: ['T1'],                   district: 'Fatih' },
  { id: 'mimarsinan',    name: 'Mimar Sinan',            lat: 41.0112, lng: 28.9189, lines: ['T1'],                   district: 'Fatih' },
  { id: 'zeytinburnu_t', name: 'Zeytinburnu (T1)',       lat: 41.0021, lng: 28.9003, lines: ['T1'],                   district: 'Zeytinburnu' },

  // ══ T3: KADIKOY – MODA ══
  { id: 'moda',          name: 'Moda',                   lat: 40.9823, lng: 29.0201, lines: ['T3'],                   district: 'Kadıköy' },
  { id: 'kadikoy_t3',    name: 'Kadıköy (T3)',           lat: 40.9905, lng: 29.0156, lines: ['T3'],                   district: 'Kadıköy' },

  // ══ T4: TOPKAPI – METROKENT ══
  { id: 'topkapi_t4',    name: 'Topkapı (T4)',           lat: 41.0178, lng: 28.9303, lines: ['T4'],                   district: 'Fatih' },
  { id: 'sultanciftligi',name: 'Sultançiftliği',          lat: 41.0534, lng: 28.8789, lines: ['T4'],                   district: 'Bağcılar' },
  { id: 'metrokent',     name: 'Metrokent',              lat: 41.0645, lng: 28.8545, lines: ['T4'],                   district: 'Bağcılar' },

  // ══ T5: ALİBEYKÖY – EMINÖNÜ ══
  { id: 'alibeykoy_t5',  name: 'Alibeyköy (T5)',         lat: 41.0567, lng: 28.9423, lines: ['T5'],                   district: 'Eyüpsultan' },
  { id: 'bayrampasa_t5', name: 'Bayrampaşa (T5)',        lat: 41.0389, lng: 28.9167, lines: ['T5'],                   district: 'Bayrampaşa' },
  { id: 'eminonu_t5',    name: 'Eminönü (T5)',           lat: 41.0166, lng: 28.9700, lines: ['T5'],                   district: 'Fatih' },

  // ══ F1: KABATAŞ – TAKSİM ══
  // kabatas ve taksim yukarıda mevcut

  // ══ F2: TAKSİM – TÜNEL ══
  { id: 'tunel',         name: 'Tünel',                  lat: 41.0273, lng: 28.9745, lines: ['F2'],                   district: 'Beyoğlu' },

  // ══ F4: KADİKÖY – MODA (Nostaljik Tramvay) ══

  // ══ K1: MAÇKA – TAKŞİYAR (Teleferik) ══
  { id: 'macka',         name: 'Maçka',                  lat: 41.0456, lng: 29.0034, lines: ['K1'],                   district: 'Beşiktaş' },
  { id: 'taskisla',      name: 'Taşkışla',               lat: 41.0423, lng: 29.0012, lines: ['K1'],                   district: 'Beşiktaş' },

  // ══ K2: EYÜPSİYAH – PİYER LOTİ ══
  { id: 'eyup_k2',       name: 'Eyüp (Teleferik)',       lat: 41.0489, lng: 28.9345, lines: ['K2'],                   district: 'Eyüpsultan' },
  { id: 'piyerloti',     name: 'Pierre Loti',            lat: 41.0534, lng: 28.9267, lines: ['K2'],                   district: 'Eyüpsultan' },

  // ══ SUBURBAN (Banliyö – Halkali-Gebze dışında) ══
  { id: 'sirkeci_sb',    name: 'Sirkeci (Banliyö)',      lat: 41.0166, lng: 28.9758, lines: ['SB'],                   district: 'Fatih' },
  { id: 'kabatas_sb',    name: 'Sarayburnu',             lat: 41.0195, lng: 28.9789, lines: ['SB'],                   district: 'Fatih' },

  // ══ HAVARAY (Monorail – Proje) ══
  { id: 'levent_havaray',name: '4.Levent (Havaray)',     lat: 41.0856, lng: 29.0134, lines: ['HR1'],                  district: 'Sarıyer' },
  { id: 'levazi',        name: 'Levazım',                lat: 41.0712, lng: 29.0045, lines: ['HR1'],                  district: 'Beşiktaş' },

];

// ─── LINES ────────────────────────────────────────────────────────────────────
export const LINES: Line[] = [
  // ── Marmaray ──
  {
    id: 'MR', name: 'Marmaray – Halkalı↔Gebze', shortName: 'MR',
    type: 'marmaray', status: 'active', color: '#0072BC', yearOpen: 2013,
    stations: ['halkali','kucukcekmece','mustafakemalpasa','florya','yesilkoy','yesilkoy2','bakirkoy','bakirkoyzh','yenimahalle','kazlicesme','yenikapi','sirkeci','uskudar','ayrlik','sogutlucesme','bostanci','kucukyali','idealtepe','sehitkamil','maltepe','cevizli','atalar','kartal','yakacik','pendik','kaynarca','tersane','gulsuyu','dolayoba','osmangazi','tuzla_marmaray','cayirbasi','tepeoren','gebze'],
  },
  // ── M1A ──
  {
    id: 'M1A', name: 'M1A Yenikapı–Atatürk Hav.', shortName: 'M1A',
    type: 'metro', status: 'active', color: '#E3000F', yearOpen: 1989,
    stations: ['yenikapi','aksaray','emniyet','topkapi','bayrampaşa','sagmalcilar','kirazli','istasyon','devlet_yolu','bagcilar','guneshali','esenler','menderes','ucyuzlu','baskent','ataturk_hav'],
  },
  // ── M2 ──
  {
    id: 'M2', name: 'M2 Yenikapı–Hacıosman', shortName: 'M2',
    type: 'metro', status: 'active', color: '#F5A623', yearOpen: 2000,
    stations: ['yenikapi','vezneciler','haskoy','taksim','osmanbey','mecidiyekoy','gayrettepe','levent','levent4','sanayi','maslak','darussafaka','haciosman'],
  },
  // ── M3 ──
  {
    id: 'M3', name: 'M3 Kirazlı–Olimpiyat', shortName: 'M3',
    type: 'metro', status: 'active', color: '#7B2D8B', yearOpen: 2013,
    stations: ['kirazli','olimpiyatkoy','baskent2','siteler','ikitelli_osb','tuyap','cevre','olimpiyat','hadimkoy'],
  },
  // ── M4 ──
  {
    id: 'M4', name: 'M4 Kadıköy–Sabiha Gökçen', shortName: 'M4',
    type: 'metro', status: 'active', color: '#F7941D', yearOpen: 2012,
    stations: ['kadikoy','ayrlik','goztepe','yenisahra','icerenkoy','atasehir','kayisdagi','es_yenidogan','dumlupinar','brandium','necip_fazil','sarigazi','sancaktepe','sabiha'],
  },
  // ── M5 ──
  {
    id: 'M5', name: 'M5 Üsküdar–Çekmeköy', shortName: 'M5',
    type: 'metro', status: 'active', color: '#009A44', yearOpen: 2017,
    stations: ['uskudar','fistikagaci','baglarbaşi','altunizade','kisikli','bulgurlu','uskudar_mah','parseller','yunus','necatibey','mehmet_ak','tasdelen','cekmekoy'],
  },
  // ── M6 ──
  {
    id: 'M6', name: 'M6 Levent–Boğaziçi Üni.', shortName: 'M6',
    type: 'metro', status: 'active', color: '#009DDC', yearOpen: 2015,
    stations: ['levent4','bogazici_hisari'],
  },
  // ── M7 ──
  {
    id: 'M7', name: 'M7 Mahmutbey–Kabataş', shortName: 'M7',
    type: 'metro', status: 'active', color: '#EF4444', yearOpen: 2020,
    stations: ['mahmutbey','basaksehir_m7','ikitelli','sefakoy','yenibosna','inkılap','atakoy_m7','zeytinburnu_m7','bagcilar','bağcılar_m7','kirazli_m7','bakirkoy_m7','alibeykoy','eyup','sutluce','haskoy','kasimpasa','pirpasa','fulya','mecidiyekoy','kabatas'],
  },
  // ── M8 (İnşaat) ──
  {
    id: 'M8', name: 'M8 Bostancı–Parseller', shortName: 'M8',
    type: 'metro', status: 'construction', color: '#8B5CF6', yearOpen: 2027,
    stations: ['bostanci','atasehir_m8','kyb_m8','parseller'],
  },
  // ── M9 (İnşaat) ──
  {
    id: 'M9', name: 'M9 Ataköy–İkitelli', shortName: 'M9',
    type: 'metro', status: 'construction', color: '#64B5F6', yearOpen: 2028,
    stations: ['atakoy_m9','basibuyuk','ikitelli_m9'],
  },
  // ── M11 ──
  {
    id: 'M11', name: 'M11 Gayrettepe–İst. Hav.', shortName: 'M11',
    type: 'metro', status: 'active', color: '#FF6B35', yearOpen: 2023,
    stations: ['gayrettepe','kag_m11','hasdal','bolahenk','arnavutkoy_m11','ispartakule','ist_airport'],
  },
  // ── T1 ──
  {
    id: 'T1', name: 'T1 Kabataş–Bağcılar', shortName: 'T1',
    type: 'tram', status: 'active', color: '#4CAF50', yearOpen: 1992,
    stations: ['kabatas_t','findikli','tophane','karakoy','eminonu','sirkeci_t','gulhane','sultanahmet','beyazit','laleli','yusufpasa','findikzade','haseki','vezneciler_t','sarachane','horhor','sehremini','mimarsinan','aksaray','topkapi','zeytinburnu_t','bagcilar'],
  },
  // ── T3 ──
  {
    id: 'T3', name: 'T3 Kadıköy–Moda', shortName: 'T3',
    type: 'tram', status: 'active', color: '#E91E63', yearOpen: 2010,
    stations: ['kadikoy_t3','moda'],
  },
  // ── T4 ──
  {
    id: 'T4', name: 'T4 Topkapı–Metrokent', shortName: 'T4',
    type: 'tram', status: 'active', color: '#FF9800', yearOpen: 2007,
    stations: ['topkapi_t4','sultanciftligi','metrokent'],
  },
  // ── T5 ──
  {
    id: 'T5', name: 'T5 Alibeyköy–Eminönü', shortName: 'T5',
    type: 'tram', status: 'active', color: '#795548', yearOpen: 2020,
    stations: ['alibeykoy_t5','bayrampasa_t5','eminonu_t5'],
  },
  // ── F1 ──
  {
    id: 'F1', name: 'F1 Kabataş–Taksim', shortName: 'F1',
    type: 'funicular', status: 'active', color: '#9C27B0', yearOpen: 2006,
    stations: ['kabatas','taksim'],
  },
  // ── F2 (Nostaljik Tünel) ──
  {
    id: 'F2', name: 'F2 Taksim–Tünel', shortName: 'F2',
    type: 'funicular', status: 'active', color: '#795548', yearOpen: 1875,
    stations: ['taksim','tunel'],
  },
  // ── K1 (Maçka Teleferik) ──
  {
    id: 'K1', name: 'K1 Maçka Teleferik', shortName: 'K1',
    type: 'cable', status: 'active', color: '#00BCD4', yearOpen: 2014,
    stations: ['macka','taskisla'],
  },
  // ── K2 (Pierre Loti Teleferik) ──
  {
    id: 'K2', name: 'K2 Eyüp–Pierre Loti', shortName: 'K2',
    type: 'cable', status: 'active', color: '#009688', yearOpen: 2005,
    stations: ['eyup_k2','piyerloti'],
  },
];

// ─── CONNECTIONS ──────────────────────────────────────────────────────────────
export const CONNECTIONS: Connection[] = [
  // Marmaray (Halkalı–Gebze)
  { from:'halkali',        to:'kucukcekmece',   line:'MR', minutes:4  },
  { from:'kucukcekmece',   to:'mustafakemalpasa',line:'MR', minutes:3  },
  { from:'mustafakemalpasa',to:'florya',         line:'MR', minutes:5  },
  { from:'florya',         to:'yesilkoy',        line:'MR', minutes:3  },
  { from:'yesilkoy',       to:'yesilkoy2',       line:'MR', minutes:3  },
  { from:'yesilkoy2',      to:'bakirkoy',        line:'MR', minutes:4  },
  { from:'bakirkoy',       to:'bakirkoyzh',      line:'MR', minutes:2  },
  { from:'bakirkoyzh',     to:'yenimahalle',     line:'MR', minutes:4  },
  { from:'yenimahalle',    to:'kazlicesme',      line:'MR', minutes:3  },
  { from:'kazlicesme',     to:'yenikapi',        line:'MR', minutes:4  },
  { from:'yenikapi',       to:'sirkeci',         line:'MR', minutes:4  },
  { from:'sirkeci',        to:'uskudar',         line:'MR', minutes:6  },
  { from:'uskudar',        to:'ayrlik',          line:'MR', minutes:4  },
  { from:'ayrlik',         to:'sogutlucesme',    line:'MR', minutes:5  },
  { from:'sogutlucesme',   to:'bostanci',        line:'MR', minutes:6  },
  { from:'bostanci',       to:'kucukyali',       line:'MR', minutes:4  },
  { from:'kucukyali',      to:'idealtepe',       line:'MR', minutes:3  },
  { from:'idealtepe',      to:'sehitkamil',      line:'MR', minutes:3  },
  { from:'sehitkamil',     to:'maltepe',         line:'MR', minutes:3  },
  { from:'maltepe',        to:'cevizli',         line:'MR', minutes:3  },
  { from:'cevizli',        to:'atalar',          line:'MR', minutes:3  },
  { from:'atalar',         to:'kartal',          line:'MR', minutes:4  },
  { from:'kartal',         to:'yakacik',         line:'MR', minutes:3  },
  { from:'yakacik',        to:'pendik',          line:'MR', minutes:5  },
  { from:'pendik',         to:'kaynarca',        line:'MR', minutes:4  },
  { from:'kaynarca',       to:'tersane',         line:'MR', minutes:4  },
  { from:'tersane',        to:'gulsuyu',         line:'MR', minutes:3  },
  { from:'gulsuyu',        to:'dolayoba',        line:'MR', minutes:4  },
  { from:'dolayoba',       to:'osmangazi',       line:'MR', minutes:5  },
  { from:'osmangazi',      to:'tuzla_marmaray',  line:'MR', minutes:6  },
  { from:'tuzla_marmaray', to:'cayirbasi',       line:'MR', minutes:5  },
  { from:'cayirbasi',      to:'tepeoren',        line:'MR', minutes:6  },
  { from:'tepeoren',       to:'gebze',           line:'MR', minutes:12 },

  // M1A
  { from:'yenikapi',    to:'aksaray',      line:'M1A', minutes:3  },
  { from:'aksaray',     to:'emniyet',      line:'M1A', minutes:2  },
  { from:'emniyet',     to:'topkapi',      line:'M1A', minutes:2  },
  { from:'topkapi',     to:'bayrampaşa',   line:'M1A', minutes:3  },
  { from:'bayrampaşa',  to:'sagmalcilar',  line:'M1A', minutes:2  },
  { from:'sagmalcilar', to:'kirazli',      line:'M1A', minutes:3  },
  { from:'kirazli',     to:'istasyon',     line:'M1A', minutes:2  },
  { from:'istasyon',    to:'devlet_yolu',  line:'M1A', minutes:2  },
  { from:'devlet_yolu', to:'bagcilar',     line:'M1A', minutes:2  },
  { from:'bagcilar',    to:'guneshali',    line:'M1A', minutes:2  },
  { from:'guneshali',   to:'esenler',      line:'M1A', minutes:2  },
  { from:'esenler',     to:'menderes',     line:'M1A', minutes:2  },
  { from:'menderes',    to:'ucyuzlu',      line:'M1A', minutes:2  },
  { from:'ucyuzlu',     to:'baskent',      line:'M1A', minutes:2  },
  { from:'baskent',     to:'ataturk_hav',  line:'M1A', minutes:5  },

  // M2
  { from:'yenikapi',    to:'vezneciler',   line:'M2', minutes:3  },
  { from:'vezneciler',  to:'haskoy',       line:'M2', minutes:2  },
  { from:'haskoy',      to:'taksim',       line:'M2', minutes:2  },
  { from:'taksim',      to:'osmanbey',     line:'M2', minutes:3  },
  { from:'osmanbey',    to:'mecidiyekoy',  line:'M2', minutes:4  },
  { from:'mecidiyekoy', to:'gayrettepe',   line:'M2', minutes:3  },
  { from:'gayrettepe',  to:'levent',       line:'M2', minutes:4  },
  { from:'levent',      to:'levent4',      line:'M2', minutes:2  },
  { from:'levent4',     to:'sanayi',       line:'M2', minutes:2  },
  { from:'sanayi',      to:'maslak',       line:'M2', minutes:2  },
  { from:'maslak',      to:'darussafaka',  line:'M2', minutes:2  },
  { from:'darussafaka', to:'haciosman',    line:'M2', minutes:3  },

  // M3
  { from:'kirazli',     to:'olimpiyatkoy', line:'M3', minutes:3  },
  { from:'olimpiyatkoy',to:'baskent2',     line:'M3', minutes:3  },
  { from:'baskent2',    to:'siteler',      line:'M3', minutes:3  },
  { from:'siteler',     to:'ikitelli_osb', line:'M3', minutes:4  },
  { from:'ikitelli_osb',to:'tuyap',        line:'M3', minutes:4  },
  { from:'tuyap',       to:'cevre',        line:'M3', minutes:4  },
  { from:'cevre',       to:'olimpiyat',    line:'M3', minutes:5  },
  { from:'olimpiyat',   to:'hadimkoy',     line:'M3', minutes:10 },

  // M4
  { from:'kadikoy',     to:'ayrlik',       line:'M4', minutes:4  },
  { from:'ayrlik',      to:'goztepe',      line:'M4', minutes:5  },
  { from:'goztepe',     to:'yenisahra',    line:'M4', minutes:3  },
  { from:'yenisahra',   to:'icerenkoy',    line:'M4', minutes:3  },
  { from:'icerenkoy',   to:'atasehir',     line:'M4', minutes:3  },
  { from:'atasehir',    to:'kayisdagi',    line:'M4', minutes:3  },
  { from:'kayisdagi',   to:'es_yenidogan', line:'M4', minutes:4  },
  { from:'es_yenidogan',to:'dumlupinar',   line:'M4', minutes:3  },
  { from:'dumlupinar',  to:'brandium',     line:'M4', minutes:3  },
  { from:'brandium',    to:'necip_fazil',  line:'M4', minutes:3  },
  { from:'necip_fazil', to:'sarigazi',     line:'M4', minutes:4  },
  { from:'sarigazi',    to:'sancaktepe',   line:'M4', minutes:4  },
  { from:'sancaktepe',  to:'sabiha',       line:'M4', minutes:15 },

  // M5
  { from:'uskudar',     to:'fistikagaci',  line:'M5', minutes:3  },
  { from:'fistikagaci', to:'baglarbaşi',   line:'M5', minutes:2  },
  { from:'baglarbaşi',  to:'altunizade',   line:'M5', minutes:2  },
  { from:'altunizade',  to:'kisikli',      line:'M5', minutes:3  },
  { from:'kisikli',     to:'bulgurlu',     line:'M5', minutes:3  },
  { from:'bulgurlu',    to:'uskudar_mah',  line:'M5', minutes:5  },
  { from:'uskudar_mah', to:'parseller',    line:'M5', minutes:3  },
  { from:'parseller',   to:'yunus',        line:'M5', minutes:3  },
  { from:'yunus',       to:'necatibey',    line:'M5', minutes:3  },
  { from:'necatibey',   to:'mehmet_ak',    line:'M5', minutes:3  },
  { from:'mehmet_ak',   to:'tasdelen',     line:'M5', minutes:3  },
  { from:'tasdelen',    to:'cekmekoy',     line:'M5', minutes:4  },

  // M6
  { from:'levent4',     to:'bogazici_hisari', line:'M6', minutes:4 },

  // M7
  { from:'mahmutbey',   to:'basaksehir_m7', line:'M7', minutes:5  },
  { from:'basaksehir_m7',to:'ikitelli',     line:'M7', minutes:5  },
  { from:'ikitelli',    to:'sefakoy',       line:'M7', minutes:4  },
  { from:'sefakoy',     to:'yenibosna',     line:'M7', minutes:3  },
  { from:'yenibosna',   to:'inkılap',       line:'M7', minutes:3  },
  { from:'inkılap',     to:'atakoy_m7',     line:'M7', minutes:3  },
  { from:'atakoy_m7',   to:'zeytinburnu_m7',line:'M7', minutes:3  },
  { from:'zeytinburnu_m7',to:'bagcilar',    line:'M7', minutes:4  },
  { from:'bagcilar',    to:'bağcılar_m7',   line:'M7', minutes:3  },
  { from:'bağcılar_m7', to:'kirazli_m7',    line:'M7', minutes:3  },
  { from:'kirazli_m7',  to:'bakirkoy_m7',   line:'M7', minutes:4  },
  { from:'mecidiyekoy', to:'alibeykoy',     line:'M7', minutes:8  },
  { from:'alibeykoy',   to:'eyup',          line:'M7', minutes:4  },
  { from:'eyup',        to:'sutluce',       line:'M7', minutes:3  },
  { from:'sutluce',     to:'haskoy',        line:'M7', minutes:3  },
  { from:'haskoy',      to:'kasimpasa',     line:'M7', minutes:2  },
  { from:'kasimpasa',   to:'pirpasa',       line:'M7', minutes:2  },
  { from:'pirpasa',     to:'fulya',         line:'M7', minutes:4  },
  { from:'fulya',       to:'mecidiyekoy',   line:'M7', minutes:3  },
  { from:'mecidiyekoy', to:'kabatas',       line:'M7', minutes:8  },

  // M8 (İnşaat)
  { from:'bostanci',    to:'atasehir_m8',   line:'M8', minutes:8  },
  { from:'atasehir_m8', to:'kyb_m8',        line:'M8', minutes:5  },
  { from:'kyb_m8',      to:'parseller',     line:'M8', minutes:5  },

  // M9 (İnşaat)
  { from:'atakoy_m9',   to:'basibuyuk',     line:'M9', minutes:10 },
  { from:'basibuyuk',   to:'ikitelli_m9',   line:'M9', minutes:12 },

  // M11
  { from:'gayrettepe',  to:'kag_m11',       line:'M11', minutes:6  },
  { from:'kag_m11',     to:'hasdal',        line:'M11', minutes:6  },
  { from:'hasdal',      to:'bolahenk',      line:'M11', minutes:6  },
  { from:'bolahenk',    to:'arnavutkoy_m11',line:'M11', minutes:7  },
  { from:'arnavutkoy_m11',to:'ispartakule', line:'M11', minutes:6  },
  { from:'ispartakule', to:'ist_airport',   line:'M11', minutes:22 },

  // T1
  { from:'kabatas_t',   to:'findikli',      line:'T1', minutes:2  },
  { from:'findikli',    to:'tophane',       line:'T1', minutes:2  },
  { from:'tophane',     to:'karakoy',       line:'T1', minutes:2  },
  { from:'karakoy',     to:'eminonu',       line:'T1', minutes:2  },
  { from:'eminonu',     to:'sirkeci_t',     line:'T1', minutes:2  },
  { from:'sirkeci_t',   to:'gulhane',       line:'T1', minutes:2  },
  { from:'gulhane',     to:'sultanahmet',   line:'T1', minutes:2  },
  { from:'sultanahmet', to:'beyazit',       line:'T1', minutes:2  },
  { from:'beyazit',     to:'laleli',        line:'T1', minutes:2  },
  { from:'laleli',      to:'yusufpasa',     line:'T1', minutes:2  },
  { from:'yusufpasa',   to:'findikzade',    line:'T1', minutes:2  },
  { from:'findikzade',  to:'haseki',        line:'T1', minutes:2  },
  { from:'haseki',      to:'vezneciler_t',  line:'T1', minutes:2  },
  { from:'vezneciler_t',to:'sarachane',     line:'T1', minutes:2  },
  { from:'sarachane',   to:'horhor',        line:'T1', minutes:2  },
  { from:'horhor',      to:'sehremini',     line:'T1', minutes:2  },
  { from:'sehremini',   to:'mimarsinan',    line:'T1', minutes:2  },
  { from:'mimarsinan',  to:'aksaray',       line:'T1', minutes:2  },
  { from:'aksaray',     to:'topkapi',       line:'T1', minutes:3  },
  { from:'topkapi',     to:'zeytinburnu_t', line:'T1', minutes:5  },
  { from:'zeytinburnu_t',to:'bagcilar',     line:'T1', minutes:8  },

  // T3
  { from:'kadikoy_t3',  to:'moda',          line:'T3', minutes:5  },

  // T4
  { from:'topkapi_t4',  to:'sultanciftligi',line:'T4', minutes:10 },
  { from:'sultanciftligi',to:'metrokent',   line:'T4', minutes:5  },

  // T5
  { from:'alibeykoy_t5',to:'bayrampasa_t5', line:'T5', minutes:8  },
  { from:'bayrampasa_t5',to:'eminonu_t5',   line:'T5', minutes:10 },

  // F1
  { from:'kabatas',     to:'taksim',        line:'F1', minutes:3  },

  // F2
  { from:'taksim',      to:'tunel',         line:'F2', minutes:3  },

  // K1
  { from:'macka',       to:'taskisla',      line:'K1', minutes:3  },

  // K2
  { from:'eyup_k2',     to:'piyerloti',     line:'K2', minutes:5  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────
export const STATION_MAP = Object.fromEntries(STATIONS.map(s => [s.id, s]));
export const LINE_MAP    = Object.fromEntries(LINES.map(l => [l.id, l]));

export function getLineColor(id: string) { return LINE_MAP[id]?.color ?? '#888'; }

export function getMockArrivals(stationId: string) {
  const station = STATION_MAP[stationId];
  if (!station) return [];
  return station.lines
    .map(lid => LINE_MAP[lid])
    .filter(Boolean)
    .filter(l => l!.status === 'active')
    .flatMap(l => {
      const last = STATION_MAP[l!.stations[l!.stations.length - 1]];
      const m1 = 1 + Math.floor(Math.random() * 7);
      const m2 = m1 + 3 + Math.floor(Math.random() * 5);
      return [
        { lineId: l!.id, minutes: m1, destination: last?.name ?? '' },
        { lineId: l!.id, minutes: m2, destination: last?.name ?? '' },
      ];
    })
    .sort((a, b) => a.minutes - b.minutes)
    .slice(0, 10);
}
