/**
 * 8. SINIF MATEMATİK — Mevcut Müfredat / LGS (v2 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[8] = {
  grade: 8,
  title: '8. Sınıf Matematik',
  modelBadge: 'Mevcut Müfredat · LGS',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#e11d48',
  topics: [
    {
      id: 'g8-karekok-tahmin',
      theme: 'SAYILAR VE İŞLEMLER (KAREKÖK)',
      title: 'Kareköklü Tahmin, Ondalık Karekök ve Gerçek Sayılar',
      outcomes: [
        'M.8.1.3.2. Tam kare olmayan kareköklü bir sayının hangi iki doğal sayı arasında olduğunu belirler.',
        'M.8.1.3.7. Ondalık ifadelerin kareköklerini belirler.',
        'M.8.1.3.8. Gerçek sayıları tanır, rasyonel ve irrasyonel sayılarla ilişkilendirir.'
      ],
      summary: 'Tam kare olmayan kareköklü ifadelerin sayı doğrusundaki aralığı ve en yakın tam sayısı bulunur; ondalık ifadeler kesre dönüştürülerek karekökleri alınır ve gerçek sayılar (ℝ = ℚ ∪ 𝕀) sınıflandırılır.',
      notes: [
        '1’den 20’ye tam kareler: **1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400**.',
        'a√b biçimindeki bir sayıyı tahmin ederken **önce katsayıyı kök içine al**: 3√5 = √45 (6 ile 7 arası, 7’ye yakın).',
        'Ondalık karekökte önce kesir yaz: **\\sqrt{1,96} = \\sqrt{\\frac{196}{100}} = \\frac{14}{10} = 1,4**.',
        'Devirli ondalıklar (0,\\ov{7} = \\frac{7}{9}) ve tam kare kökler (\\sqrt{64} = 8) **rasyonel (ℚ)**; kök dışına tam çıkamayanlar (\\sqrt{12}, \\sqrt{5}) ve **π** **irrasyoneldir (𝕀)**.'
      ],
      pitfalls: [
        '**\\sqrt{0,9} = 0,3 DEĞİLDİR!** Çünkü \\sqrt{\\frac{9}{10}} = \\frac{3}{\\sqrt{10}} irrasyoneldir. Doğrusu **\\sqrt{0,09} = 0,3** tür!',
        'Ondalık devirli sayılar sonsuza kadar gitse de düzenli tekrar ettiği için **irrasyonel DEĞİL, RASYONELDİR**!'
      ],
      formulas: [
        { label: 'Tahmin Kuralı', expr: 'a^{2} < x < b^{2}  ⇒  a < \\sqrt{x} < b' },
        { label: 'Ondalık Karekök', expr: '\\sqrt{0,ab} = \\sqrt{\\frac{ab}{100}} = \\frac{\\sqrt{ab}}{10}' },
        { label: 'Gerçek Sayılar', expr: 'ℝ = ℚ ∪ 𝕀   ve   ℚ ∩ 𝕀 = ∅' }
      ],
      workedExamples: [
        {
          q: '4\\sqrt{7} sayısı hangi iki ardışık tam sayı arasındadır ve hangisine daha yakındır?',
          steps: [
            'Katsayıyı kök içine alalım: 4\\sqrt{7} = \\sqrt{16 · 7} = \\sqrt{112}.',
            'Komşu tam kareler: 100 = 10^{2} ve 121 = 11^{2} ⇒ 10 < \\sqrt{112} < 11.',
            'Uzaklıklar: 112 − 100 = 12 ve 121 − 112 = 9. 9 < 12 olduğundan **11’e daha yakındır**.'
          ],
          answer: '10 ile 11 arasındadır; 11’e daha yakındır.'
        },
        {
          q: '\\frac{\\sqrt{1,44} + \\sqrt{0,64}}{\\sqrt{0,16}} işleminin sonucu kaçtır?',
          steps: [
            '\\sqrt{1,44} = 1,2,  \\sqrt{0,64} = 0,8,  \\sqrt{0,16} = 0,4.',
            'Pay = 1,2 + 0,8 = 2.  Sonuç = \\frac{2}{0,4} = \\frac{20}{4} = 5.'
          ],
          answer: '5'
        },
        {
          q: '√20 ile √130 arasında kaç tane DOĞAL SAYI vardır?',
          steps: [
            '√20 ≈ 4,47 olduğundan ilk doğal sayı 5 (√25) tir.',
            '√130 ≈ 11,4 olduğundan son doğal sayı 11 (√121) dir.',
            '5, 6, 7, 8, 9, 10, 11 olmak üzere 7 tane doğal sayı vardır.'
          ],
          answer: '7 tane'
        }
      ],
      questions: [
        {
          q: 'Sayı doğrusunda gösterilen K noktası aşağıdakilerden hangisi OLABİLİR?',
          visual: { type: 'numberLine', ticks: ['6', '7', '8', '9'], markerPct: 0.78, markerLabel: 'K', title: 'Sayı Doğrusunda K Noktası (8 ile 9 arası, 8’e yakın)' },
          options: ['\\sqrt{58}', '\\sqrt{68}', '\\sqrt{79}', '\\sqrt{85}'],
          answer: 1,
          hint: '8 = \\sqrt{64} ve 9 = \\sqrt{81}. 64’e daha yakın olan sayıyı seç!',
          explain: 'K noktası 8’in hemen sağındadır (8’e yakın). \\sqrt{68}, 64’e 4 birim, 81’e 13 birim uzaklıktadır.'
        },
        {
          q: '\\frac{\\sqrt{2,25} + \\sqrt{0,25}}{\\sqrt{0,04}} işleminin sonucu kaçtır?',
          options: ['5', '8', '10', '12'],
          answer: 2,
          hint: '1,5 + 0,5 = 2; sonra 0,2’ye böl.',
          explain: '\\frac{1,5 + 0,5}{0,2} = \\frac{2}{0,2} = 10.'
        },
        {
          q: '5\\sqrt{3} sayısından küçük EN BÜYÜK tam sayı kaçtır?',
          options: ['7', '8', '9', '10'],
          answer: 1,
          hint: '5’i kök içine al: \\sqrt{25 · 3} = \\sqrt{75}.',
          explain: '8 = \\sqrt{64} < \\sqrt{75} < \\sqrt{81} = 9 olduğundan en büyük tam sayı 8 dir.'
        },
        {
          q: 'Aşağıdaki sayılardan hangisi İRRASYONEL bir sayıdır?',
          options: ['\\sqrt{1,96}', '0,\\ov{4}', '\\sqrt{0,9}', '-\\sqrt{144}'],
          answer: 2,
          hint: 'Kesre çevir: \\sqrt{\\frac{9}{10}} kök dışına tam çıkar mı?',
          explain: '\\sqrt{0,9} = \\frac{3}{\\sqrt{10}} irrasyoneldir! Diğerleri sırasıyla 1,4, \\frac{4}{9} ve −12 olup rasyoneldir.'
        },
        {
          q: '\\sqrt{18} ile \\sqrt{110} arasında kaç tane TAM SAYI vardır?',
          options: ['5', '6', '7', '8'],
          answer: 1,
          hint: '4,2 < tam sayı < 10,4 aralığındaki tam sayıları say.',
          explain: '5, 6, 7, 8, 9 ve 10 olmak üzere toplam 6 tam sayı vardır.'
        },
        {
          q: '\\sqrt{1,69} − \\sqrt{0,81} + \\sqrt{0,09} işleminin sonucu kaçtır?',
          options: ['0,5', '0,7', '0,8', '1,1'],
          answer: 1,
          hint: '1,3 − 0,9 + 0,3.',
          explain: '1,3 − 0,9 = 0,4 ⇒ 0,4 + 0,3 = 0,7.'
        },
        {
          q: 'Bir karenin alanı 135 cm^{2}’dir. Bu karenin bir kenar uzunluğu hangi tam sayıya EN YAKINDIR?',
          options: ['11 cm', '12 cm', '13 cm', '14 cm'],
          answer: 1,
          hint: '121 = 11^{2} ile 144 = 12^{2} arasındaki uzaklıkları karşılaştır.',
          explain: '135 − 121 = 14, 144 − 135 = 9. 144’e daha yakın olduğu için 12 cm’ye en yakındır.'
        },
        {
          q: 'A = \\sqrt{0,36}, B = \\sqrt{48}, C = 2,\\ov{3}, D = π sayılarından kaç tanesi RASYONEL SAYIDIR (ℚ)?',
          options: ['1', '2', '3', '4'],
          answer: 1,
          hint: 'A = 0,6 ve devirli C = 2,\\ov{3} rasyonel; B = 4\\sqrt{3} ve π irrasyoneldir.',
          explain: 'Yalnızca A ve C olmak üzere 2 tanesi rasyonel sayıdır.'
        }
      ]
    },
    {
      id: 'g8-karekok-islem',
      theme: 'SAYILAR VE İŞLEMLER (KAREKÖK)',
      title: 'Kareköklü İfadelerde Dört İşlem ve Doğal Sayı Çarpanları',
      outcomes: [
        'M.8.1.3.4. Kareköklü ifadelerde çarpma ve bölme işlemlerini yapar.',
        'M.8.1.3.5. Kareköklü ifadelerde toplama ve çıkarma işlemlerini yapar.',
        'M.8.1.3.6. Kareköklü bir ifade ile çarpıldığında sonucu doğal sayı yapan çarpanlara örnek verir.'
      ],
      summary: 'Kareköklü ifadelerde çarpma/bölmede katsayılar ve kök içleri kendi aralarında işleme girer; toplama/çıkarmada a√b biçimine çevrilip eş köklerin katsayıları toplanır veya çıkarılır.',
      notes: [
        'Kök dışına çıkarma: **\\sqrt{72} = \\sqrt{36 · 2} = 6\\sqrt{2}**. Kök içine alma: **a\\sqrt{b} = \\sqrt{a^{2}·b}**.',
        'Toplama ve çıkarmada **kök içleri eşit olmadan** işlem yapılamaz: **a\\sqrt{c} ± b\\sqrt{c} = (a ± b)\\sqrt{c}**.',
        'a\\sqrt{b} ifadesini doğal sayı yapan çarpanlar **k·\\sqrt{b}** şeklindedir (en sade hâldeki kök içi aynı olmalıdır!).'
      ],
      pitfalls: [
        '**\\sqrt{9} + \\sqrt{16} ≠ \\sqrt{25}**! Ayrı ayrı çıkarılır: 3 + 4 = 7.',
        'Doğal sayı yapan çarpanı bulmadan önce **sayıyı mutlaka en sade a√b biçimine getir**! Örn: \\sqrt{50} = 5\\sqrt{2} olduğundan \\sqrt{8} = 2\\sqrt{2} ile çarpımı doğal sayıdır.'
      ],
      formulas: [
        { label: 'Çarpma & Bölme', expr: 'a\\sqrt{b} · c\\sqrt{d} = (ac)\\sqrt{bd}  |  \\frac{a\\sqrt{b}}{c\\sqrt{d}} = \\frac{a}{c}\\sqrt{\\frac{b}{d}}' },
        { label: 'Toplama & Çıkarma', expr: 'a\\sqrt{c} ± b\\sqrt{c} = (a ± b)\\sqrt{c}' },
        { label: 'Doğal Sayı Çarpanı', expr: 'a\\sqrt{b} · k\\sqrt{b} = a·k·b ∈ ℕ' }
      ],
      workedExamples: [
        {
          q: '\\frac{\\sqrt{75} + \\sqrt{48} − \\sqrt{12}}{\\sqrt{27}} işleminin sonucu kaçtır?',
          steps: [
            '\\sqrt{75} = 5\\sqrt{3}, \\sqrt{48} = 4\\sqrt{3}, \\sqrt{12} = 2\\sqrt{3}, \\sqrt{27} = 3\\sqrt{3}.',
            'Pay = (5 + 4 − 2)\\sqrt{3} = 7\\sqrt{3}.',
            'Sonuç = \\frac{7\\sqrt{3}}{3\\sqrt{3}} = \\frac{7}{3}.'
          ],
          answer: '\\frac{7}{3}'
        },
        {
          q: 'Alanı 72 cm^{2} olan kare ile alanı 32 cm^{2} olan kare yan yana bitişik yerleştiriliyor. Oluşan şeklin çevresi kaç cm’dir?',
          steps: [
            'Büyük karenin kenarı = \\sqrt{72} = 6\\sqrt{2} cm.',
            'Küçük karenin kenarı = \\sqrt{32} = 4\\sqrt{2} cm.',
            'Dış çevre = 3·(6\\sqrt{2}) + (6\\sqrt{2} − 4\\sqrt{2}) + 3·(4\\sqrt{2}) = 18\\sqrt{2} + 2\\sqrt{2} + 12\\sqrt{2} = 32\\sqrt{2} cm.'
          ],
          answer: '32\\sqrt{2} cm'
        },
        {
          q: '\\sqrt{108} sayısı aşağıdakilerden hangisiyle çarpılırsa sonuç doğal sayı olur? (\\sqrt{24}, \\sqrt{27}, \\sqrt{32})',
          steps: [
            '\\sqrt{108} = \\sqrt{36 · 3} = 6\\sqrt{3}.',
            '\\sqrt{27} = 3\\sqrt{3} olduğundan 6\\sqrt{3} · 3\\sqrt{3} = 54 ∈ ℕ.'
          ],
          answer: '\\sqrt{27}'
        }
      ],
      questions: [
        {
          q: 'Şekildeki dikdörtgenin alanı ve çevresi sırasıyla kaçtır?',
          visual: { type: 'rect', wLabel: '√50 cm', hLabel: '√18 cm', title: 'Kareköklü Kenarlı Dikdörtgen' },
          options: ['30 cm^{2} ve 16\\sqrt{2} cm', '30 cm^{2} ve 8\\sqrt{2} cm', '15\\sqrt{2} cm^{2} ve 16\\sqrt{2} cm', '45 cm^{2} ve 16\\sqrt{2} cm'],
          answer: 0,
          hint: '\\sqrt{50} = 5\\sqrt{2} ve \\sqrt{18} = 3\\sqrt{2}.',
          explain: 'Alan = 5\\sqrt{2} · 3\\sqrt{2} = 15 · 2 = 30 cm^{2}. Çevre = 2 · (5\\sqrt{2} + 3\\sqrt{2}) = 16\\sqrt{2} cm.'
        },
        {
          q: '\\frac{\\sqrt{98} + \\sqrt{32} − \\sqrt{8}}{\\sqrt{18}} işleminin sonucu kaçtır?',
          options: ['2', '3', '4', '3\\sqrt{2}'],
          answer: 1,
          hint: '7\\sqrt{2} + 4\\sqrt{2} − 2\\sqrt{2} = 9\\sqrt{2}; payda 3\\sqrt{2}.',
          explain: '\\frac{9\\sqrt{2}}{3\\sqrt{2}} = 3.'
        },
        {
          q: '\\sqrt{80} sayısı aşağıdakilerden hangisi ile çarpıldığında sonuç bir DOĞAL SAYI olur?',
          options: ['\\sqrt{10}', '\\sqrt{20}', '\\sqrt{30}', '\\sqrt{40}'],
          answer: 1,
          hint: '\\sqrt{80} = 4\\sqrt{5}; seçeneklerden hangisi a\\sqrt{5} biçimindedir?',
          explain: '\\sqrt{20} = 2\\sqrt{5}. 4\\sqrt{5} · 2\\sqrt{5} = 40 ∈ ℕ.'
        },
        {
          q: '2\\sqrt{6} · 3\\sqrt{2} işleminin en sade sonucu kaçtır?',
          options: ['6\\sqrt{8}', '12\\sqrt{3}', '6\\sqrt{3}', '12\\sqrt{2}'],
          answer: 1,
          hint: '2·3 = 6 ve \\sqrt{6}·\\sqrt{2} = \\sqrt{12} = 2\\sqrt{3}.',
          explain: '6 · 2\\sqrt{3} = 12\\sqrt{3}.'
        },
        {
          q: 'Alanı 48 cm^{2} olan bir dikdörtgenin kenarlarından biri \\sqrt{12} cm olduğuna göre diğer kenarı kaç cm’dir?',
          options: ['4\\sqrt{3} cm', '6\\sqrt{3} cm', '8\\sqrt{3} cm', '12\\sqrt{3} cm'],
          answer: 2,
          hint: '48 ÷ (2\\sqrt{3}) = \\frac{24}{\\sqrt{3}} ⇒ Pay ve paydayı \\sqrt{3} ile genişlet!',
          explain: '\\frac{24\\sqrt{3}}{3} = 8\\sqrt{3} cm. (Kontrol: 8\\sqrt{3} · 2\\sqrt{3} = 48 cm^{2}.)'
        },
        {
          q: 'Uzunluğu \\sqrt{288} m olan bir ipten \\sqrt{32} m uzunluğunda kaç adet eş parça kesilebilir?',
          options: ['2', '3', '4', '6'],
          answer: 1,
          hint: '\\sqrt{288 ÷ 32} = \\sqrt{9}.',
          explain: '\\frac{\\sqrt{288}}{\\sqrt{32}} = \\sqrt{9} = 3 parça.'
        },
        {
          q: 'Kenar uzunlukları \\sqrt{75} cm ve \\sqrt{27} cm olan dikdörtgenin köşesinden kenarı \\sqrt{12} cm olan bir kare kesiliyor. Kalan alan kaç cm^{2}’dir?',
          visual: { type: 'compositeRect', W: '√75 cm', H: '√27 cm', cutW: '√12 cm', cutH: '√12 cm', title: 'Kare Kesilmiş Dikdörtgen' },
          options: ['27 cm^{2}', '33 cm^{2}', '39 cm^{2}', '45 cm^{2}'],
          answer: 1,
          hint: 'İlk alan = 5\\sqrt{3} · 3\\sqrt{3} = 45 cm^{2}. Kesilen kare alanı = (\\sqrt{12})^{2} = 12 cm^{2}.',
          explain: '45 − 12 = 33 cm^{2}.'
        },
        {
          q: '(\\sqrt{45} + \\sqrt{20}) · \\sqrt{5} işleminin sonucu kaçtır?',
          options: ['15', '20', '25', '35'],
          answer: 2,
          hint: '\\sqrt{45} = 3\\sqrt{5} ve \\sqrt{20} = 2\\sqrt{5}.',
          explain: '(3\\sqrt{5} + 2\\sqrt{5}) · \\sqrt{5} = 5\\sqrt{5} · \\sqrt{5} = 25.'
        }
      ]
    },
    {
      id: 'g8-veri-analizi',
      theme: 'VERİ İŞLEME',
      title: 'Sütun, Çizgi ve Daire Grafiği Dönüşümleri',
      outcomes: [
        'M.8.4.1.1. En fazla üç veri grubuna ait çizgi ve sütun grafiklerini yorumlar.',
        'M.8.4.1.2. Verileri sütun, daire veya çizgi grafiği ile gösterir ve bu gösterimler arasında uygun dönüşümleri yapar.'
      ],
      summary: 'Üç veri grubuna kadar çizgi ve sütun grafiklerini yorumlar, sütun–daire grafiği dönüşümlerinde 360° orantısını kullanarak LGS tipi çok adımlı problemleri çözeriz.',
      notes: [
        'Daire grafiğinin tamamı **360°** ve **%100** dür.',
        'Temel orantı: **\\frac{Veri}{Toplam} = \\frac{Merkez Açı}{360°} = \\frac{Yüzde}{100}**.',
        'Pratik dönüşümler: **%25 = 90°**, **%20 = 72°**, **%15 = 54°**, **%10 = 36°**, **%5 = 18°**.',
        'Fark verilen daire grafiği sorularında **açı farkını kişi/adet farkına oranlamak** en hızlı çözümdür!'
      ],
      pitfalls: [
        'İki farklı daire grafiğinin açıları aynı olsa bile **toplam sayıları farklıysa** gerçek miktarları eşit olmayabilir!',
        'Daire grafiğinde verilmeyen son dilimin açısını mutlaka **360°’den çıkararak** bul!'
      ],
      formulas: [
        { label: 'Altın Orantı', expr: '\\frac{Veri}{Toplam} = \\frac{Açı}{360°}' },
        { label: 'Fark Orantısı', expr: '\\frac{Veri Farkı}{Açı Farkı} = \\frac{Toplam}{360°}' }
      ],
      workedExamples: [
        {
          q: 'Bir daire grafiğinde A ürünü 105°, B ürünü 165° ve kalanı C ürünüdür. B ürününden C ürününden 45 adet fazla satıldığına göre toplam kaç ürün satılmıştır?',
          steps: [
            'C açısı = 360° − (105° + 165°) = 90°.',
            'B − C açı farkı = 165° − 90° = 75° ⇒ 75° → 45 adet.',
            '15’e bölelim: 5° → 3 adet ⇒ 360° = 72 · 5° ⇒ 72 · 3 = 216 adet.'
          ],
          answer: '216 adet'
        },
        {
          q: 'Sütun grafiğinde 1. gün 24, 2. gün 36, 3. gün 60 bilet satılmıştır. Bu veriler daire grafiğinde gösterilirse 2. günün merkez açısı kaç derece olur?',
          steps: [
            'Toplam = 24 + 36 + 60 = 120 bilet.',
            '\\frac{36}{120} · 360° = 36 · 3° = 108°.'
          ],
          answer: '108°'
        },
        {
          q: 'Bir daire grafiğinde %15’lik dilim 27 kişiyi temsil ettiğine göre 120°’lik dilim kaç kişiyi temsil eder?',
          steps: [
            '%15 → 27 kişi ise %5 → 9 kişi ⇒ %100 (360°) → 180 kişi.',
            '120° = \\frac{1}{3} daire ⇒ 180 ÷ 3 = 60 kişi.'
          ],
          answer: '60 kişi'
        }
      ],
      questions: [
        {
          q: 'Daire grafiğinde Kızak seçenler Kayak seçenlerden 20 kişi fazla olduğuna göre toplam sporcu sayısı kaçtır?',
          visual: { type: 'pie', title: 'Spor Dallarına Göre Dağılım', slices: [{label:'Kayak',deg:100},{label:'Kızak',deg:140},{label:'Paten',deg:120}] },
          options: ['140', '160', '180', '200'],
          answer: 2,
          hint: 'Açı farkı: 140° − 100° = 40° → 20 kişi!',
          explain: '40° → 20 kişi ise her 2° bir kişidir. 360° ÷ 2 = 180 sporcu.'
        },
        {
          q: 'Sütun grafiğindeki satış verileri daire grafiğine aktarıldığında B ürününün merkez açısı kaç derece olur?',
          visual: { type: 'bars', title: 'Kış Ekipmanı Satış Adetleri', items: [{k:'A',v:18},{k:'B',v:30},{k:'C',v:24}] },
          options: ['120°', '135°', '150°', '165°'],
          answer: 2,
          hint: 'Toplam = 18 + 30 + 24 = 72. 360° ÷ 72 = 5°/adet.',
          explain: '30 · 5° = 150°.'
        },
        {
          q: 'Daire grafiğinde A: 90°, B: 150° ve kalanı C’dir. C grubunda 48 kişi varsa A ve B gruplarının toplamı kaç kişidir?',
          options: ['72', '96', '108', '144'],
          answer: 1,
          hint: 'C = 360° − 240° = 120° (48 kişi). A + B = 240° (120°’nin 2 katı!).',
          explain: '240° = 2 · 120° olduğundan A + B = 2 · 48 = 96 kişi.'
        },
        {
          q: 'Bir daire grafiğinde 54°’lik dilim bütünün yüzde kaçını temsil eder?',
          options: ['%12', '%15', '%18', '%20'],
          answer: 1,
          hint: '\\frac{54}{360} · 100.',
          explain: '54 ÷ 360 = \\frac{3}{20} = %15.'
        },
        {
          q: 'Çizgi grafiğinde bir merkezin 4 günlük ziyaretçi sayısı (yüz kişi cinsinden) verilmiştir. 4 günün ortalaması kaç ziyaretçidir?',
          visual: { type: 'lineChart', title: 'Günlük Ziyaretçi (×100 Kişi)', items: [{k:'Per',v:12},{k:'Cum',v:18},{k:'Cmt',v:30},{k:'Paz',v:24}] },
          options: ['1 800', '2 000', '2 100', '2 400'],
          answer: 2,
          hint: '(12 + 18 + 30 + 24) ÷ 4 = 21 (×100).',
          explain: '84 ÷ 4 = 21 ⇒ 21 · 100 = 2 100 ziyaretçi.'
        },
        {
          q: '240 öğrencili bir okulda 80 öğrenci 5. sınıf, 60 öğrenci 6. sınıf, 40 öğrenci 7. sınıf ve kalanı 8. sınıftır. Daire grafiğinde 8. sınıfların açısı kaç derecedir?',
          options: ['60°', '75°', '90°', '105°'],
          answer: 2,
          hint: '8. sınıf = 240 − 180 = 60 öğrenci (\\frac{1}{4}).',
          explain: '\\frac{60}{240} · 360° = 90°.'
        },
        {
          q: 'Bir fabrikanın 1. şubesinde 180 araç (90° elektrikli), 2. şubesinde 300 araç (72° elektrikli) üretilmiştir. İki şubede toplam kaç elektrikli araç üretilmiştir?',
          options: ['95', '105', '115', '120'],
          answer: 1,
          hint: '1. şube: 180 · \\frac{90}{360} = 45. 2. şube: 300 · \\frac{72}{360} = 60.',
          explain: '45 + 60 = 105 elektrikli araç.'
        },
        {
          q: 'Daire grafiğinde %35’lik bir dilimin merkez açısı kaç derecedir?',
          options: ['108°', '120°', '126°', '135°'],
          answer: 2,
          hint: '360° · \\frac{35}{100}.',
          explain: '3,6 · 35 = 126°.'
        }
      ]
    },
    {
      id: 'g8-olasilik',
      theme: 'OLASILIK',
      title: 'Basit Olayların Olma Olasılığı',
      outcomes: [
        'M.8.5.1.1. Bir olaya ait olası durumları belirler.',
        'M.8.5.1.2. “Daha fazla”, “eşit”, “daha az” olasılıklı olayları ayırt eder.',
        'M.8.5.1.3. Eşit şansa sahip olaylarda her çıktının olasılığının 1/n olduğunu açıklar.',
        'M.8.5.1.5. Basit bir olayın olma olasılığını hesaplar.'
      ],
      summary: 'Eşit şanslı olası durumlardan oluşan bir deneyde P(A) = \\frac{İstenen Durum Sayısı}{Tüm Olası Durumların Sayısı} bağıntısıyla olasılık hesaplanır; imkansız olay 0, kesin olay 1 değerini alır.',
      notes: [
        '**0 ≤ P(A) ≤ 1**: Olasılık asla negatif veya 1’den büyük olamaz!',
        '**P(A) + P(A\') = 1**: Bir olayın olma olasılığı ile olmama olasılığının toplamı daima 1’dir.',
        'Eşit şansa sahip **n** çıktılı bir deneyde her çıktının olasılığı **\\frac{1}{n}** dir.',
        'LGS ve ortak yazılıda olasılık sıklıkla **asal sayılar, tam kare sayılar, bölenler/çarpanlar** ile birleştirilir!'
      ],
      pitfalls: [
        '**1 sayısı ASAL DEĞİLDİR** ama **1 sayısı TAM KAREDİR** (1 = 1^{2})! Bu ikisini asla karıştırma!',
        '"En az 4" demek 4 ve yukarısı (4, 5, 6); "4’ten büyük" demek sadece 5 ve 6 demektir.'
      ],
      formulas: [
        { label: 'Olasılık Formülü', expr: 'P(A) = \\frac{İstenen Durum}{Tüm Durumlar}' },
        { label: 'Tümleyen Olay', expr: 'P(A\') = 1 − P(A)' },
        { label: 'Eşit Şanslı Çıktı', expr: 'P(çıktı) = \\frac{1}{n}' }
      ],
      workedExamples: [
        {
          q: '1’den 30’a kadar (30 dâhil) numaralı kartlardan rastgele biri çekiliyor. Karttaki sayının hem ÇİFT hem 3’ÜN KATI olma olasılığı kaçtır?',
          steps: [
            'Hem çift hem 3’ün katı demek 6’nın katı demektir: 6, 12, 18, 24, 30 (5 durum).',
            'P = \\frac{5}{30} = \\frac{1}{6}.'
          ],
          answer: '\\frac{1}{6}'
        },
        {
          q: 'Bir torbada 6 kırmızı, 9 mavi ve bir miktar sarı özdeş top vardır. Rastgele çekilen topun sarı olma olasılığı \\frac{2}{5} ise torbada kaç sarı top vardır?',
          steps: [
            'Sarı değil (kırmızı + mavi) olasılığı = 1 − \\frac{2}{5} = \\frac{3}{5}.',
            'Kırmızı + mavi = 6 + 9 = 15 top ⇒ \\frac{3}{5}’i 15 ise \\frac{1}{5}’i 5 top.',
            'Sarı (\\frac{2}{5}) = 2 · 5 = 10 top.'
          ],
          answer: '10 sarı top'
        },
        {
          q: '36 sayısının tüm pozitif tam sayı bölenleri özdeş kartlara yazılıp torbaya atılıyor. Rastgele seçilen karttaki sayının ASAL olma olasılığı kaçtır?',
          steps: [
            '36’nın bölenleri: 1, 2, 3, 4, 6, 9, 12, 18, 36 (toplam 9 durum).',
            'Bunların içindeki asallar: 2 ve 3 (2 durum).',
            'P = \\frac{2}{9}.'
          ],
          answer: '\\frac{2}{9}'
        }
      ],
      questions: [
        {
          q: 'Şekildeki torbadan rastgele çekilen bir topun KIRMIZI OLMAMA olasılığı kaçtır?',
          visual: { type: 'probBag', title: 'Torbadaki Özdeş Toplar', balls: [{color:'Kırmızı',hex:'#e11d48',count:7},{color:'Mavi',hex:'#0284c7',count:8},{color:'Sarı',hex:'#f59e0b',count:5}] },
          options: ['\\frac{7}{20}', '\\frac{13}{20}', '\\frac{3}{5}', '\\frac{2}{5}'],
          answer: 1,
          hint: 'Toplam 20 top var; kırmızı olmayanlar 8 + 5 = 13.',
          explain: 'P(Kırmızı değil) = \\frac{13}{20}.'
        },
        {
          q: '24 sayısının tüm pozitif tam sayı çarpanları kartlara yazılıp torbaya atılıyor. Rastgele çekilen kartın ÇİFT SAYI olma olasılığı kaçtır?',
          options: ['\\frac{1}{2}', '\\frac{5}{8}', '\\frac{3}{4}', '\\frac{7}{8}'],
          answer: 2,
          hint: '24’ün çarpanları: 1, 2, 3, 4, 6, 8, 12, 24 (8 tane).',
          explain: 'Çift olanlar: 2, 4, 6, 8, 12, 24 (6 tane). P = \\frac{6}{8} = \\frac{3}{4}.'
        },
        {
          q: 'Bir torbada 8 beyaz ve bir miktar siyah top vardır. Rastgele çekilen topun siyah olma olasılığı \\frac{3}{5} ise torbada kaç SİYAH top vardır?',
          options: ['10', '12', '15', '20'],
          answer: 1,
          hint: 'Beyaz olasılığı = 1 − \\frac{3}{5} = \\frac{2}{5} = 8 top!',
          explain: '\\frac{2}{5}’i 8 top ise \\frac{1}{5}’i 4 top ⇒ Siyah (\\frac{3}{5}) = 12 top.'
        },
        {
          q: '1’den 20’ye kadar (20 dâhil) numaralı toplardan biri seçiliyor. Seçilen sayının TAM KARE olma olasılığı kaçtır?',
          options: ['\\frac{3}{20}', '\\frac{1}{5}', '\\frac{1}{4}', '\\frac{3}{10}'],
          answer: 1,
          hint: '1’i unutma! Tam kareler: 1, 4, 9, 16.',
          explain: '4 / 20 = \\frac{1}{5}.'
        },
        {
          q: 'Şekildeki torbaya kaç tane daha YEŞİL top eklenirse rastgele çekilen topun yeşil olma olasılığı \\frac{1}{2} olur?',
          visual: { type: 'probBag', title: 'Torbadaki Başlangıç Durumu', balls: [{color:'Yeşil',hex:'#059669',count:4},{color:'Mavi',hex:'#0284c7',count:7},{color:'Mor',hex:'#6366f1',count:5}] },
          options: ['6', '8', '10', '12'],
          answer: 1,
          hint: 'Olasılığın \\frac{1}{2} olması için yeşil sayısı diğerlerinin toplamına (7+5=12) eşit olmalıdır!',
          explain: '12 − 4 = 8 yeşil top daha eklenmelidir.'
        },
        {
          q: '32 kişilik bir sınıftan rastgele seçilen bir öğrencinin gözlüklü olma olasılığı \\frac{3}{8}’tir. Bu sınıfta gözlüksüz kaç öğrenci vardır?',
          options: ['12', '16', '20', '24'],
          answer: 2,
          hint: 'Gözlüksüz olasılığı = \\frac{5}{8}.',
          explain: '32 · \\frac{5}{8} = 20 öğrenci.'
        },
        {
          q: '"MATEMATİK" kelimesinin harfleri özdeş kartlara yazılıp torbaya atılıyor. Rastgele çekilen kartın SESLİ HARF olma olasılığı kaçtır?',
          options: ['\\frac{1}{3}', '\\frac{4}{9}', '\\frac{5}{9}', '\\frac{2}{3}'],
          answer: 1,
          hint: 'M-A-T-E-M-A-T-İ-K toplam 9 harf; sesliler A, E, A, İ (4 tane).',
          explain: 'P = \\frac{4}{9}.'
        },
        {
          q: 'Hilesiz bir zar atıldığında üst yüze gelen sayının ASAL OLMAMA olasılığı kaçtır?',
          options: ['\\frac{1}{6}', '\\frac{1}{3}', '\\frac{1}{2}', '\\frac{2}{3}'],
          answer: 2,
          hint: 'Asal olmayanlar: 1, 4, 6 (3 durum).',
          explain: '\\frac{3}{6} = \\frac{1}{2}.'
        }
      ]
    },
    {
      id: 'g8-cebir',
      theme: 'CEBİR',
      title: 'Basit Cebirsel İfadeler',
      outcomes: [
        'M.8.2.1.1. Basit cebirsel ifadeleri anlar ve farklı biçimlerde yazar.'
      ],
      summary: 'En az bir değişken ve işlem içeren cebirsel ifadelerin terim, katsayı, sabit terim ve benzer terim özelliklerini analiz eder; dağıtma ve alan/çevre modellemesiyle farklı biçimlerde yazarız.',
      notes: [
        'Terimler **+** ve **−** işaretleriyle ayrılır; her katsayı **önündeki işaretle birlikte** alınır!',
        'Katsayılar toplamına **sabit terim de dâhildir**.',
        'Değişkenlerinin tabanları ve üsleri birebir aynı olan terimlere **benzer terim** denir (4x^{2}y ile −9x^{2}y benzer; 4x^{2}y ile 4xy^{2} benzer DEĞİLDİR).',
        'Çarpmada katsayılar çarpılır, aynı değişkenlerin üsleri toplanır: **3x · 4x = 12x^{2}**.'
      ],
      pitfalls: [
        'Önünde sayı görünmeyen **−x** teriminin katsayısı 0 değil **−1**, **+x** teriminin katsayısı **+1** dir!',
        'Bir cebirsel ifadenin terim sayısını bulmadan önce **benzer terimleri mutlaka toplayıp en sade hâle getir!**'
      ],
      formulas: [
        { label: 'Dağılma Özelliği', expr: 'a · (b + c) = ab + ac' },
        { label: 'Çarpma Kuralı', expr: '(ax) · (bx) = (a·b)x^{2}' },
        { label: 'Katsayılar Toplamı', expr: 'Değişkenlere 1 yazıldığında elde edilen değer!' }
      ],
      workedExamples: [
        {
          q: '4x^{2} − 3xy − x^{2} + 5xy − y + 8 cebirsel ifadesinin en sade hâlinin terim sayısını, katsayılar toplamını ve sabit terimini bulunuz.',
          steps: [
            'Benzer terimleri birleştirelim: (4−1)x^{2} + (−3+5)xy − y + 8 = 3x^{2} + 2xy − y + 8.',
            'Terim sayısı = 4. Sabit terim = +8.',
            'Katsayılar: 3, +2, −1, +8 ⇒ Toplam = 3 + 2 − 1 + 8 = 12.'
          ],
          answer: '4 terim | Katsayılar toplamı: 12 | Sabit terim: +8'
        },
        {
          q: 'Kenar uzunlukları (3x − 2) cm ve 4x cm olan dikdörtgenin ALANINI ve ÇEVRESİNİ veren cebirsel ifadeleri yazınız.',
          steps: [
            'Alan = 4x · (3x − 2) = 12x^{2} − 8x cm^{2}.',
            'Çevre = 2 · (4x + 3x − 2) = 2 · (7x − 2) = 14x − 4 cm.'
          ],
          answer: 'Alan: 12x^{2} − 8x cm^{2} | Çevre: 14x − 4 cm'
        },
        {
          q: '3x · (2x − 5) − 4x^{2} + 7x ifadesinin en sade hâlinde x^{2}’li terimin katsayısı ile x’li terimin katsayısının çarpımı kaçtır?',
          steps: [
            'Dağıtalım: 6x^{2} − 15x − 4x^{2} + 7x = 2x^{2} − 8x.',
            'Katsayılar 2 ve −8 ⇒ Çarpım = 2 · (−8) = −16.'
          ],
          answer: '−16'
        }
      ],
      questions: [
        {
          q: 'Şekildeki dikdörtgenin ALANINI veren cebirsel ifade aşağıdakilerden hangisidir?',
          visual: { type: 'rect', wLabel: '(4x + 3) cm', hLabel: '2x cm', title: 'Cebirsel Alan Modeli' },
          options: ['6x^{2} + 6x', '8x^{2} + 3', '8x^{2} + 6x', '12x + 6'],
          answer: 2,
          hint: '2x · (4x + 3) çarpımında 2x’i parantez içine dağıt.',
          explain: '2x · 4x + 2x · 3 = 8x^{2} + 6x.'
        },
        {
          q: '5a^{2} − 2ab − a^{2} − b + 7 − 3ab cebirsel ifadesinin EN SADE hâlinin katsayılar toplamı kaçtır?',
          options: ['3', '5', '7', '11'],
          answer: 1,
          hint: 'En sade hâli: 4a^{2} − 5ab − b + 7.',
          explain: 'Katsayılar: 4 + (−5) + (−1) + 7 = 5.'
        },
        {
          q: 'Şekildeki büyük dikdörtgenden köşedeki 2x · x’lik parça kesilip atılıyor. Kalan boyalı ALANI veren cebirsel ifade hangisidir?',
          visual: { type: 'compositeRect', W: '5x', H: '3x + 2', cutW: '2x', cutH: 'x', title: 'Cebirsel Alan Farkı' },
          options: ['13x^{2} + 10x', '15x^{2} + 10x', '13x^{2} + 2', '17x^{2} + 10x'],
          answer: 0,
          hint: 'Büyük alan = 5x(3x+2) = 15x^{2}+10x; kesilen = 2x^{2}.',
          explain: '(15x^{2} + 10x) − 2x^{2} = 13x^{2} + 10x.'
        },
        {
          q: '3x · (2x − 4) + 5x ifadesinin en sade hâlinde x’li terimin katsayısı kaçtır?',
          options: ['−12', '−7', '7', '17'],
          answer: 1,
          hint: '6x^{2} − 12x + 5x.',
          explain: '6x^{2} − 7x olduğundan x’li terimin katsayısı −7 dir.'
        },
        {
          q: 'Aşağıdaki cebirsel ifadelerden hangisinin terim sayısı 3, sabit terimi −4 ve katsayılar toplamı 2’dir?',
          options: ['5x^{2} + x − 4', '4x^{2} − 2x − 4', '7x − x − 4', '3x^{2} + 4x − 4'],
          answer: 0,
          hint: 'Her şıkkın katsayılarını topla: 5 + 1 + (−4) = 2!',
          explain: '5x^{2} + x − 4 üç terimlidir, sabit terimi −4 ve katsayılar toplamı 5 + 1 − 4 = 2 dir.'
        },
        {
          q: '(−3x) · (4y) · (−2x) çarpımının eşiti hangisidir?',
          options: ['−24x^{2}y', '24x^{2}y', '24xy^{2}', '12x^{2}y'],
          answer: 1,
          hint: '(−3)·4·(−2) = +24 ve x·x·y = x^{2}y.',
          explain: '+24x^{2}y.'
        },
        {
          q: 'Kısa kenarı (x + 2) cm, uzun kenarı kısa kenarının 3 katı olan dikdörtgenin ÇEVRESİ kaç cm’dir?',
          options: ['4x + 8', '6x + 12', '8x + 16', '8x + 8'],
          answer: 2,
          hint: 'Uzun kenar = 3x + 6. Çevre = 2 · (x + 2 + 3x + 6).',
          explain: '2 · (4x + 8) = 8x + 16.'
        },
        {
          q: 'x = −2 için 3x^{2} − 4x + 1 cebirsel ifadesinin sayısal değeri kaçtır?',
          options: ['5', '17', '21', '−3'],
          answer: 2,
          hint: 'x^{2} = (−2)^{2} = +4 ve −4·(−2) = +8!',
          explain: '3·4 − 4·(−2) + 1 = 12 + 8 + 1 = 21.'
        }
      ]
    }
  ]
};
