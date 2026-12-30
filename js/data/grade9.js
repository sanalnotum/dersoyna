/**
 * 9. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v3 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ülke Geneli Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[9] = {
  grade: 9,
  level: 'high',
  title: '9. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ülke Geneli Ortak Yazılı',
  accent: '#0284c7',
  topics: [
    // =========================================================================
    // KONU 1: SAYI KÜMELERİNİN ÖZELLİKLERİ VE GERÇEK SAYI ARALIKLARI
    // =========================================================================
    {
      id: 'g9-sayi-kumeleri',
      theme: 'SAYILAR',
      title: 'Sayı Kümelerinin Özellikleri ve Gerçek Sayı Aralıkları',
      outcomes: [
        'MAT.9.1.3. Farklı sayı kümelerinin özellikleri hakkında muhakeme yapabilme.'
      ],
      summary: 'Doğal (ℕ), tam (ℤ), rasyonel (ℚ), irrasyonel (𝕀) ve gerçek (ℝ) sayı kümelerinin kapsam ilişkileri, yoğunluk özelliği ve sayı doğrusu üzerindeki açık, kapalı, yarı açık aralıkların kesişim-birleşim-fark işlemleri incelenir.',
      notes: [
        'Kapsama zinciri: **ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ** ve **ℝ = ℚ ∪ 𝕀**, **ℚ ∩ 𝕀 = ∅** (hiçbir sayı hem rasyonel hem irrasyonel olamaz).',
        'Sıfırdan farklı bir rasyonel sayı ile bir irrasyonel sayının **toplamı, farkı, çarpımı ve bölümü daima İRRASYONELDİR**.',
        'İki irrasyonel sayının toplamı veya çarpımı rasyonel olabilir: **\\sqrt{2} + (-\\sqrt{2}) = 0** ve **\\sqrt{2} · \\sqrt{8} = 4**.',
        'Aralıklarda köşeli parantez **[a, b]** uç noktaların dahil (**≤**), yuvarlak parantez **(a, b)** hariç (**<**) olduğunu gösterir.'
      ],
      pitfalls: [
        'Fark işleminde sınır noktasına dikkat: **A = (-4, 6]** ve **B = [-9, 2)** ise **2 ∉ B** olduğundan **2 ∈ A \\ B** olur; yani **A \\ B = [2, 6]** dır!',
        'Sonsuzluk simgeleri (**−∞** ve **+∞**) gerçek sayı olmadığı için daima **yuvarlak parantez** ile yazılır: **[3, ∞)**.'
      ],
      formulas: [
        { label: 'Gerçek Sayılar', expr: 'ℝ = ℚ ∪ 𝕀   ve   ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ' },
        { label: 'Kapalı / Açık Aralık', expr: '[a, b] = {x ∈ ℝ : a ≤ x ≤ b}   |   (a, b) = {x ∈ ℝ : a < x < b}' },
        { label: 'Yoğunluk Özelliği', expr: 'a < b ∈ ℝ  ⇒  a < \\frac{a + b}{2} < b' }
      ],
      workedExamples: [
        {
          q: 'A = [-3, 4) ve B = (1, 7] gerçek sayı aralıkları için A ∩ B ve A ∪ B kümelerindeki tam sayı adetlerini bulunuz.',
          steps: [
            'Kesişim (her iki aralıkta ortak): alt sınırların büyüğü 1 (açık), üst sınırların küçüğü 4 (açık) ⇒ A ∩ B = (1, 4).',
            '(1, 4) aralığındaki tam sayılar: 2 ve 3 olmak üzere **2 tane**dir.',
            'Birleşim (en geniş kapsama): A ∪ B = [-3, 7] ⇒ tam sayı adedi 7 − (−3) + 1 = **11 tane**dir.'
          ],
          answer: 'A ∩ B de 2 tam sayı, A ∪ B de 11 tam sayı vardır.'
        },
        {
          q: 'x ∈ [-2, 5) ve y ∈ (-1, 3] gerçek sayıları için 2x − y ifadesinin alabileceği en büyük tam sayı değeri kaçtır?',
          steps: [
            '−2 ≤ x < 5 eşitsizliğini 2 ile çarpalım: −4 ≤ 2x < 10.',
            '−1 < y ≤ 3 eşitsizliğini −1 ile çarpalım (yön değişir!): −3 ≤ −y < 1.',
            'Taraf tarafa toplayalım: −7 ≤ 2x − y < 11 ⇒ En büyük tam sayı **10** olur.'
          ],
          answer: '10'
        },
        {
          q: '\\frac{1}{3} ile \\frac{1}{2} arasında bir rasyonel ve bir irrasyonel sayı belirleyiniz.',
          steps: [
            'Rasyonel sayı için aritmetik ortalama alınır: \\frac{\\frac{1}{3} + \\frac{1}{2}}{2} = \\frac{5}{12} ∈ ℚ.',
            'İrrasyonel sayı için kareleri karşılaştıralım: (\\frac{1}{3})^{2} = \\frac{1}{9} ≈ 0,111 ve (\\frac{1}{2})^{2} = 0,25.',
            '0,111 < 0,2 < 0,25 olduğundan \\sqrt{0,2} = \\frac{\\sqrt{5}}{5} ∈ 𝕀 bu aralıktadır.'
          ],
          answer: 'Rasyonel: \\frac{5}{12}  |  İrrasyonel: \\frac{\\sqrt{5}}{5}'
        }
      ],
      questions: [
        {
          q: 'Sayı doğrusunda gösterilen A = [-3, 5) ve B = (1, 7] aralıkları için **A ∩ B** aralığında kaç tane TAM SAYI vardır?',
          visual: {
            type: 'intervalLine',
            title: 'A = [−3, 5) ve B = (1, 7] Aralıkları',
            min: -4, max: 8,
            segs: [
              { from: -3, to: 5, leftClosed: true, rightClosed: false, color: '#0284c7', label: 'A' },
              { from: 1, to: 7, leftClosed: false, rightClosed: true, color: '#e11d48', label: 'B' }
            ]
          },
          options: ['2', '3', '4', '5'],
          answer: 1,
          hint: 'A ∩ B = (1, 5) aralığının uç noktaları dahil değildir!',
          explain: 'Ortak aralık (1, 5) dir. Bu aralıktaki tam sayılar 2, 3 ve 4 olmak üzere 3 tanedir.'
        },
        {
          q: 'Sayı kümeleriyle ilgili aşağıdaki ifadelerden hangisi HER ZAMAN doğrudur?',
          options: [
            'İki irrasyonel sayının toplamı irrasyoneldir.',
            'İki irrasyonel sayının çarpımı irrasyoneldir.',
            'Sıfırdan farklı bir rasyonel sayı ile bir irrasyonel sayının çarpımı irrasyoneldir.',
            'Her tam sayı bir doğal sayıdır.'
          ],
          answer: 2,
          hint: 'Ters örnek dene: √2 + (−√2) = 0 ve √2 · √8 = 4 rasyoneldir.',
          explain: 'q ∈ ℚ \\ {0} ve i ∈ 𝕀 iken q·i rasyonel olsaydı i = (q·i)/q rasyonel çıkardı (çelişki). Dolayısıyla q·i daima irrasyoneldir.'
        },
        {
          q: 'Bir dağ istasyonunda gündüz sıcaklıkları A = (-4, 6] °C, gece sıcaklıkları B = [-9, 2) °C aralığındadır. Yalnızca gündüz ölçülebilen (**A \\ B**) sıcaklık aralığı hangisidir?',
          visual: {
            type: 'intervalLine',
            title: 'Gündüz A = (−4, 6] ve Gece B = [−9, 2)',
            min: -10, max: 7,
            segs: [
              { from: -9, to: 2, leftClosed: true, rightClosed: false, color: '#64748b', label: 'Gece (B)' },
              { from: 2, to: 6, leftClosed: true, rightClosed: true, color: '#059669', label: 'A \\ B' }
            ]
          },
          options: ['(2, 6]', '[2, 6]', '[2, 6)', '(-4, 2]'],
          answer: 1,
          hint: '2 sayısı A da var ama B de YOK (yuvarlak parantez)! O hâlde farkta kalır.',
          explain: 'B aralığı 2 yi kapsamadığından 2 ∈ A \\ B olur. Dolayısıyla A \\ B = [2, 6] kapalı aralığıdır.'
        },
        {
          q: 'a = \\sqrt{12}, b = 3\\sqrt{3} ve c = \\sqrt{27} − 2\\sqrt{3} olduğuna göre aşağıdaki ifadelerden hangisi bir RASYONEL sayıdır?',
          options: ['a + b', 'a + c', 'b − c', '\\frac{a}{c}'],
          answer: 3,
          hint: 'Tüm sayıları √3 cinsinden yaz: a = 2√3, b = 3√3, c = √3.',
          explain: 'a = 2\\sqrt{3}, c = 3\\sqrt{3} − 2\\sqrt{3} = \\sqrt{3} olduğundan \\frac{a}{c} = \\frac{2\\sqrt{3}}{\\sqrt{3}} = 2 ∈ ℚ.'
        },
        {
          q: 'x ∈ [-2, 4) ve y ∈ (-1, 3] gerçek sayıları için **2x − y** ifadesinin alabileceği EN BÜYÜK tam sayı değeri kaçtır?',
          options: ['7', '8', '9', '10'],
          answer: 1,
          hint: '−4 ≤ 2x < 8 ve −3 ≤ −y < 1 eşitsizliklerini taraf tarafa topla.',
          explain: '−4 ≤ 2x < 8 ve −3 ≤ −y < 1 toplanırsa −7 ≤ 2x − y < 9 elde edilir. En büyük tam sayı 8 dir.'
        },
        {
          q: 'Gerçek sayılar kümesinde **(-∞, 3] ∩ (-2, ∞)** aralığında bulunan tam sayıların toplamı kaçtır?',
          options: ['3', '5', '6', '7'],
          answer: 1,
          hint: 'Kesişim (-2, 3] aralığıdır. −2 hariç, 3 dahildir.',
          explain: '(-2, 3] aralığındaki tam sayılar −1, 0, 1, 2, 3 tür. Toplamları = −1 + 0 + 1 + 2 + 3 = 5.'
        },
        {
          q: 'Bir kayak pistinin güvenlik bölgesi [-5, 3) ∪ [1, 8) olarak belirlenmiştir. Bu birleşim kümesinin en sade yazılışı hangisidir?',
          options: ['[1, 3)', '[-5, 8]', '[-5, 8)', '(-5, 8)'],
          answer: 2,
          hint: 'İki aralık [1, 3) bölgesinde üst üste bindiği için kesintisiz tek aralık oluşturur.',
          explain: 'En küçük sınır −5 (dahil), en büyük sınır 8 (hariç) olduğundan birleşim [-5, 8) olur.'
        },
        {
          q: 'x ve y pozitif tam sayılar olmak üzere **x · y = 24** ise **x + y** toplamının alabileceği EN BÜYÜK değer ile EN KÜÇÜK değerin farkı kaçtır?',
          options: ['11', '13', '15', '17'],
          answer: 2,
          hint: 'Sayılar uzaklaştıkça toplam büyür (1 ve 24), yaklaştıkça küçülür (4 ve 6).',
          explain: 'En büyük toplam: 1 + 24 = 25; en küçük toplam: 4 + 6 = 10. Fark = 25 − 10 = 15.'
        }
      ]
    },

    // =========================================================================
    // KONU 2: GERÇEK SAYILARIN İŞLEM ÖZELLİKLERİ VE CEBİRSEL ÖZDEŞLİKLER
    // =========================================================================
    {
      id: 'g9-islem-ozellikleri',
      theme: 'SAYILAR',
      title: 'Gerçek Sayıların İşlem Özellikleri ve Cebirsel Özdeşlikler',
      outcomes: [
        'MAT.9.1.4. Gerçek sayıların işlem özelliklerini cebirsel olarak ifade etmede analojik akıl yürütebilme.'
      ],
      summary: 'Gerçek sayılarda toplama ve çarpma işlemlerinin kapalılık, değişme, birleşme, etkisiz eleman, ters eleman ve dağılma özellikleri incelenir; bu özellikler analojik olarak cebirsel özdeşliklere ve pratik hesaplamalara aktarılır.',
      notes: [
        'Toplamada etkisiz eleman **0**, a nın tersi **−a** dır. Çarpmada etkisiz eleman **1**, a ≠ 0 için tersi **\\frac{1}{a}** dır.',
        '**0 sayısının çarpmaya göre tersi YOKTUR** çünkü 0 · x = 1 eşitliğini sağlayan gerçek sayı yoktur.',
        'Dağılma özelliği **a · (b + c) = a·b + a·c**, ortak çarpan parantezine almanın ve özdeşliklerin temelidir.',
        'Temel özdeşlikler: **(a ± b)^{2} = a^{2} ± 2ab + b^{2}** ve **a^{2} − b^{2} = (a − b)(a + b)**.'
      ],
      pitfalls: [
        '**(a + b)^{2} = a^{2} + b^{2} DEĞİLDİR!** Ortadaki **+2ab** terimini sakın unutma!',
        'Doğal sayılar kümesi (ℕ) çıkarma ve bölme işlemlerine göre **kapalı değildir** (ör. 3 − 7 = −4 ∉ ℕ).'
      ],
      formulas: [
        { label: 'İki Kare Farkı', expr: 'a^{2} − b^{2} = (a − b) · (a + b)' },
        { label: 'Tam Kare Toplam', expr: 'a^{2} + b^{2} = (a + b)^{2} − 2ab = (a − b)^{2} + 2ab' },
        { label: 'Ters Elemanlar', expr: 'a + (−a) = 0   |   a · \\frac{1}{a} = 1  (a ≠ 0)' }
      ],
      workedExamples: [
        {
          q: '2026^{2} − 2024^{2} işleminin sonucunu iki kare farkı özdeşliğiyle bulunuz.',
          steps: [
            'a^{2} − b^{2} = (a − b)(a + b) kuralını uygulayalım.',
            '(2026 − 2024) · (2026 + 2024) = 2 · 4050 = 8100.'
          ],
          answer: '8100'
        },
        {
          q: 'a − b = 6 ve a · b = 10 olduğuna göre a^{2} + b^{2} değerini bulunuz.',
          steps: [
            '(a − b)^{2} = a^{2} − 2ab + b^{2} özdeşliğini yazalım.',
            '6^{2} = a^{2} + b^{2} − 2·10 ⇒ 36 = a^{2} + b^{2} − 20 ⇒ a^{2} + b^{2} = 56.'
          ],
          answer: '56'
        },
        {
          q: 'x + \\frac{1}{x} = 5 olduğuna göre x^{2} + \\frac{1}{x^{2}} değerini bulunuz.',
          steps: [
            'Eşitliğin her iki tarafının karesini alalım: (x + \\frac{1}{x})^{2} = 5^{2}.',
            'x^{2} + 2·x·\\frac{1}{x} + \\frac{1}{x^{2}} = 25 ⇒ x^{2} + 2 + \\frac{1}{x^{2}} = 25.',
            'x^{2} + \\frac{1}{x^{2}} = 25 − 2 = 23.'
          ],
          answer: '23'
        }
      ],
      questions: [
        {
          q: 'Kenar uzunlukları (a + b) ve (a − b) olan dikdörtgenin alanı iki kare farkını modeller. Buna göre **2027^{2} − 2023^{2}** işleminin sonucu kaçtır?',
          visual: { type: 'rect', wLabel: 'a + b', hLabel: 'a − b', title: 'Alan = a² − b²', sub: 'İki Kare Farkı Modeli' },
          options: ['8100', '12 150', '16 200', '18 200'],
          answer: 2,
          hint: '(2027 − 2023) · (2027 + 2023) çarpımını hesapla.',
          explain: '(2027 − 2023)(2027 + 2023) = 4 · 4050 = 16 200.'
        },
        {
          q: 'Dağılma özelliği kullanılarak **37 · 98 + 37 · 2** işleminin sonucu pratik yoldan kaç bulunur?',
          options: ['370', '3626', '3700', '3774'],
          answer: 2,
          hint: 'Ortak çarpan 37 parantezine al: 37 · (98 + 2).',
          explain: '37 · (98 + 2) = 37 · 100 = 3700.'
        },
        {
          q: 'a + b = 9 ve a · b = 14 olduğuna göre **a^{2} + b^{2}** değeri kaçtır?',
          options: ['49', '53', '67', '81'],
          answer: 1,
          hint: 'a^{2} + b^{2} = (a + b)^{2} − 2ab formülünü kullan.',
          explain: '9^{2} − 2·14 = 81 − 28 = 53.'
        },
        {
          q: 'Toplama işlemine göre tersi **−5** olan gerçek sayı x, çarpma işlemine göre tersi **\\frac{2}{3}** olan gerçek sayı y ise **x · y** kaçtır?',
          options: ['\\frac{10}{3}', '-\\frac{15}{2}', '\\frac{15}{2}', '10'],
          answer: 2,
          hint: 'x + (−5) = 0 ⇒ x = 5;  y · \\frac{2}{3} = 1 ⇒ y = \\frac{3}{2}.',
          explain: 'x = 5 ve y = \\frac{3}{2} olduğundan x · y = 5 · \\frac{3}{2} = \\frac{15}{2}.'
        },
        {
          q: 'x − \\frac{1}{x} = 4 olduğuna göre **x^{2} + \\frac{1}{x^{2}}** ifadesinin değeri kaçtır?',
          options: ['14', '16', '18', '20'],
          answer: 2,
          hint: '(x − \\frac{1}{x})^{2} = x^{2} − 2 + \\frac{1}{x^{2}}.',
          explain: 'x^{2} − 2 + \\frac{1}{x^{2}} = 16 ⇒ x^{2} + \\frac{1}{x^{2}} = 16 + 2 = 18.'
        },
        {
          q: 'Aşağıdaki sayı kümelerinden hangisinde **ÇIKARMA** işlemine göre kapalılık özelliği SAĞLANIR?',
          options: ['Doğal sayılar (ℕ)', 'Pozitif tam sayılar (ℤ^{+})', 'Tam sayılar (ℤ)', 'Asal sayılar'],
          answer: 2,
          hint: 'Herhangi iki elemanın farkı yine aynı kümede kalmalıdır.',
          explain: 'İki tam sayının farkı her zaman bir tam sayıdır; ℕ, ℤ^{+} ve asal sayılarda çıkarma küme dışına çıkabilir.'
        },
        {
          q: '**(2\\sqrt{5} − \\sqrt{3}) · (2\\sqrt{5} + \\sqrt{3})** işleminin sonucu kaçtır?',
          options: ['7', '17', '19', '23'],
          answer: 1,
          hint: 'Eşlenik çarpımı = (2\\sqrt{5})^{2} − (\\sqrt{3})^{2}.',
          explain: '(2\\sqrt{5})^{2} − (\\sqrt{3})^{2} = 4·5 − 3 = 20 − 3 = 17.'
        },
        {
          q: 'Bir kenarı (2x + 3) br olan kare şeklindeki kayak platformunun köşesinden bir kenarı (x − 1) br olan kare kesiliyor. Kalan alanın çarpanlara ayrılmış biçimi hangisidir?',
          visual: { type: 'compositeRect', W: '2x + 3', H: '2x + 3', cutW: 'x − 1', cutH: 'x − 1', title: 'Kareden Kare Kesme Modeli' },
          options: ['(x + 2)(3x + 2)', '(x + 4)(3x + 2)', '(x + 4)(3x + 4)', '(x + 2)(3x + 4)'],
          answer: 1,
          hint: '[(2x + 3) − (x − 1)] · [(2x + 3) + (x − 1)] açılımında eksiyi dağıt!',
          explain: '(2x + 3 − x + 1)(2x + 3 + x − 1) = (x + 4)(3x + 2).'
        }
      ]
    },

    // =========================================================================
    // KONU 3: DOĞRUSAL FONKSİYONLAR VE NİTEL ÖZELLİKLERİ
    // =========================================================================
    {
      id: 'g9-dogrusal-fonksiyon',
      theme: 'NİCELİKLER VE DEĞİŞİMLER',
      title: 'Doğrusal Fonksiyonlar ve Nitel Özellikleri',
      outcomes: [
        'MAT.9.2.1. Gerçek sayılarda f(x) = x doğrusal referans fonksiyonu ve g(x) = a·f(x ± r) ± k (a ≠ 0) doğrusal fonksiyonlarının nitel özelliklerine ilişkin matematiksel muhakeme yapabilme.'
      ],
      summary: 'Doğrusal referans fonksiyon f(x) = x ten dikey ölçekleme (a), yatay öteleme (r) ve dikey öteleme (k) ile elde edilen g(x) = ax + b fonksiyonlarının eğimi, artanlığı/azalanlığı, sıfırı, işareti, bire birliği ve grafiği analiz edilir.',
      notes: [
        '**g(x) = ax + b (a ≠ 0)** fonksiyonunda **a > 0** ise fonksiyon ℝ de **artan**, **a < 0** ise **azalandır**.',
        'Fonksiyonun **sıfırı** (x eksenini kestiği nokta) **ax + b = 0 ⇒ x = −\\frac{b}{a}** değeridir.',
        'Dönüşüm: **f(x) = x** ten **g(x) = a·f(x − r) + k** elde edilirken **r > 0** grafiği **sağa**, **k > 0** grafiği **yukarı** öteler.',
        'a ≠ 0 için her doğrusal fonksiyon **bire bir ve örtendir**; tanım ve görüntü kümesi tüm gerçek sayılardır (ℝ).'
      ],
      pitfalls: [
        '**f(x − 2)** grafiği 2 birim sola DEĞİL, **2 birim SAĞA** öteler! İçerideki işaret ters çalışır.',
        'Kapalı bir **[m, n]** aralığında **azalan** (a < 0) doğrusal fonksiyonun en büyük değeri sol uçta **f(m)**, en küçük değeri sağ uçta **f(n)** dir!'
      ],
      formulas: [
        { label: 'Doğrusal Dönüşüm', expr: 'g(x) = a · f(x − r) + k = ax + (k − ar)' },
        { label: 'Fonksiyonun Sıfırı', expr: 'g(x) = 0  ⇒  x = −\\frac{b}{a}' },
        { label: 'İki Noktadan Eğim', expr: 'a = \\frac{y_{2} − y_{1}}{x_{2} − x_{1}}' }
      ],
      workedExamples: [
        {
          q: 'Grafiği A(1, 5) ve B(3, 11) noktalarından geçen g(x) doğrusal fonksiyonunun kuralını ve sıfırını bulunuz.',
          steps: [
            'Eğim: a = \\frac{11 − 5}{3 − 1} = \\frac{6}{2} = 3.',
            'g(x) = 3x + b kuralında (1, 5) yazalım: 3·1 + b = 5 ⇒ b = 2 ⇒ g(x) = 3x + 2.',
            'Sıfırı: 3x + 2 = 0 ⇒ x = −\\frac{2}{3}.'
          ],
          answer: 'g(x) = 3x + 2, sıfırı x = −\\frac{2}{3}'
        },
        {
          q: 'f: [-2, 3] → ℝ, f(x) = −4x + 5 doğrusal fonksiyonunun görüntü kümesini bulunuz.',
          steps: [
            'a = −4 < 0 olduğundan fonksiyon azalandır.',
            'Sol uç (en büyük): f(−2) = −4(−2) + 5 = 13. Sağ uç (en küçük): f(3) = −4(3) + 5 = −7.',
            'Görüntü kümesi kapalı aralık olarak [-7, 13] tür.'
          ],
          answer: '[-7, 13]'
        },
        {
          q: 'f(x) = 2x − 8 fonksiyonunun pozitif değerli olduğu en geniş aralığı belirleyiniz.',
          steps: [
            'Pozitif değerli olması f(x) > 0 demektir: 2x − 8 > 0.',
            '2x > 8 ⇒ x > 4, yani (4, ∞) açık aralığında fonksiyon pozitiftir.'
          ],
          answer: '(4, ∞)'
        }
      ],
      questions: [
        {
          q: 'Grafiği verilen g(x) doğrusal fonksiyonunun cebirsel kuralı aşağıdakilerden hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'y = g(x) Doğrusal Fonksiyonu',
            xMin: -2, xMax: 4, yMin: -2, yMax: 5,
            curves: [{ fn: 'line', a: -2, b: 4, color: '#0284c7', label: 'g(x)', lx: 3.1, ly: -1.2 }],
            points: [
              { x: 0, y: 4, label: '(0, 4)', color: '#059669', dx: 10, dy: 4 },
              { x: 2, y: 0, label: '(2, 0)', color: '#e11d48', dx: 8, dy: -8 }
            ]
          },
          options: ['g(x) = 2x + 4', 'g(x) = −2x + 4', 'g(x) = −\\frac{1}{2}x + 4', 'g(x) = −2x + 2'],
          answer: 1,
          hint: 'Eğim a = (0 − 4) / (2 − 0) = −2 ve y ekseni kesimi b = 4.',
          explain: 'Doğru azalan olup eğimi a = −2, y kesimi b = 4 olduğundan g(x) = −2x + 4 tür.'
        },
        {
          q: 'f(x) = x referans fonksiyonunun grafiği dikeyde 3 kat genişletilip 2 birim SAĞA ve 5 birim YUKARI ötelenirse oluşan g(x) fonksiyonu hangisidir?',
          options: ['g(x) = 3x + 11', 'g(x) = 3x − 1', 'g(x) = 3x + 3', 'g(x) = 3x − 11'],
          answer: 1,
          hint: 'g(x) = 3·(x − 2) + 5 ifadesini düzenle.',
          explain: 'g(x) = 3(x − 2) + 5 = 3x − 6 + 5 = 3x − 1.'
        },
        {
          q: 'Grafiği (−3, 0) ve (0, 6) noktalarından geçen f(x) = 2x + 6 doğrusal fonksiyonu için aşağıdakilerden hangisi YANLIŞTIR?',
          visual: {
            type: 'coordGraph',
            title: 'f(x) = 2x + 6 Grafiği',
            xMin: -5, xMax: 3, yMin: -2, yMax: 7,
            curves: [{ fn: 'line', a: 2, b: 6, color: '#059669' }],
            points: [
              { x: -3, y: 0, label: '(−3, 0)', color: '#e11d48', dx: -12, dy: -10 },
              { x: 0, y: 6, label: '(0, 6)', color: '#0284c7', dx: 8, dy: 4 }
            ]
          },
          options: [
            'Fonksiyonun sıfırı x = −3 tür.',
            'Tüm gerçek sayılarda artandır.',
            '(−3, ∞) aralığında negatif değerlidir.',
            'Bire bir ve örtendir.'
          ],
          answer: 2,
          hint: 'x > −3 için grafik x ekseninin ÜSTÜNDE mi, ALTINDA mı?',
          explain: 'x > −3 için grafik x ekseninin üstündedir, yani fonksiyon (−3, ∞) aralığında POZİTİF değerlidir.'
        },
        {
          q: 'f(x) = (2m − 6)x + 5 doğrusal fonksiyonu ℝ de AZALAN bir fonksiyon olduğuna göre m nin alabileceği EN BÜYÜK tam sayı değeri kaçtır?',
          options: ['1', '2', '3', '4'],
          answer: 1,
          hint: 'Azalan olması için x in katsayısı negatif olmalıdır: 2m − 6 < 0.',
          explain: '2m − 6 < 0 ⇒ m < 3 olduğundan en büyük tam sayı değeri 2 dir.'
        },
        {
          q: 'g(x) = −3x + 12 fonksiyonunun sıfırı a, y eksenini kestiği noktanın ordinatı b olduğuna göre **a + b** kaçtır?',
          options: ['8', '12', '16', '18'],
          answer: 2,
          hint: '−3a + 12 = 0 ⇒ a = 4 ve g(0) = 12 ⇒ b = 12.',
          explain: 'a = 4 ve b = 12 olduğundan a + b = 16 dır.'
        },
        {
          q: 'Grafiği verilen f(x) = 2x − 4 doğrusu ile koordinat eksenlerinin oluşturduğu dik üçgenin alanı kaç birimkaredir?',
          visual: {
            type: 'coordGraph',
            title: 'f(x) = 2x − 4 ve Eksenler',
            xMin: -2, xMax: 4, yMin: -5, yMax: 3,
            curves: [{ fn: 'line', a: 2, b: -4, color: '#e11d48' }],
            points: [
              { x: 2, y: 0, label: '(2, 0)', color: '#0284c7', dx: 6, dy: -8 },
              { x: 0, y: -4, label: '(0, −4)', color: '#059669', dx: 8, dy: 4 }
            ]
          },
          options: ['2', '4', '6', '8'],
          answer: 1,
          hint: 'Dik kenar uzunlukları |2| = 2 ve |−4| = 4 birimdir.',
          explain: 'Üçgenin alanı = \\frac{2 · 4}{2} = 4 birimkaredir.'
        },
        {
          q: 'f: [-1, 4] → ℝ, **f(x) = −2x + 7** fonksiyonunun görüntü kümesi aşağıdakilerden hangisidir?',
          options: ['[-1, 9]', '[1, 9]', '[-9, 1]', '(-1, 9)'],
          answer: 0,
          hint: 'Azalan fonksiyon: uç değerleri hesaplayıp küçükten büyüğe yaz.',
          explain: 'f(−1) = 9 ve f(4) = −1 olduğundan görüntü kümesi [-1, 9] kapalı aralığıdır.'
        },
        {
          q: 'Bir telesiyej 200 m rakımdan kalkıp her dakikada sabit 40 m yükselmektedir. t dakika sonraki rakımı veren doğrusal fonksiyon h(t) ise **h(7)** kaç metredir?',
          options: ['420 m', '460 m', '480 m', '520 m'],
          answer: 2,
          hint: 'h(t) = 200 + 40t modelinde t = 7 yaz.',
          explain: 'h(7) = 200 + 40·7 = 200 + 280 = 480 m.'
        }
      ]
    },

    // =========================================================================
    // KONU 4: MUTLAK DEĞER FONKSİYONLARI VE GRAFİKLERİ
    // =========================================================================
    {
      id: 'g9-mutlak-deger',
      theme: 'NİCELİKLER VE DEĞİŞİMLER',
      title: 'Mutlak Değer Fonksiyonları ve Grafikleri',
      outcomes: [
        'MAT.9.2.2. Gerçek sayılarda m(x) = ±|ax ± b| ± c (a ≠ 0) şeklinde tanımlı mutlak değer fonksiyonlarının nitel özelliklerini incelemek için doğrusal fonksiyonlara bağlı analojik akıl yürütebilme.'
      ],
      summary: 'm(x) = ±|ax + b| + c biçimindeki mutlak değer fonksiyonlarının kritik (kırılma) noktası, V biçimli grafiği, simetri ekseni, artan-azalan aralıkları, en küçük/en büyük değeri ve sıfırları incelenir.',
      notes: [
        'Mutlak değerin içini sıfır yapan **ax + b = 0 ⇒ x_{0} = −\\frac{b}{a}** noktası **kritik (kırılma) noktası**dır.',
        '**m(x) = +|ax + b| + c** grafiğinin kolları **yukarı** bakar: en küçük değer **c**, görüntü kümesi **[c, ∞)** dir.',
        '**m(x) = −|ax + b| + c** grafiğinin kolları **aşağı** bakar: en büyük değer **c**, görüntü kümesi **(−∞, c]** dir.',
        'Grafik **x = x_{0}** doğrusuna göre **simetriktir**; bu nedenle ℝ üzerinde **bire bir DEĞİLDİR**.'
      ],
      pitfalls: [
        '**|x − 5| + 3 = 0** gibi bir denklemde |x − 5| = −3 olur; mutlak değer **negatif olamayacağından** bu fonksiyonun x eksenini kestiği nokta (sıfırı) **YOKTUR**!',
        'Kırılma noktasında işaret değiştiği için kollar yukarı iken fonksiyon **(−∞, x_{0}]** de azalan, **[x_{0}, ∞)** de artandır.'
      ],
      formulas: [
        { label: 'Kırılma Noktası', expr: 'T(−\\frac{b}{a}, c)' },
        { label: 'Parçalı Tanım', expr: '|u| = u (u ≥ 0)   |   |u| = −u (u < 0)' },
        { label: 'Simetri Ekseni', expr: 'x = −\\frac{b}{a}' }
      ],
      workedExamples: [
        {
          q: 'm(x) = |x − 4| − 3 fonksiyonunun kırılma noktasını, sıfırlarını ve görüntü kümesini bulunuz.',
          steps: [
            'Kritik nokta: x − 4 = 0 ⇒ x = 4; m(4) = −3 ⇒ Kırılma noktası T(4, −3).',
            'Sıfırları: |x − 4| − 3 = 0 ⇒ |x − 4| = 3 ⇒ x = 7 veya x = 1.',
            'Kollar yukarı baktığından görüntü kümesi [-3, ∞) olur.'
          ],
          answer: 'T(4, −3), sıfırları {1, 7}, görüntü kümesi [-3, ∞)'
        },
        {
          q: 'm(x) = −|2x + 6| + 5 fonksiyonunun en büyük değerini ve artan olduğu aralığı bulunuz.',
          steps: [
            'Kritik nokta: 2x + 6 = 0 ⇒ x = −3.',
            '−|2x + 6| ≤ 0 olduğundan en büyük değer x = −3 için m(−3) = 5 tir.',
            'Kollar aşağı baktığı için kırılma noktasına kadar yani (−∞, −3] aralığında artandır.'
          ],
          answer: 'En büyük değer 5; (−∞, −3] aralığında artandır.'
        },
        {
          q: 'g(x) = |x| − 5 fonksiyonunun grafiği ile x ekseni arasında kalan bölgenin alanını hesaplayınız.',
          steps: [
            'Kırılma noktası (0, −5) ⇒ üçgenin yüksekliği h = 5 br.',
            'x ekseni kesimleri: |x| = 5 ⇒ x = −5 ve x = 5 ⇒ taban = 10 br.',
            'Alan = \\frac{10 · 5}{2} = 25 br^{2}.'
          ],
          answer: '25 birimkare'
        }
      ],
      questions: [
        {
          q: 'Grafiği verilen **m(x) = |x − 3| − 2** fonksiyonunun kırılma noktası ve görüntü kümesi hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'm(x) = |x − 3| − 2 Grafiği',
            xMin: -1, xMax: 7, yMin: -3, yMax: 4,
            curves: [{ fn: 'abs', a: 1, m: 1, r: 3, k: -2, color: '#e11d48' }],
            points: [
              { x: 3, y: -2, label: 'T(3, −2)', color: '#0284c7', dx: 8, dy: 12 },
              { x: 1, y: 0, label: '1', color: '#059669', dx: -8, dy: -8 },
              { x: 5, y: 0, label: '5', color: '#059669', dx: 6, dy: -8 }
            ]
          },
          options: ['T(3, −2) ve [-2, ∞)', 'T(−3, −2) ve [-2, ∞)', 'T(3, −2) ve (-∞, −2]', 'T(3, 2) ve [2, ∞)'],
          answer: 0,
          hint: 'İçini sıfır yapan x = 3 tür ve kollar yukarı bakıyor.',
          explain: 'Kırılma noktası T(3, −2) dir; grafik −2 den yukarı açıldığı için görüntü kümesi [-2, ∞) olur.'
        },
        {
          q: '**m(x) = −2|x + 4| + 9** fonksiyonunun alabileceği EN BÜYÜK değer kaçtır?',
          options: ['−4', '5', '9', '11'],
          answer: 2,
          hint: '|x + 4| ≥ 0 olduğundan −2|x + 4| en fazla 0 olabilir.',
          explain: 'x = −4 için −2|0| + 9 = 9 en büyük değerdir.'
        },
        {
          q: 'Grafiği verilen **m(x) = |x − 2| − 3** fonksiyonunun sıfırlarının (x eksenini kestiği noktaların apsislerinin) toplamı kaçtır?',
          visual: {
            type: 'coordGraph',
            title: 'm(x) = |x − 2| − 3 Grafiği',
            xMin: -3, xMax: 7, yMin: -4, yMax: 4,
            curves: [{ fn: 'abs', a: 1, m: 1, r: 2, k: -3, color: '#0284c7' }],
            points: [
              { x: 2, y: -3, label: '(2, −3)', color: '#e11d48', dx: 8, dy: 8 }
            ]
          },
          options: ['2', '4', '6', '8'],
          answer: 1,
          hint: '|x − 2| = 3 denklemini çöz: x = 5 ve x = −1.',
          explain: 'Sıfırlar x_{1} = 5 ve x_{2} = −1 olup toplamları 5 + (−1) = 4 tür (simetri ekseninin 2 katı).'
        },
        {
          q: '**m(x) = |2x − 6| + 4** fonksiyonu hangi aralıkta AZALANDIR?',
          options: ['(-∞, 3]', '[3, ∞)', '(-∞, 4]', '(-∞, 6]'],
          answer: 0,
          hint: 'Kritik nokta 2x − 6 = 0 ⇒ x = 3; kollar yukarı olduğundan sol kolda azalır.',
          explain: 'Kritik nokta x = 3 tür. Kollar yukarı açıldığı için (−∞, 3] aralığında azalandır.'
        },
        {
          q: 'f(x) = |x| referans fonksiyonunun 1 birim sola, 4 birim aşağı ötelenmesiyle oluşan **g(x) = |x + 1| − 4** grafiği ile x ekseni arasında kalan üçgenin alanı kaç br^{2} dir?',
          visual: {
            type: 'coordGraph',
            title: 'g(x) = |x + 1| − 4 ve x Ekseni',
            xMin: -6, xMax: 4, yMin: -5, yMax: 3,
            curves: [{ fn: 'abs', a: 1, m: 1, r: -1, k: -4, color: '#059669' }],
            points: [
              { x: -1, y: -4, label: 'T(−1, −4)', color: '#e11d48', dx: 8, dy: 4 },
              { x: -5, y: 0, label: '−5', color: '#0284c7', dx: -8, dy: -8 },
              { x: 3, y: 0, label: '3', color: '#0284c7', dx: 6, dy: -8 }
            ]
          },
          options: ['8', '12', '16', '20'],
          answer: 2,
          hint: 'Taban 3 − (−5) = 8 br, yükseklik |−4| = 4 br.',
          explain: 'Üçgenin alanı = \\frac{8 · 4}{2} = 16 birimkaredir.'
        },
        {
          q: '**m(x) = |x − 5| + 3** fonksiyonunun x eksenini kestiği kaç farklı nokta vardır?',
          options: ['0', '1', '2', '3'],
          answer: 0,
          hint: '|x − 5| + 3 = 0 ⇒ |x − 5| = −3 olabilir mi?',
          explain: 'Mutlak değer hiçbir zaman negatif olamayacağından fonksiyon x eksenini kesmez (0 nokta).'
        },
        {
          q: '**m(x) = −|x − 1| + 5** fonksiyonu için aşağıdakilerden hangisi DOĞRUDUR?',
          options: [
            'En küçük değeri 5 tir.',
            '[1, ∞) aralığında azalandır.',
            'Simetri ekseni x = −1 doğrusudur.',
            'Görüntü kümesi [5, ∞) tur.'
          ],
          answer: 1,
          hint: 'Kollar aşağı bakar, tepe noktası (1, 5) tir.',
          explain: 'Tepe (1, 5) ten sağa doğru grafik aşağı indiği için [1, ∞) aralığında azalandır.'
        },
        {
          q: '**g(x) = |3x − 9| − 6** fonksiyonunun **g(x) ≤ 0** koşulunu sağlayan kaç tane TAM SAYI vardır?',
          options: ['3', '4', '5', '7'],
          answer: 2,
          hint: '|3x − 9| ≤ 6 ⇒ |x − 3| ≤ 2 ⇒ 1 ≤ x ≤ 5.',
          explain: '1 ≤ x ≤ 5 aralığında 1, 2, 3, 4, 5 olmak üzere 5 tam sayı vardır.'
        }
      ]
    },

    // =========================================================================
    // KONU 5: DOĞRUSAL DENKLEM, EŞİTSİZLİK VE GERÇEK HAYAT PROBLEMLERİ
    // =========================================================================
    {
      id: 'g9-dogrusal-prob',
      theme: 'NİCELİKLER VE DEĞİŞİMLER',
      title: 'Doğrusal Denklem, Eşitsizlik ve Gerçek Hayat Problemleri',
      outcomes: [
        'MAT.9.2.3. Doğrusal fonksiyonlarla ifade edilebilen denklem ve eşitsizlikler içeren problem çözebilme.'
      ],
      summary: 'Tarife karşılaştırma, yakıt/su tüketimi, sıcaklık sapması ve hız-mesafe gibi gerçek hayat durumları doğrusal veya mutlak değerli denklem ve eşitsizliklerle modellenip çözülür.',
      notes: [
        'Tarife / sabit + birim modellerde: **Toplam = Başlangıç (Sabit) + (Birim Değişim) · x**.',
        'İki doğrusal modelin kesişimi (eşitlenme anı) **f(x) = g(x)** denkleminin çözümüdür.',
        'Hata payı / sapma problemleri: **"a değerinden en fazla r sapma"** ⇒ **|x − a| ≤ r ⇔ a − r ≤ x ≤ a + r**.',
        'Eşitsizlikte her iki taraf **negatif bir sayı ile çarpılır veya bölünürse** eşitsizlik **YÖN DEĞİŞTİRİR**!'
      ],
      pitfalls: [
        '**|x − a| > r** eşitsizliği tek aralık değil, **iki ayrık ışın** verir: **x < a − r** veya **x > a + r**!',
        '"En fazla" **≤**, "en az" **≥**, "daha ekonomik / ucuz" kesin küçük **<** olarak modellenir!'
      ],
      formulas: [
        { label: 'Sapma Eşitsizliği', expr: '|x − a| ≤ r  ⇔  a − r ≤ x ≤ a + r' },
        { label: 'Dış Aralık', expr: '|x − a| > r  ⇔  x < a − r  veya  x > a + r' },
        { label: 'Doğrusal Değişim', expr: 'y(t) = y_{0} + m · t' }
      ],
      workedExamples: [
        {
          q: 'A kayak kursunda 150 TL kayıt + saatlik 50 TL, B kursunda 270 TL kayıt + saatlik 30 TL alınmaktadır. Kaç saatlik eğitimde iki kursun toplam ücreti eşit olur?',
          steps: [
            'f(x) = 150 + 50x ve g(x) = 270 + 30x modellerini eşitleyelim.',
            '150 + 50x = 270 + 30x ⇒ 20x = 120 ⇒ x = 6 saat.'
          ],
          answer: '6 saat'
        },
        {
          q: 'Bir soğuk hava deposunun sıcaklığı −6 °C hedefinden en fazla 2,5 °C sapabilmektedir. Güvenli sıcaklık aralığını bulunuz.',
          steps: [
            'Model: |T − (−6)| ≤ 2,5 ⇒ |T + 6| ≤ 2,5.',
            '−2,5 ≤ T + 6 ≤ 2,5 ⇒ −8,5 ≤ T ≤ −3,5 ⇒ [-8,5 , -3,5] °C.'
          ],
          answer: '[-8,5 , -3,5] °C'
        },
        {
          q: '|3x − 6| = 12 denkleminin köklerinin toplamı kaçtır?',
          steps: [
            '3x − 6 = 12 ⇒ 3x = 18 ⇒ x_{1} = 6.',
            '3x − 6 = −12 ⇒ 3x = −6 ⇒ x_{2} = −2.',
            'Kökler toplamı: 6 + (−2) = 4.'
          ],
          answer: '4'
        }
      ],
      questions: [
        {
          q: 'İki kayak kiralama merkezinin ücret grafiği verilmiştir: A Merkezi **f(t) = 120 + 40t**, B Merkezi **g(t) = 200 + 20t**. Kaç saat sonunda iki merkezde ödenecek toplam ücret eşit olur?',
          visual: {
            type: 'coordGraph',
            title: 'Kiralama Ücreti (×100 TL) — Süre (saat)',
            xMin: 0, xMax: 6, yMin: 0, yMax: 4,
            curves: [
              { fn: 'line', a: 0.4, b: 1.2, color: '#0284c7', label: 'A', lx: 5.5, ly: 3.6 },
              { fn: 'line', a: 0.2, b: 2.0, color: '#e11d48', label: 'B', lx: 5.5, ly: 2.9 }
            ],
            points: [{ x: 4, y: 2.8, label: '(t, 280 TL)', color: '#059669', dx: -44, dy: -10 }]
          },
          options: ['3 saat', '4 saat', '5 saat', '6 saat'],
          answer: 1,
          hint: '120 + 40t = 200 + 20t denklemini çöz.',
          explain: '20t = 80 ⇒ t = 4 saat sonra her ikisi de 280 TL olur.'
        },
        {
          q: 'Deposunda 90 litre yakıt bulunan bir kar küreme aracı her saatte 6 litre yakıt tüketmektedir. Depodaki yakıtın 24 litrenin altına düşmemesi için araç EN FAZLA kaç saat çalışabilir?',
          options: ['9 saat', '10 saat', '11 saat', '12 saat'],
          answer: 2,
          hint: '90 − 6t ≥ 24 eşitsizliğini çöz.',
          explain: '90 − 6t ≥ 24 ⇒ 66 ≥ 6t ⇒ t ≤ 11 saat.'
        },
        {
          q: 'Bir deney odasında sıcaklık T, ideal değer olan 18 °C den en fazla 3 °C sapabilmektedir. Güvenli sıcaklık aralığını gösteren eşitsizlik ve aralık hangisidir?',
          visual: {
            type: 'intervalLine',
            title: 'Güvenli Sıcaklık Aralığı (°C)',
            min: 12, max: 24,
            segs: [{ from: 15, to: 21, leftClosed: true, rightClosed: true, color: '#059669', label: '18 ± 3 °C' }]
          },
          options: ['|T − 18| ≤ 3  ⇒  [15, 21]', '|T + 18| ≤ 3  ⇒  [15, 21]', '|T − 3| ≤ 18  ⇒  [15, 21]', '|T − 18| < 3  ⇒  (15, 21)'],
          answer: 0,
          hint: '"En fazla 3 sapma" ≤ işaretini ve |T − 18| ifadesini verir.',
          explain: '|T − 18| ≤ 3 ⇔ −3 ≤ T − 18 ≤ 3 ⇔ 15 ≤ T ≤ 21, yani [15, 21].'
        },
        {
          q: '**|2x − 5| = 9** denkleminin gerçek köklerinin ÇARPIMI kaçtır?',
          options: ['−14', '−7', '7', '14'],
          answer: 0,
          hint: '2x − 5 = 9 veya 2x − 5 = −9.',
          explain: 'x_{1} = 7 ve x_{2} = −2 olduğundan çarpımları 7 · (−2) = −14 tür.'
        },
        {
          q: '**5 − 3x ≤ 17** eşitsizliğini sağlayan EN KÜÇÜK tam sayı kaçtır?',
          options: ['−5', '−4', '−3', '4'],
          answer: 1,
          hint: '−3x ≤ 12 ⇒ −3 e bölerken yönü çevir: x ≥ −4!',
          explain: '−3x ≤ 12 ⇒ x ≥ −4 olduğundan en küçük tam sayı −4 tür.'
        },
        {
          q: 'Tablodaki iki spor salonu paketinden **A Paketinin B Paketinden DAHA EKONOMİK** olması için ayda EN FAZLA kaç ders alınmalıdır?',
          visual: {
            type: 'unitTable',
            title: 'Aylık Kış Sporu Paketleri',
            rows: [
              ['A Paketi', '180 TL + ders başı 30 TL'],
              ['B Paketi', 'Sabit 420 TL (Sınırsız)']
            ]
          },
          options: ['6 ders', '7 ders', '8 ders', '9 ders'],
          answer: 1,
          hint: '180 + 30x < 420 eşitsizliğini çöz (eşitlik değil, kesin küçük!).',
          explain: '30x < 240 ⇒ x < 8 olduğundan en fazla 7 derste A paketi daha ekonomiktir.'
        },
        {
          q: '**|x − 4| > 2** eşitsizliğinin çözüm kümesi aşağıdakilerden hangisidir?',
          options: ['(2, 6)', '[-2, 6]', '(-∞, 2) ∪ (6, ∞)', '(-∞, −2) ∪ (6, ∞)'],
          answer: 2,
          hint: 'x − 4 > 2 veya x − 4 < −2.',
          explain: 'x > 6 veya x < 2 olduğundan çözüm kümesi (−∞, 2) ∪ (6, ∞) dur.'
        },
        {
          q: 'Sabit hızla eriyen bir buz kütlesinin ağırlığı 2. saatte 34 kg, 5. saatte 22 kg ölçülmüştür. Bu buz kütlesi başlangıçta (t = 0) kaç kg dır?',
          options: ['38 kg', '40 kg', '42 kg', '46 kg'],
          answer: 2,
          hint: '3 saatte 12 kg erimiş ⇒ saatte 4 kg eriyor.',
          explain: 'Saatte 4 kg azaldığından m(t) = m_{0} − 4t ⇒ 34 = m_{0} − 8 ⇒ m_{0} = 42 kg.'
        }
      ]
    }
  ]
};
