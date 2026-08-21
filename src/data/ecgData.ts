import { EcgCondition } from '../types';

export const ECG_CONDITIONS: EcgCondition[] = [
  // Row 1 - Left
  {
    id: 'normal-sinus-rhythm',
    title: 'NORMAL SİNUS RİTMİ',
    shortCode: 'NSR',
    subtitleDoc: 'Requlyar ritm, ürək döyüntüsü 60–100 vurğu/dəq, hər QRS kompleksindən əvvəl P dalğası mövcuddur.',
    category: 'sinus',
    column: 'left',
    row: 1,
    headerColorTheme: 'blue',
    keyFeatures: [
      'Ürək döyüntüsü: 60-100 vurğu/dəqiqə',
      'Ritm: Dəqiq requlyar R-R intervalları',
      'P dalğası: Müsbət, normal morfologiya, hər QRS-dən əvvəl',
      'PR intervalı: 0.12 - 0.20 saniyə (normal)',
      'QRS kompleksi: Dar (< 0.12 saniyə)'
    ],
    clinical: {
      rateBpm: '60–100 vurğu/dəqiqə',
      rhythmRegularity: 'Requlyar',
      pWave: 'Hər QRS kompleksindən əvvəl mövcuddur və eyni formadadır',
      prInterval: '0.12 – 0.20 san (normal keçiricilik)',
      qrsDuration: '< 0.12 san (dar, normal intraventrikulyar keçiricilik)',
      stSegment: 'İzoelektrik xətdə (yüksəlmə və ya enmə yoxdur)',
      tWave: 'Müsbət, asimmetrik və normal ölçüdə',
      clinicalSignificance: 'Sağlam ürəyin təbii fizioloji ritmi. Sinus düyününün normal fəaliyyətini göstərir.',
      emergencyAction: 'Müdaxilə tələb olunmur (Fizioloji norma).',
      isShockable: 'not-applicable'
    }
  },

  // Row 1 - Right
  {
    id: 'ventricular-tachycardia',
    title: 'MƏDƏCİK TAXİKARDİYASI (VTAX)',
    shortCode: 'VTAX',
    subtitleDoc: 'Geniş QRS kompleksi, sürətli ürək ritmi, görünən P dalğası yoxdur.',
    category: 'ventricular',
    column: 'right',
    row: 1,
    headerColorTheme: 'teal',
    keyFeatures: [
      'Ürək döyüntüsü: 100–250 vurğu/dəqiqə (çox sürətli)',
      'QRS kompleksi: Geniş (> 0.12 saniyə, bizar görünüşlü)',
      'P dalğası: Görünmür (atrioventrikulyar dissosiasiya)',
      'Təhlükə: Mədəcik fibrillyasiyasına keçmə riski yüksəkdir',
      'ACLS: Nəbzli və ya nəbzsiz olmasına görə fərqlənir'
    ],
    clinical: {
      rateBpm: '100–250 vurğu/dəqiqə (adətən 140–200)',
      rhythmRegularity: 'Requlyar və ya bir qədər qeyri-müntəzəm',
      pWave: 'Görünmür və ya QRS daxilində gizlənib (AV dissosiasiya)',
      prInterval: 'Ölçülə bilmir',
      qrsDuration: '> 0.12 san (geniş, anormal morfologiya)',
      stSegment: 'QRS ilə əks istiqamətə yönəlmiş',
      tWave: 'QRS-in əsas vektoruna əks istiqamətdə',
      clinicalSignificance: 'Həyat üçün təhlükəli aritmiya. Mədəciklərin tez yığılması səbəbindən ürək atımı kəskin azalır.',
      emergencyAction: 'TƏCİLİ: Nəbz yoxdursa -> Dərhal Defibrillyasiya və CPR! Nəbz varsa -> Amiodaron və ya Sinxron Kardioversiya.',
      isShockable: 'shockable'
    }
  },

  // Row 2 - Left
  {
    id: 'sinus-bradycardia',
    title: 'SİNUS BRADİKARDİYASI',
    shortCode: 'SB',
    subtitleDoc: 'Ürək döyüntüsü 60 vurğu/dəqdən aşağı, ritm requlyar, PQRST kompleksi normaldır.',
    category: 'sinus',
    column: 'left',
    row: 2,
    headerColorTheme: 'blue',
    keyFeatures: [
      'Ürək döyüntüsü: < 60 vurğu/dəqiqə',
      'Ritm: Requlyar',
      'PQRST kompleksi: Bütün dalğalar normal morfologiyadadır',
      'Etiologiya: İdmançılarda norma, yuxu, beta-blokatorlar, hipotiroidizm'
    ],
    clinical: {
      rateBpm: '< 60 vurğu/dəqiqə (adətən 40–55)',
      rhythmRegularity: 'Requlyar',
      pWave: 'Mövcuddur, hər QRS-dən əvvəl 1:1 nisbətində',
      prInterval: '0.12 – 0.20 san (normal)',
      qrsDuration: '< 0.12 san (normal)',
      stSegment: 'İzoelektrik',
      tWave: 'Normal',
      clinicalSignificance: 'Fizioloji (idmançılarda) və ya patoloji (SA düyün disfunksiyası, dərman təsiri) ola bilər.',
      emergencyAction: 'Simptomsuz olduqda müalicə tələb olunmur. Əgər hipotoniya/huşsuzluq varsa: Atropin 0.5-1 mq IV və ya kardiostimulyasiya.',
      isShockable: 'non-shockable'
    }
  },

  // Row 2 - Right
  {
    id: 'ventricular-fibrillation',
    title: 'MƏDƏCİK FİBRİLLYASİYASI (VFİB)',
    shortCode: 'VFİB',
    subtitleDoc: 'Xaotik izoelektrik xətt, müəyyən edilə bilən dalğa forması yoxdur.',
    category: 'ventricular',
    column: 'right',
    row: 2,
    headerColorTheme: 'teal',
    keyFeatures: [
      'Ürək döyüntüsü: Təyin edilmir (xaotik mədəcik titrəməsi)',
      'Dalğa forması: Düzgün P, QRS və T dalğaları yoxdur',
      'Klinik vəziyyət: Ürək dayanması (Kardial arrest), nəbz yoxdur',
      'Təcili addım: Dərhal Defibrillyasiya və fasiləsiz CPR'
    ],
    clinical: {
      rateBpm: 'Təyin edilə bilmir (xaotik elektrik fəaliyyəti)',
      rhythmRegularity: 'Tamamilə xaotik, nizamsız',
      pWave: 'Müşahidə edilmir',
      prInterval: 'Yoxdur',
      qrsDuration: 'Aydın QRS qeyd olunmur (iri və ya xırda dalğalı fibrillyasiya)',
      stSegment: 'Fərqlənmir',
      tWave: 'Fərqlənmir',
      clinicalSignificance: 'Ən kritik ürək dayanması ritmi. Mədəciklər nasos funksiyasını itirir, qan dövranı dayanır.',
      emergencyAction: 'DƏRHAL ŞOK (Defibrillyasiya), fasiləsiz CPR, Adrenalin (Epinefrin) 1 mq IV hər 3-5 dəqiqədən bir.',
      isShockable: 'shockable'
    }
  },

  // Row 3 - Left
  {
    id: 'sinus-tachycardia',
    title: 'SİNUS TAXİKARDİYASI',
    shortCode: 'ST',
    subtitleDoc: 'Ürək döyüntüsü 100 vurğu/dəqdən yuxarı, ritm requlyar, PQRST kompleksi normaldır.',
    category: 'sinus',
    column: 'left',
    row: 3,
    headerColorTheme: 'blue',
    keyFeatures: [
      'Ürək döyüntüsü: 100–160 vurğu/dəqiqə',
      'Ritm: Requlyar',
      'PQRST kompleksi: Hər dövrə üçün normal morfologiya',
      'Səbəblər: Həyəcan, qızdırma, anemiya, susuzlaşma, kofein, fiziki yük'
    ],
    clinical: {
      rateBpm: '> 100 vurğu/dəqiqə (100–160)',
      rhythmRegularity: 'Requlyar',
      pWave: 'Mövcuddur, sinus mənşəli, hər QRS-dən əvvəl',
      prInterval: '0.12 – 0.20 san',
      qrsDuration: '< 0.12 san (dar, normal)',
      stSegment: 'İzoelektrik (və ya taxikardiyada yüngül J nöqtəsi çökməsi)',
      tWave: 'Normal',
      clinicalSignificance: 'Adətən ikincili kompensator reaksiyadır (stress, hipovolemiya, ağrı, infeksiya).',
      emergencyAction: 'Əsas səbəbi aradan qaldırmaq (maye köçürülməsi, qızdırmasalıcı, sakitləşdirmə).',
      isShockable: 'not-applicable'
    }
  },

  // Row 3 - Right
  {
    id: 'stemi',
    title: 'ST-SEQMENT YÜKSƏLMƏLİ MİOKARD İNFARKTI (STEMİ)',
    shortCode: 'STEMİ',
    subtitleDoc: 'İki və ya daha çox aparıcı sahədə ST seqmentinin yüksəlməsi müşahidə olunur.',
    category: 'ischemia',
    column: 'right',
    row: 3,
    headerColorTheme: 'teal',
    keyFeatures: [
      'ST seqmenti: J nöqtəsindən sonra əhəmiyyətli dərəcədə yüksəlmiş (≥ 1-2 mm)',
      'T dalğası: ST yüksəlməsi ilə birləşərək kəskin zirvəli forma alır',
      'Anatomik qruplaşma: Ən az 2 qonşu EKQ aparmasında görünməlidir',
      'Klinik təcili vəziyyət: Koronar damarın tam tıxanması'
    ],
    clinical: {
      rateBpm: 'Dəyişkən (taxikardiya və ya bradikardiya ola bilər)',
      rhythmRegularity: 'Adətən requlyar',
      pWave: 'Mövcuddur',
      prInterval: 'Normal',
      qrsDuration: 'Normal və ya geniş (Patoloji Q dalğası formalaşa bilər)',
      stSegment: 'Kəskin YÜKSƏLMƏ (≥1-2 mm) — "Məzar daşı" (Tombstone) görünüşü',
      tWave: 'ST ilə birləşmiş, hiperakut T dalğası',
      clinicalSignificance: 'Təcili miokard nekrozu təhlükəsi. Koronar arteriyanın tam trombotik okklyuziyası.',
      emergencyAction: 'TƏCİLİ KORONAR ANJİOPLASTİKA (PCI <90 dəq) və ya Trombolitik terapiya; O2, Aspirin, Klopidoqrel, Heparin, Morfin/Nitroqliserin.',
      isShockable: 'not-applicable'
    }
  },

  // Row 4 - Left
  {
    id: 'atrial-fibrillation',
    title: 'ATRİAL FİBRİLLYASİYA (AFİB)',
    shortCode: 'AFİB',
    subtitleDoc: 'Requlyar olmayan ritm, P dalğaları müşahidə edilmir.',
    category: 'atrial',
    column: 'left',
    row: 4,
    headerColorTheme: 'blue',
    keyFeatures: [
      'Ritm: Qeyri-müntəzəm qeyri-müntəzəm (irregularly irregular)',
      'P dalğası: Yoxdur, xaotik f dalğaları ilə əvəz olunub',
      'Ürək döyüntüsü: Nəzarətsiz olduqda sürətli (110–180), nəzarətli olduqda (60–100)',
      'Əsas risk: Qulaqcıqda tromboz və İşemik İnsult riski'
    ],
    clinical: {
      rateBpm: 'Mədəcik cavabı: 110–180 vurğu/dəq (nəzarətsiz), Qulaqcıq: 350-600/dəq',
      rhythmRegularity: 'Tamamilə qeyri-requlyar (Hər R-R intervalı fərqlidir)',
      pWave: 'Görünmür; yerinə nizamsız "f" dalğaları müşahidə olunur',
      prInterval: 'Ölçülmür',
      qrsDuration: '< 0.12 san (aberrasiya olmadıqda dar)',
      stSegment: 'Taxikardiyaya bağlı yüngül qeyri-spesifik dəyişiklik ola bilər',
      tWave: 'Mövcuddur',
      clinicalSignificance: 'Ən çox rast gəlinən davamlı ritm pozğunluğu. Sol qulaqcıqda qan durğunluğu və insult riski.',
      emergencyAction: 'Tezliyin nəzarəti (Beta-blokatorlar, Kalsium antaqonistləri) + Antikoaqulyant terapiya (NOAK/Varfarin). Hemodinamik qeyri-stabil xəstədə təcili kardioversiya.',
      isShockable: 'not-applicable'
    }
  },

  // Row 4 - Right
  {
    id: 'nstemi',
    title: 'ST-SEQMENT YÜKSƏLMƏSİZ MİOKARD İNFARKTI (NSTEMİ)',
    shortCode: 'NSTEMİ',
    subtitleDoc: 'ST seqmentinin çökməsi və ya T dalğasının inversiyası müşahidə olunur.',
    category: 'ischemia',
    column: 'right',
    row: 4,
    headerColorTheme: 'teal',
    keyFeatures: [
      'ST seqmenti: Horizontal və ya aşağı meyilli ÇÖKMƏ (Depressiya)',
      'T dalğası: İnversiya (mənfi T) və ya yastılaşma',
      'Troponin: Qan analizində müsbət ürək fermentləri',
      'Klinik vəziyyət: Subendokardial işemiya / nekroz'
    ],
    clinical: {
      rateBpm: 'Dəyişkən',
      rhythmRegularity: 'Adətən requlyar',
      pWave: 'Normal',
      prInterval: 'Normal',
      qrsDuration: 'Normal',
      stSegment: 'Horizontal və ya enən istiqamətli ÇÖKMƏ (≥0.5 mm)',
      tWave: 'Simmetrik mənfi (T inversiyası)',
      clinicalSignificance: 'Koronar arteriyanın natamam tıxanması nəticəsində yaranan subendokardial miokard zədələnməsi.',
      emergencyAction: 'Hospitalizasiya, Antiişemik terapiya (Nitroqliserin), İkili antitrombositar müalicə (DAPT), Antikoaqulyant (Enoksaparin), Riskin qiymətləndirilməsi və Koronar Angioqrafiya.',
      isShockable: 'not-applicable'
    }
  },

  // Row 5 - Left
  {
    id: 'atrial-flutter',
    title: 'ATRİAL FLATTER',
    shortCode: 'AFL',
    subtitleDoc: 'Mişardişi formalı dalğalar mövcuddur, ritm requlyar və ya dəyişkən ola bilər.',
    category: 'atrial',
    column: 'left',
    row: 5,
    headerColorTheme: 'blue',
    keyFeatures: [
      'Dalğa forması: Tipik "mişar dişi" formalı F dalğaları (Sawtooth)',
      'Qulaqcıq tezliyi: ~250–350 vurğu/dəqiqə',
      'Mədəcik ritmi: 2:1 blokda ~150 vurğu/dəq, 4:1 blokda ~75 vurğu/dəq',
      'Ritm: Keçiricilik nisbəti sabitdirsə requlyar, dəyişkəndirsə qeyri-requlyar'
    ],
    clinical: {
      rateBpm: 'Qulaqcıq: 250–350/dəq, Mədəcik: 150 (2:1 blok) və ya 75 (4:1 blok)',
      rhythmRegularity: 'Adətən requlyar (sabit AV keçiricilikdə)',
      pWave: 'Aydın sinus P dalğası yoxdur; onun yerinə "F" mişardişi dalğaları',
      prInterval: 'Ölçülmür',
      qrsDuration: '< 0.12 san (dar)',
      stSegment: 'Mişar dalğaları fonunda gizlənə bilər',
      tWave: 'F dalğaları ilə maskalanır',
      clinicalSignificance: 'Sağ qulaqcıqda re-entry dövriyyəsi ilə əlaqəli taşiaritmiya. Tromb riskini artırır.',
      emergencyAction: 'Kardioversiya və ya ritm nəzarəti, kateter ablasiyası (yüksək effektivliklə daimi sağalma), Antikoaqulyantlar.',
      isShockable: 'not-applicable'
    }
  },

  // Row 5 - Right
  {
    id: 'asystole',
    title: 'ASİSTOLİYA',
    shortCode: 'ASYSTOLE',
    subtitleDoc: 'Düz (izoelektrik) xətt; ürək döyüntüsü və ya elektrik aktivliyi qeydə alınmır.',
    category: 'arrest',
    column: 'right',
    row: 5,
    headerColorTheme: 'teal',
    keyFeatures: [
      'Dalğa forması: Düz izoelektrik xətt (Flatline)',
      'Ürək döyüntüsü: 0 (heç bir mexaniki və elektrik aktivlik yoxdur)',
      'Klinik vəziyyət: Bioloji və ya klinik ölüm vəziyyəti',
      'DİQQƏT: Şok (defibrillyasiya) tətbiq EDİLMİR! CPR və Adrenalin lazımdır'
    ],
    clinical: {
      rateBpm: '0 vurğu/dəqiqə',
      rhythmRegularity: 'Aktivlik yoxdur',
      pWave: 'Yoxdur',
      prInterval: 'Yoxdur',
      qrsDuration: 'Yoxdur',
      stSegment: 'Yoxdur',
      tWave: 'Yoxdur',
      clinicalSignificance: 'Ürəyin elektrik və mexaniki dayanması. Dərhal resusitasiya tədbirləri görülməzsə dönməz bioloji ölüm.',
      emergencyAction: 'ŞOKLANMAYAN RİTM: Dərhal yüksək keyfiyyətli CPR (ürək-ağciyər reanimasiyası), Adrenalin 1 mq IV hər 3-5 dəqiqədən bir, Geri qaytarıla bilən səbəblərin (4H və 4T) araşdırılması.',
      isShockable: 'non-shockable'
    }
  }
];

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'Bütün Ritmlər (10)',
  sinus: 'Sinus Ritmləri',
  ventricular: 'Mədəcik Aritmiyaları (VT / VF)',
  atrial: 'Qulaqcıq Ritmləri (AFIB / Flatter)',
  ischemia: 'İşemiya və İnfarkt (STEMI / NSTEMI)',
  arrest: 'Ürək Dayanması (Asistoliya)'
};
