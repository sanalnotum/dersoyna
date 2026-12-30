/**
 * 12. SINIF MATEMATİK — Mevcut Müfredat / YKS–AYT (v3 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[12] = {
  grade: 12,
  level: 'high',
  title: '12. Sınıf Matematik',
  modelBadge: 'Mevcut Müfredat · YKS / AYT',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#e11d48',
  topics: [
    // =========================================================================
    // KONU 1: ÜSTEL FONKSİYON, 10 VE e TABANINDA LOGARİTMA VE ÖZELLİKLERİ
    // =========================================================================
    {
      id: 'g12-logaritma-ozellik',
      theme: 'SAYILAR VE CEBİR',
      title: 'Üstel Fonksiyon, 10 ve e Tabanında Logaritma ve Özellikleri',
      outcomes: [
        '12.1.2.1. Logaritma fonksiyonu ile üstel fonksiyonu ilişkilendirerek problemler çözer.',
        '12.1.2.2. 10 ve e tabanında logaritma fonksiyonunu tanımlayarak problemler çözer.',
        '12.1.2.3. Logaritma fonksiyonunun özelliklerini kullanarak işlemler yapar.'
      ],
      summary: 'Üstel fonksiyonların (aˣ) tersi olan logaritma fonksiyonunun (logₐ x) tanım kümesi, grafiği, onluk (log) ve doğal (ln) logaritma, çarpım-bölüm-kuvvet ve taban değiştirme özellikleri işlenir.',
      notes: [
        'Temel geçiş: **a^{x} = b ⇔ x = log_{a} b** (Tanım şartı: **a > 0, a ≠ 1** ve **b > 0**).',
        '**log_{10} x = log x** (onluk logaritma) ve **log_{e} x = ln x** (doğal logaritma; **ln e = 1**, **ln 1 = 0**).',
        'Özellikler: **log_{a}(x·y) = log_{a} x + log_{a} y**, **log_{a}(\\frac{x}{y}) = log_{a} x − log_{a} y**, **log_{a^{m}}(b^{n}) = \\frac{n}{m} log_{a} b**.',
        'Taban değiştirme ve zincir: **log_{a} b = \\frac{log_{c} b}{log_{c} a}**, **\\frac{1}{log_{a} b} = log_{b} a**, **a^{log_{a} b} = b**.'
      ],
      pitfalls: [
        '**log_{a}(x + y) ≠ log_{a} x + log_{a} y**! Toplama parçalanmaz; **çarpma** toplamaya dönüşür!',
        'Tanım kümesinde tabanın **1 olamayacağını (a ≠ 1)** ve hem tabanın hem içinin **kesin pozitif (> 0)** olduğunu asla unutma!'
      ],
      formulas: [
        { label: 'Üstel ↔ Logaritma', expr: 'a^{x} = b  ⇔  x = log_{a} b' },
        { label: 'Kuvvet & Taban', expr: 'log_{a^{m}}(b^{n}) = \\frac{n}{m}·log_{a} b   |   a^{log_{a} b} = b' },
        { label: 'Taban Değiştirme', expr: 'log_{a} b = \\frac{log_{c} b}{log_{c} a}   |   \\frac{1}{log_{a} b} = log_{b} a' }
      ],
      workedExamples: [
        {
          q: 'log_{3} 81 + log_{5} \\frac{1}{25} + ln e^{3} − log 100 işleminin sonucunu bulunuz.',
          steps: [
            'log_{3}(3^{4}) = 4,  log_{5}(5^{-2}) = −2,  ln(e^{3}) = 3,  log(10^{2}) = 2.',
            'Sonuç = 4 + (−2) + 3 − 2 = 3.'
          ],
          answer: '3'
        },
        {
          q: 'log 3 = a olduğuna göre log 300 ifadesini a türünden yazınız.',
          steps: [
            '300 = 3 · 100 = 3 · 10^{2}.',
            'log 300 = log 3 + log 10^{2} = a + 2.'
          ],
          answer: 'a + 2'
        },
        {
          q: 'f(x) = log_{x − 1}(7 − x) fonksiyonunun en geniş tanım kümesindeki tam sayıları bulunuz.',
          steps: [
            'Şartlar: x − 1 > 0 (x > 1), x − 1 ≠ 1 (x ≠ 2) ve 7 − x > 0 (x < 7).',
            '(1, 7) \\ {2} aralığındaki tam sayılar: 3, 4, 5, 6 (4 tane).'
          ],
          answer: '{3, 4, 5, 6}'
        }
      ],
      questions: [
        {
          q: '**log_{2} 32 + log_{3} \\frac{1}{27} − ln e^{4}** işleminin sonucu kaçtır?',
          options: ['−4', '−2', '0', '2'],
          answer: 1,
          hint: '32 = 2^{5} ve 1/27 = 3^{-3}.',
          explain: '5 + (−3) − 4 = −2.'
        },
        {
          q: '**f(x) = log_{3}(x − 2) + log_{2}(8 − x)** fonksiyonunun en geniş tanım kümesindeki TAM SAYILARIN toplamı kaçtır?',
          visual: {
            type: 'coordGraph',
            title: 'y = log₂(x − 2) Tanım Bölgesi (x > 2)',
            xMin: 0, xMax: 9, yMin: -3, yMax: 4,
            curves: [{ fn: 'log', a: 1, b: 2, r: 2, k: 0, color: '#0284c7' }],
            points: [{ x: 3, y: 0, label: '(3, 0)', color: '#e11d48', dx: 6, dy: -8 }]
          },
          options: ['20', '22', '25', '27'],
          answer: 2,
          hint: 'x − 2 > 0 ve 8 − x > 0 ⇒ 2 < x < 8.',
          explain: 'Tam sayılar 3, 4, 5, 6, 7 olup toplamları 3 + 4 + 5 + 6 + 7 = 25 tir.'
        },
        {
          q: '**log 2 = a** olduğuna göre **log 50** ifadesinin a türünden eşiti nedir?',
          options: ['1 − a', '2 − a', '2 + a', '5 − a'],
          answer: 1,
          hint: '50 = 100 / 2 olarak yaz ve log(100) = 2 kullan.',
          explain: 'log 50 = log(\\frac{100}{2}) = log 100 − log 2 = 2 − a.'
        },
        {
          q: '**log_{2} 3 · log_{3} 5 · log_{5} 16** çarpımının değeri kaçtır?',
          options: ['2', '3', '4', '8'],
          answer: 2,
          hint: 'Zincir kuralında çapraz taban ve sayılar sadeleşir: log_{2} 16!',
          explain: 'Zincir kuralıyla çarpım log_{2} 16 = log_{2}(2^{4}) = 4 tür.'
        },
        {
          q: '**f(x) = 3^{x − 1} + 2** üstel fonksiyonunun tersi olan **f^{-1}(x)** aşağıdakilerden hangisidir?',
          options: ['log_{3}(x − 2) + 1', 'log_{3}(x + 2) − 1', 'log_{3}(x − 1) + 2', 'log_{3}(x − 2) − 1'],
          answer: 0,
          hint: 'y − 2 = 3^{x − 1} eşitliğinde x i yalnız bırak.',
          explain: 'x − 1 = log_{3}(y − 2) ⇒ f^{-1}(x) = log_{3}(x − 2) + 1.'
        },
        {
          q: 'Grafiği verilen **f(x) = 2^{x} + 1** üstel fonksiyonunun y eksenini kestiği nokta ve yatay asimptotu hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'f(x) = 2ˣ + 1 Üstel Fonksiyonu',
            xMin: -3, xMax: 3, yMin: 0, yMax: 7,
            curves: [
              { fn: 'exp', a: 1, b: 2, r: 0, k: 1, color: '#0284c7' },
              { fn: 'line', a: 0, b: 1, color: '#e11d48', dashed: true, label: 'y=1', lx: -2.2, ly: 1.4 }
            ],
            points: [{ x: 0, y: 2, label: '(0, 2)', color: '#059669', dx: 8, dy: -6 }]
          },
          options: ['(0, 1) ve y = 0', '(0, 2) ve y = 1', '(0, 3) ve y = 1', '(1, 2) ve x = 1'],
          answer: 1,
          hint: 'x = 0 için f(0) = 2^{0} + 1; x → −∞ iken 2^{x} → 0.',
          explain: 'f(0) = 2 olduğundan y eksenini (0, 2) de keser ve y = 1 yatay asimptotudur.'
        },
        {
          q: '**25^{log_{5} 3} + log_{4} 8** işleminin sonucu kaçtır?',
          options: ['\\frac{15}{2}', '\\frac{19}{2}', '\\frac{21}{2}', '11'],
          answer: 2,
          hint: '25^{log_{5} 3} = 3^{2} = 9 ve log_{2^{2}}(2^{3}) = \\frac{3}{2}.',
          explain: '9 + \\frac{3}{2} = \\frac{21}{2}.'
        },
        {
          q: '**\\frac{1}{log_{2} 12} + \\frac{1}{log_{6} 12}** toplamının değeri kaçtır?',
          options: ['\\frac{1}{2}', '1', '2', 'log_{12} 8'],
          answer: 1,
          hint: '1 / log_{a} b = log_{b} a kuralıyla tabanları 12 yap!',
          explain: 'log_{12} 2 + log_{12} 6 = log_{12}(2 · 6) = log_{12} 12 = 1.'
        }
      ]
    },

    // =========================================================================
    // KONU 2: ÜSTEL-LOGARİTMİK DENKLEM, EŞİTSİZLİK VE GERÇEK HAYAT MODELLERİ
    // =========================================================================
    {
      id: 'g12-log-denklem-model',
      theme: 'SAYILAR VE CEBİR',
      title: 'Üstel-Logaritmik Denklem, Eşitsizlik ve Gerçek Hayat Modelleri',
      outcomes: [
        '12.1.3.1. Üstel, logaritmik denklemlerin ve eşitsizliklerin çözüm kümelerini bulur.',
        '12.1.3.2. Üstel ve logaritmik fonksiyonları gerçek hayat durumlarını modellemede kullanır.'
      ],
      summary: 'Üstel ve logaritmik denklem-eşitsizliklerin çözüm yöntemleri (taban yön kuralı ve tanım kümesi kesişimi) ile Richter deprem ölçeği, pH, desibel, bakteri çoğalması ve radyoaktif yarılanma modelleri işlenir.',
      notes: [
        'Logaritmik denklem çözdükten sonra bulunan her kök **orijinal denklemin tanım kümesinde (> 0)** mutlaka test edilmelidir!',
        'Eşitsizlikte **taban a > 1** ise **yön KORUNUR** (**0 < f(x) < a^{k}**); **0 < a < 1** ise **yön DEĞİŞİR** (**f(x) > a^{k}**).',
        'Richter: **M = log(\\frac{I}{I_{0}})** (1 birim artış şiddeti **10 kat**, 2 birim artış **100 kat** artırır!).',
        'pH Ölçeği: **pH = −log[H^{+}]** · Ses Düzeyi (dB): **L = 10 · log(\\frac{I}{10^{-12}})**.'
      ],
      pitfalls: [
        '**log_{2}(x − 1) + log_{2}(x − 3) = 3** denkleminde bulunan **x = −1** kökü logaritmanın içini negatif yaptığı için **ELENİR**!',
        'Logaritmik eşitsizlikte **f(x) > 0** alt sınırını unutursan çözüm aralığı −∞ a kadar yanlış gider!'
      ],
      formulas: [
        { label: 'Artan Taban (a > 1)', expr: 'log_{a} f(x) < k  ⇔  0 < f(x) < a^{k}' },
        { label: 'Azalan Taban (0 < a < 1)', expr: 'log_{a} f(x) < k  ⇔  f(x) > a^{k}' },
        { label: 'Büyüme / Yarılanma', expr: 'N(t) = N_{0} · 2^{t/T}   |   M = log(\\frac{I}{I_{0}})' }
      ],
      workedExamples: [
        {
          q: 'log_{3}(x − 2) + log_{3}(x + 4) = 3 denkleminin çözüm kümesini bulunuz.',
          steps: [
            'Tanım şartı: x > 2. Çarpım kuralı: log_{3}((x − 2)(x + 4)) = 3.',
            'x^{2} + 2x − 8 = 27 ⇒ x^{2} + 2x − 35 = 0 ⇒ (x + 7)(x − 5) = 0.',
            'x = −7 tanım şartını sağlamaz; tek kök ÇK = {5}.'
          ],
          answer: '{5}'
        },
        {
          q: 'log_{2}(3x − 5) ≤ 3 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?',
          steps: [
            'Taban 2 > 1 ⇒ 0 < 3x − 5 ≤ 2^{3} = 8.',
            '5 < 3x ≤ 13 ⇒ \\frac{5}{3} < x ≤ \\frac{13}{3}.',
            'Tam sayılar: 2, 3, 4 ⇒ Toplam = 9.'
          ],
          answer: '9'
        },
        {
          q: 'Radyoaktif bir maddenin kütlesi her 4 yılda yarıya inmektedir: m(t) = 320 · (\\frac{1}{2})^{t/4}. 12 yıl sonunda kaç gram kalır?',
          steps: [
            't = 12 ⇒ t/4 = 3 yarılanma gerçekleşir.',
            'm(12) = 320 · (\\frac{1}{2})^{3} = \\frac{320}{8} = 40 g.'
          ],
          answer: '40 gram'
        }
      ],
      questions: [
        {
          q: '**log_{2}(x − 1) + log_{2}(x − 3) = 3** denkleminin çözüm kümesi aşağıdakilerden hangisidir?',
          options: ['{-1, 5}', '{5}', '{4}', '{3, 5}'],
          answer: 1,
          hint: '(x − 1)(x − 3) = 8 denklemini çöz ve x > 3 şartını kontrol et!',
          explain: 'x^{2} − 4x − 5 = 0 ⇒ x = 5 veya x = −1. Tanım şartı x > 3 olduğundan −1 elenir, ÇK = {5}.'
        },
        {
          q: '**log_{\\frac{1}{2}}(2x − 4) ≥ −2** eşitsizliğini sağlayan kaç farklı TAM SAYI vardır?',
          visual: {
            type: 'intervalLine',
            title: 'Azalan Tabanda Eşitsizlik Çözümü',
            min: 0, max: 6,
            segs: [{ from: 2, to: 4, leftClosed: false, rightClosed: true, color: '#e11d48', label: '(2, 4]' }]
          },
          options: ['1', '2', '3', '4'],
          answer: 1,
          hint: 'Taban 1/2 < 1 olduğundan yön değişir: 0 < 2x − 4 ≤ (1/2)^{-2} = 4.',
          explain: '4 < 2x ≤ 8 ⇒ 2 < x ≤ 4. Tam sayılar 3 ve 4 olmak üzere 2 tanedir.'
        },
        {
          q: '**9^{x} − 4 · 3^{x} + 3 = 0** üstel denkleminin gerçek köklerinin toplamı kaçtır?',
          options: ['0', '1', '2', '4'],
          answer: 1,
          hint: '3^{x} = u değişken dönüşümü yap: u^{2} − 4u + 3 = 0.',
          explain: 'u = 1 ⇒ x = 0 ve u = 3 ⇒ x = 1. Kökler toplamı 0 + 1 = 1 dir.'
        },
        {
          q: 'Deprem büyüklüğü **M = log(\\frac{I}{I_{0}})** formülüyle ölçülür. **M = 6** büyüklüğündeki depremin şiddeti, **M = 4** büyüklüğündeki depremin şiddetinin kaç katıdır?',
          options: ['2 katı', '20 katı', '100 katı', '1000 katı'],
          answer: 2,
          hint: 'I_{6} / I_{4} = 10^{6} / 10^{4} = 10^{2}.',
          explain: 'Richter ölçeğinde 2 birimlik artış şiddette 10^{2} = 100 kat artış anlamına gelir.'
        },
        {
          q: 'Bir deneydeki bakteri sayısı **N(t) = 500 · 2^{t}** (t saat) olarak artmaktadır. Bakteri sayısı kaç saat sonra **16 000** olur?',
          options: ['4 saat', '5 saat', '6 saat', '8 saat'],
          answer: 1,
          hint: '500 · 2^{t} = 16 000 ⇒ 2^{t} = 32.',
          explain: '2^{t} = 32 = 2^{5} ⇒ t = 5 saat.'
        },
        {
          q: '**ln(e^{2x}) − 3 = 7** denklemini sağlayan x değeri kaçtır?',
          options: ['2', '4', '5', '10'],
          answer: 2,
          hint: 'ln(e^{2x}) = 2x özdeşliğini kullan.',
          explain: '2x − 3 = 7 ⇒ 2x = 10 ⇒ x = 5.'
        },
        {
          q: 'Kimyada **pH = −log[H^{+}]** formülüyle hesaplanan bir çözeltide **[H^{+}] = 10^{-5} mol/L** ise çözeltinin pH değeri kaçtır?',
          options: ['−5', '5', '7', '9'],
          answer: 1,
          hint: '−log(10^{-5}) = −(−5).',
          explain: 'pH = −log(10^{-5}) = −(−5) = 5.'
        },
        {
          q: '**log_{3}(x + 2) < 2** eşitsizliğinin en geniş çözüm kümesi aşağıdakilerden hangisidir?',
          visual: {
            type: 'intervalLine',
            title: 'log₃(x + 2) < 2 Çözüm Aralığı',
            min: -4, max: 9,
            segs: [{ from: -2, to: 7, leftClosed: false, rightClosed: false, color: '#0284c7', label: 'ÇK' }]
          },
          options: ['(-∞, 7)', '(-2, 7)', '[-2, 7)', '(0, 7)'],
          answer: 1,
          hint: 'Taban 3 > 1 ⇒ 0 < x + 2 < 3^{2}.',
          explain: '0 < x + 2 < 9 ⇒ −2 < x < 7, yani (-2, 7) açık aralığıdır.'
        }
      ]
    },

    // =========================================================================
    // KONU 3: SAYI DİZİLERİ, ARİTMETİK VE GEOMETRİK DİZİLER
    // =========================================================================
    {
      id: 'g12-diziler',
      theme: 'SAYILAR VE CEBİR',
      title: 'Sayı Dizileri, Aritmetik ve Geometrik Diziler',
      outcomes: [
        '12.2.1.2. Genel terimi veya indirgeme bağıntısı verilen bir sayı dizisinin terimlerini bulur.',
        '12.2.1.3. Aritmetik ve geometrik dizilerin özelliklerini kullanarak işlemler yapar.',
        '12.2.1.4. Diziler yardımıyla gerçek hayat durumları ile ilgili problemler çözer.'
      ],
      summary: 'Tanım kümesi ℤ⁺ olan sayı dizilerinin genel terimi, indirgeme bağıntısı, aritmetik dizilerde ortak fark (d) ve ilk n terim toplamı (Sₙ) ile geometrik dizilerde ortak çarpan (r) ve gerçek hayat uygulamaları işlenir.',
      notes: [
        'Bir dizinin tanım kümesi **pozitif tam sayılardır (ℤ^{+} = {1, 2, 3, ...})**; bu yüzden paydasını sıfır yapan pozitif tam sayı olmamalıdır.',
        '**Aritmetik Dizi:** **a_{n} = a_{1} + (n − 1)d**, **a_{n} − a_{k} = (n − k)d**, **S_{n} = \\frac{n}{2}(a_{1} + a_{n})**.',
        '**Geometrik Dizi:** **a_{n} = a_{1} · r^{n−1}**, **\\frac{a_{n}}{a_{k}} = r^{n−k}**, **S_{n} = a_{1} · \\frac{1 − r^{n}}{1 − r}** (r ≠ 1).',
        'Eşit uzaklıktaki terimlerin aritmetik dizide **toplamı** (**a_{1}+a_{9} = 2a_{5}**), geometrik dizide **çarpımı** (**a_{1}·a_{9} = a_{5}^{2}**) eşittir.'
      ],
      pitfalls: [
        'Geometrik dizide **b_{5} / b_{3} = r^{2} = 9** çıktığında terimler pozitif denmiyorsa **r = −3** de olabilir!',
        'Dizi sorusunda **n = 0** alınmaz; ilk terim daima **n = 1 (a_{1})** ile başlar!'
      ],
      formulas: [
        { label: 'Aritmetik Dizi', expr: 'a_{n} = a_{1} + (n − 1)d   |   S_{n} = \\frac{n}{2}(a_{1} + a_{n})' },
        { label: 'Geometrik Dizi', expr: 'a_{n} = a_{1} · r^{n−1}   |   S_{n} = a_{1}·\\frac{r^{n} − 1}{r − 1}' },
        { label: 'Orta Terim', expr: 'Arit.: 2a_{k} = a_{k−p}+a_{k+p}   |   Geom.: a_{k}^{2} = a_{k−p}·a_{k+p}' }
      ],
      workedExamples: [
        {
          q: 'Bir aritmetik dizide a_{4} + a_{10} = 36 olduğuna göre a_{7} kaçtır?',
          steps: [
            'İndisler toplamı 4 + 10 = 14 = 2 · 7 ⇒ a_{4} + a_{10} = 2a_{7}.',
            '2a_{7} = 36 ⇒ a_{7} = 18.'
          ],
          answer: '18'
        },
        {
          q: 'Pozitif terimli bir geometrik dizide b_{3} = 12 ve b_{6} = 96 ise ilk terim b_{1} kaçtır?',
          steps: [
            'r^{3} = \\frac{b_{6}}{b_{3}} = \\frac{96}{12} = 8 ⇒ r = 2.',
            'b_{3} = b_{1} · r^{2} ⇒ 12 = 4b_{1} ⇒ b_{1} = 3.'
          ],
          answer: '3'
        },
        {
          q: 'İlk n terim toplamı S_{n} = n^{2} + 3n olan dizinin 6. terimi a_{6} kaçtır?',
          steps: [
            'a_{6} = S_{6} − S_{5}.',
            'S_{6} = 36 + 18 = 54, S_{5} = 25 + 15 = 40 ⇒ a_{6} = 54 − 40 = 14.'
          ],
          answer: '14'
        }
      ],
      questions: [
        {
          q: 'Bir (a_{n}) aritmetik dizisinde **a_{3} = 11** ve **a_{8} = 31** olduğuna göre **a_{12}** kaçtır?',
          options: ['43', '45', '47', '51'],
          answer: 2,
          hint: '5d = 31 − 11 = 20 ⇒ d = 4; sonra a_{12} = a_{8} + 4d.',
          explain: 'd = 4 olduğundan a_{12} = 31 + 4·4 = 47 dir.'
        },
        {
          q: 'İlk terimi **a_{1} = 5**, ortak farkı **d = 3** olan aritmetik dizinin **ilk 10 teriminin toplamı (S_{10})** kaçtır?',
          options: ['165', '175', '185', '195'],
          answer: 2,
          hint: 'a_{10} = 5 + 9·3 = 32; sonra S_{10} = (10/2)·(5 + 32).',
          explain: 'S_{10} = 5 · (5 + 32) = 5 · 37 = 185.'
        },
        {
          q: 'Pozitif terimli bir (b_{n}) geometrik dizisinde **b_{2} = 6** ve **b_{5} = 48** olduğuna göre **b_{7}** kaçtır?',
          options: ['96', '144', '192', '384'],
          answer: 2,
          hint: 'r^{3} = 48 / 6 = 8 ⇒ r = 2; b_{7} = b_{5} · r^{2}.',
          explain: 'r = 2 olduğundan b_{7} = 48 · 2^{2} = 192 dir.'
        },
        {
          q: 'İndirgeme bağıntısı **a_{n+1} = a_{n} + 2n** ve **a_{1} = 3** olarak verilen sayı dizisinde **a_{5}** kaçtır?',
          options: ['15', '19', '23', '27'],
          answer: 2,
          hint: 'Adım adım yaz: a_{2} = 3+2, a_{3} = 5+4, a_{4} = 9+6, a_{5} = 15+8.',
          explain: 'a_{2} = 5, a_{3} = 9, a_{4} = 15, a_{5} = 15 + 8 = 23.'
        },
        {
          q: '**x + 1,  2x + 3,  4x + 1** sayıları sırasıyla bir **aritmetik dizinin** ardışık üç terimi olduğuna göre **x** kaçtır?',
          options: ['2', '3', '4', '5'],
          answer: 2,
          hint: 'Ortadaki terimin 2 katı, iki yanındakilerin toplamına eşittir.',
          explain: '2(2x + 3) = (x + 1) + (4x + 1) ⇒ 4x + 6 = 5x + 2 ⇒ x = 4 (terimler: 5, 11, 17).'
        },
        {
          q: 'Grafikte ilk 4 günü verilen kayak antrenmanında sporcu 1. gün 400 m, her gün bir önceki günden 150 m fazla kaymaktadır. **10 gün sonunda toplam** kaç metre kaymış olur?',
          visual: {
            type: 'bars',
            title: 'Günlük Kayak Mesafesi (m) — Aritmetik Artış',
            items: [
              { k: '1. Gün', v: 400 },
              { k: '2. Gün', v: 550 },
              { k: '3. Gün', v: 700 },
              { k: '4. Gün', v: 850 }
            ]
          },
          options: ['9250 m', '10 000 m', '10 750 m', '11 500 m'],
          answer: 2,
          hint: 'a_{10} = 400 + 9·150 = 1750; S_{10} = 5·(400 + 1750).',
          explain: 'S_{10} = \\frac{10}{2}(400 + 1750) = 5 · 2150 = 10 750 m.'
        },
        {
          q: 'İlk terimi **a_{1} = 3** ve ortak çarpanı **r = 2** olan geometrik dizinin **ilk 6 teriminin toplamı (S_{6})** kaçtır?',
          options: ['93', '186', '189', '192'],
          answer: 2,
          hint: 'S_{6} = 3 · (2^{6} − 1) / (2 − 1).',
          explain: 'S_{6} = 3 · (64 − 1) = 3 · 63 = 189.'
        },
        {
          q: 'Genel terimi **a_{n} = \\frac{2n + 14}{n + 1}** olan dizinin kaç terimi TAM SAYIDIR?',
          options: ['3', '4', '5', '6'],
          answer: 2,
          hint: 'a_{n} = 2 + \\frac{12}{n + 1} yaz; n ≥ 1 olduğundan n + 1 ≥ 2 olan 12 nin bölenlerini say!',
          explain: 'n + 1 ∈ {2, 3, 4, 6, 12} ⇒ n ∈ {1, 2, 3, 5, 11} olmak üzere 5 terimi tam sayıdır.'
        }
      ]
    },

    // =========================================================================
    // KONU 4: TRİGONOMETRİDE TOPLAM-FARK VE İKİ KAT AÇI FORMÜLLERİ
    // =========================================================================
    {
      id: 'g12-trigo-toplam-iki-kat',
      theme: 'GEOMETRİ',
      title: 'Trigonometride Toplam–Fark ve İki Kat Açı Formülleri',
      outcomes: [
        '12.3.1.1. İki açının ölçüleri toplamının ve farkının trigonometrik değerlerine ait formülleri oluşturarak işlemler yapar.',
        '12.3.1.2. İki kat açı formüllerini oluşturarak işlemler yapar.'
      ],
      summary: 'sin(a ± b), cos(a ± b), tan(a ± b) toplam-fark formülleri ile sin 2x, cos 2x ve tan 2x iki kat açı özdeşlikleri kurularak sadeleştirme ve birim kareli/geometrik şekil problemleri çözülür.',
      notes: [
        '**sin(a ± b) = sin a·cos b ± cos a·sin b** (işaret aynı kalır).',
        '**cos(a ± b) = cos a·cos b ∓ sin a·sin b** (işaret **TERS** döner!).',
        '**tan(a ± b) = \\frac{tan a ± tan b}{1 ∓ tan a · tan b}**.',
        '**sin 2x = 2·sin x·cos x**  |  **cos 2x = cos^{2}x − sin^{2}x = 2cos^{2}x − 1 = 1 − 2sin^{2}x**  |  **tan 2x = \\frac{2·tan x}{1 − tan^{2}x}**.'
      ],
      pitfalls: [
        '**cos(a + b)** açılımında aradaki işaret artı değil **EKSİ (−)** dir!',
        '1 − cos 2x veya 1 + cos 2x ifadelerinde **1 i yok eden** cos 2x açılımını seç: **1 − cos 2x = 2sin^{2}x** ve **1 + cos 2x = 2cos^{2}x**!'
      ],
      formulas: [
        { label: 'Sinüs & Kosinüs Toplam', expr: 'sin(a±b) = sin a cos b ± cos a sin b  |  cos(a±b) = cos a cos b ∓ sin a sin b' },
        { label: 'Tanjant Toplam', expr: 'tan(a ± b) = \\frac{tan a ± tan b}{1 ∓ tan a · tan b}' },
        { label: 'İki Kat Açı', expr: 'sin 2x = 2sin x cos x   |   cos 2x = 2cos^{2}x − 1 = 1 − 2sin^{2}x' }
      ],
      workedExamples: [
        {
          q: 'cos 15° değerini kosinüs fark formülüyle hesaplayınız.',
          steps: [
            '15° = 45° − 30° yazalım.',
            'cos(45° − 30°) = cos 45°·cos 30° + sin 45°·sin 30°.',
            '\\frac{\\sqrt{2}}{2}·\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}·\\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}.'
          ],
          answer: '\\frac{\\sqrt{6} + \\sqrt{2}}{4}'
        },
        {
          q: 'sin x − cos x = \\frac{1}{3} olduğuna göre sin 2x değeri kaçtır?',
          steps: [
            'İki tarafın karesini alalım: sin^{2}x − 2sin x cos x + cos^{2}x = \\frac{1}{9}.',
            '1 − sin 2x = \\frac{1}{9} ⇒ sin 2x = 1 − \\frac{1}{9} = \\frac{8}{9}.'
          ],
          answer: '\\frac{8}{9}'
        },
        {
          q: '\\frac{1 − cos 2x}{sin 2x} ifadesini en sade hâle getiriniz.',
          steps: [
            '1 − cos 2x = 2sin^{2}x ve sin 2x = 2sin x cos x yazalım.',
            '\\frac{2sin^{2}x}{2sin x cos x} = \\frac{sin x}{cos x} = tan x.'
          ],
          answer: 'tan x'
        }
      ],
      questions: [
        {
          q: '**sin 40° · cos 20° + cos 40° · sin 20°** işleminin sonucu kaçtır?',
          options: ['\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}', '1'],
          answer: 2,
          hint: 'sin(a + b) toplam formülünün açılımıdır!',
          explain: 'sin(40° + 20°) = sin 60° = \\frac{\\sqrt{3}}{2}.'
        },
        {
          q: '**tan x = \\frac{1}{2}** ve **tan y = \\frac{1}{3}** olduğuna göre **tan(x + y)** değeri kaçtır?',
          options: ['\\frac{5}{6}', '1', '\\frac{6}{5}', '\\frac{5}{4}'],
          answer: 1,
          hint: 'tan(x + y) = (1/2 + 1/3) / (1 − 1/6).',
          explain: '\\frac{5/6}{1 − 1/6} = \\frac{5/6}{5/6} = 1.'
        },
        {
          q: 'Dar açı x için **sin x = \\frac{3}{5}** olduğuna göre **sin 2x** değeri kaçtır?',
          visual: { type: 'rightTriangle', title: 'sin x = 3/5 Dik Üçgeni', opp: '3', adj: '4', hyp: '5', angle: 'x', verts: ['A', 'B', 'C'] },
          options: ['\\frac{12}{25}', '\\frac{18}{25}', '\\frac{24}{25}', '\\frac{7}{25}'],
          answer: 2,
          hint: '3-4-5 üçgeninden cos x = 4/5 ⇒ sin 2x = 2·sin x·cos x.',
          explain: 'sin 2x = 2 · \\frac{3}{5} · \\frac{4}{5} = \\frac{24}{25}.'
        },
        {
          q: 'Şekildeki 3×3 birim kareli ızgarada sol alt köşeden çizilen iki doğru parçası arasındaki **α açısı** için **tan α** değeri kaçtır?',
          visual: {
            type: 'quadShape',
            variant: 'rectGrid',
            title: '3×3 Birim Kareli Izgarada tan α',
            cols: 3, rows: 3,
            lines: [
              [0, 3, 3, 0, '#0284c7'],
              [0, 3, 3, 2, '#e11d48']
            ],
            marks: [
              { x: 1.5, y: 2.05, t: 'α', color: '#059669' },
              { x: 2.3, y: 2.75, t: 'β', color: '#e11d48' }
            ]
          },
          options: ['\\frac{1}{3}', '\\frac{1}{2}', '\\frac{2}{3}', '\\frac{3}{4}'],
          answer: 1,
          hint: 'Alttaki dik üçgende tan β = 1/3 ve büyük üçgende tan(α + β) = 3/3 = 1 (45°)!',
          explain: 'α = 45° − β ⇒ tan α = \\frac{1 − 1/3}{1 + 1/3} = \\frac{2/3}{4/3} = \\frac{1}{2}.'
        },
        {
          q: 'x ∈ (0, \\frac{π}{2}) ve **cos 2x = \\frac{7}{25}** olduğuna göre **sin x** değeri kaçtır?',
          options: ['\\frac{3}{5}', '\\frac{4}{5}', '\\frac{2}{5}', '\\frac{7}{10}'],
          answer: 0,
          hint: 'cos 2x = 1 − 2sin^{2}x özdeşliğini kullan.',
          explain: '1 − 2sin^{2}x = \\frac{7}{25} ⇒ 2sin^{2}x = \\frac{18}{25} ⇒ sin^{2}x = \\frac{9}{25} ⇒ sin x = \\frac{3}{5}.'
        },
        {
          q: '**cos 75° · cos 15° + sin 75° · sin 15°** işleminin sonucu kaçtır?',
          options: ['0', '\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{3}}{2}'],
          answer: 1,
          hint: 'cos(a − b) = cos a cos b + sin a sin b.',
          explain: 'cos(75° − 15°) = cos 60° = \\frac{1}{2}.'
        },
        {
          q: '**\\frac{sin 2x}{1 + cos 2x}** ifadesinin en sade hâli aşağıdakilerden hangisidir?',
          options: ['sin x', 'cos x', 'tan x', 'cot x'],
          answer: 2,
          hint: '1 + cos 2x = 2cos^{2}x yaz.',
          explain: '\\frac{2sin x cos x}{2cos^{2}x} = \\frac{sin x}{cos x} = tan x.'
        },
        {
          q: '**tan x = 3** olduğuna göre **tan 2x** değeri kaçtır?',
          options: ['−\\frac{3}{4}', '\\frac{3}{4}', '−\\frac{6}{5}', '\\frac{3}{2}'],
          answer: 0,
          hint: 'tan 2x = (2·tan x) / (1 − tan^{2}x).',
          explain: 'tan 2x = \\frac{2 · 3}{1 − 9} = \\frac{6}{−8} = −\\frac{3}{4}.'
        }
      ]
    },

    // =========================================================================
    // KONU 5: TRİGONOMETRİK DENKLEMLER VE ANALİTİK DÖNÜŞÜMLER
    // =========================================================================
    {
      id: 'g12-trigo-denklem-donusum',
      theme: 'GEOMETRİ',
      title: 'Trigonometrik Denklemler ve Analitik Dönüşümler',
      outcomes: [
        '12.3.2.1. Trigonometrik denklemlerin çözüm kümelerini bulur.',
        '12.4.1.1. Analitik düzlemde koordinatları verilen bir noktanın öteleme, dönme ve simetri dönüşümleri altındaki görüntüsünün koordinatlarını bulur.'
      ],
      summary: 'Sinüs, kosinüs, tanjant ve kotanjant denklemlerinin genel ve sınırlı aralıktaki çözüm kümeleri ile analitik düzlemde noktanın öteleme, 90°/180°/270° dönme ve eksen/doğru simetrisi dönüşümleri çalışılır.',
      notes: [
        '**sin x = sin α ⇒ x = α + 2kπ** veya **x = (π − α) + 2kπ** (k ∈ ℤ).',
        '**cos x = cos α ⇒ x = α + 2kπ** veya **x = −α + 2kπ** · **tan x = tan α ⇒ x = α + kπ**.',
        '**a·sin x + b·cos x = c** denkleminin gerçek kökü olması için **|c| ≤ \\sqrt{a^{2} + b^{2}}** şartı sağlanmalıdır.',
        'Nokta dönüşümleri **P(x, y)** için: Öteleme **(x+a, y+b)** · x ekseni simetri **(x, −y)** · y ekseni **(−x, y)** · y = x simetri **(y, x)** · Orijin etrafında **+90° dönme (−y, x)**, **−90° dönme (y, −x)**, **180° (−x, −y)**.'
      ],
      pitfalls: [
        'Trigonometrik denklemde her iki tarafı **sin x** veya **cos x** e bölerek sadeleştirme yapma; **kök kaybedersin**! Ortak paranteze al!',
        'Pozitif yön **saat yönünün TERSİDİR**: +90° dönmede **(x, y) → (−y, x)** olur; işaret sırasını karıştırma!'
      ],
      formulas: [
        { label: 'Sinüs / Kosinüs', expr: 'sin x = sin α ⇒ α+2kπ, (π−α)+2kπ  |  cos x = cos α ⇒ ±α+2kπ' },
        { label: 'Lineer Kök Şartı', expr: 'a·sin x + b·cos x = c  ⇒  |c| ≤ \\sqrt{a^{2} + b^{2}}' },
        { label: '90° Dönme & Simetri', expr: 'R_{+90°}(x, y) = (−y, x)   |   S_{y=x}(x, y) = (y, x)' }
      ],
      workedExamples: [
        {
          q: 'sin(2x) = \\frac{\\sqrt{3}}{2} denkleminin [0, π) aralığındaki köklerini bulunuz.',
          steps: [
            'sin 60° = \\frac{\\sqrt{3}}{2} ⇒ 2x = 60° + 360°k  veya  2x = 120° + 360°k.',
            'x = 30° + 180°k  veya  x = 60° + 180°k.',
            '[0°, 180°) aralığındaki kökler: 30° (\\frac{π}{6}) ve 60° (\\frac{π}{3}).'
          ],
          answer: '{\\frac{π}{6}, \\frac{π}{3}}'
        },
        {
          q: 'A(4, −1) noktasının orijin etrafında pozitif yönde 90° döndürülüp 2 birim sağa ötelenmesiyle oluşan noktayı bulunuz.',
          steps: [
            '+90° dönme: (4, −1) → (−(−1), 4) = (1, 4).',
            '2 birim sağa öteleme: (1 + 2, 4) = (3, 4).'
          ],
          answer: '(3, 4)'
        },
        {
          q: 'P(−2, 5) noktasının A(1, 3) noktasına göre simetriği olan P′ noktasını bulunuz.',
          steps: [
            'Noktaya göre simetride orta nokta A dır: P′ = (2a − x, 2b − y).',
            'P′ = (2·1 − (−2), 2·3 − 5) = (4, 1).'
          ],
          answer: '(4, 1)'
        }
      ],
      questions: [
        {
          q: 'Birim çemberde gösterilen **sin x = \\frac{1}{2}** denkleminin **[0, 2π)** aralığındaki köklerinin toplamı kaçtır?',
          visual: { type: 'unitCircle', title: 'sin x = 1/2 (I. ve II. Bölge)', deg: 30, pointLabel: '30° ve 150°' },
          options: ['\\frac{π}{2}', 'π', '\\frac{3π}{2}', '2π'],
          answer: 1,
          hint: 'Kökler 30° (π/6) ve 150° (5π/6) dir.',
          explain: '\\frac{π}{6} + \\frac{5π}{6} = \\frac{6π}{6} = π.'
        },
        {
          q: '**cos(2x) = \\frac{1}{2}** denkleminin **[0, π]** kapalı aralığında kaç farklı gerçek kökü vardır?',
          options: ['1', '2', '3', '4'],
          answer: 1,
          hint: '2x ∈ [0, 2π] aralığında cos(2x) = 1/2 olan iki açı vardır: 60° ve 300°.',
          explain: '2x = 60° ⇒ x = 30° ve 2x = 300° ⇒ x = 150° olmak üzere 2 farklı kök vardır.'
        },
        {
          q: '**tan x = \\sqrt{3}** denkleminin **[0, 360°)** aralığındaki EN BÜYÜK kökü kaç derecedir?',
          options: ['60°', '120°', '240°', '300°'],
          answer: 2,
          hint: 'tan x = tan 60° ⇒ x = 60° + 180°·k.',
          explain: 'k = 0 için 60°, k = 1 için 240° en büyük köktür.'
        },
        {
          q: 'Analitik düzlemde **A(3, −2)** noktası **4 birim sola** ve **5 birim yukarı** ötelenirse oluşan A′ noktasının koordinatları hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'A(3, −2) Noktasının Ötelenmesi',
            xMin: -3, xMax: 5, yMin: -3, yMax: 5,
            curves: [],
            points: [
              { x: 3, y: -2, label: 'A(3, −2)', color: '#0284c7', dx: -44, dy: 14 },
              { x: -1, y: 3, label: 'A′(?, ?)', color: '#e11d48', dx: 8, dy: 4 }
            ]
          },
          options: ['(7, 3)', '(−1, 3)', '(−1, −7)', '(7, −7)'],
          answer: 1,
          hint: 'Sola 4 ⇒ x − 4; yukarı 5 ⇒ y + 5.',
          explain: 'A′ = (3 − 4, −2 + 5) = (−1, 3).'
        },
        {
          q: '**P(2, 5)** noktasının orijin etrafında **pozitif yönde (saat yönünün tersine) 90°** döndürülmesiyle elde edilen nokta hangisidir?',
          options: ['(5, −2)', '(−5, 2)', '(−2, −5)', '(5, 2)'],
          answer: 1,
          hint: 'R_{+90°}(x, y) = (−y, x).',
          explain: '(2, 5) → (−5, 2).'
        },
        {
          q: '**B(−4, 3)** noktasının önce **x eksenine göre** simetriği C, sonra C nin **y = x doğrusuna göre** simetriği D alınıyor. D noktasının koordinatları nedir?',
          options: ['(3, −4)', '(−3, 4)', '(−3, −4)', '(4, −3)'],
          answer: 2,
          hint: 'x eksenine simetri y nin işaretini değiştirir; y = x e simetri x ile y yi yer değiştirir.',
          explain: 'B(−4, 3) → C(−4, −3) → D(−3, −4).'
        },
        {
          q: '**2sin^{2}x − sin x = 0** denkleminin **[0, 2π)** aralığında kaç farklı gerçek kökü vardır?',
          options: ['2', '3', '4', '5'],
          answer: 2,
          hint: 'sin x · (2sin x − 1) = 0 şeklinde çarpanlara ayır (sadeleştirme yapma!).',
          explain: 'sin x = 0 ⇒ {0, π} (2 kök) ve sin x = \\frac{1}{2} ⇒ {\\frac{π}{6}, \\frac{5π}{6}} (2 kök). Toplam 4 kök.'
        },
        {
          q: '**3·sin x + 4·cos x = m − 1** denkleminin gerçek çözüm kümesinin BOŞ OLMAMASI için m nin alabileceği EN BÜYÜK tam sayı kaçtır?',
          options: ['4', '5', '6', '8'],
          answer: 2,
          hint: '|m − 1| ≤ \\sqrt{3^{2} + 4^{2}} = 5 eşitsizliğini çöz.',
          explain: '−5 ≤ m − 1 ≤ 5 ⇒ −4 ≤ m ≤ 6 olduğundan en büyük tam sayı 6 dır.'
        }
      ]
    }
  ]
};
