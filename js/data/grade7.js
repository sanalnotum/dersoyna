/**
 * 7. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v2 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[7] = {
  grade: 7,
  title: '7. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#d97706',
  topics: [
    {
      id: 'g7-rasyonel-prob',
      theme: 'SAYILAR VE NİCELİKLER (1)',
      title: 'Rasyonel Sayılarla İşlemler ve Gerçek Yaşam Problemleri',
      outcomes: [
        'MAT.7.1.4. Rasyonel sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme'
      ],
      summary: 'Pozitif ve negatif rasyonel sayılarda dört işlem, üs alma (kare ve küp), çok adımlı merdiven işlemleri ve günlük yaşam problemleri işlem önceliği kurallarına göre çözülür.',
      notes: [
        'Çarpma/bölmede aynı işaretlilerin sonucu **(+)**, zıt işaretlilerin sonucu **(−)** olur.',
        'Negatif rasyonel sayının parantez dışındaki **çift kuvveti pozitif**, **tek kuvveti negatiftir**: **(-\\frac{2}{3})^{2} = +\\frac{4}{9}**, **(-\\frac{2}{3})^{3} = -\\frac{8}{27}**.',
        'Çok adımlı (merdiven) işlemlerde ana kesir çizgisine göre en içten/en alttan başlanır.',
        'Bir bütünün ardışık kesirleri alınırken "kalanın" ifadesine dikkat edilerek çarpma yapılır.'
      ],
      pitfalls: [
        '**(-\\frac{1}{2})^{2} = +\\frac{1}{4}** iken parantezsiz **-\\frac{1^{2}}{2} = -\\frac{1}{2}** dir; paranteze mutlaka dikkat et!',
        'Bölme ve çarpma işlemlerini toplamadan ÖNCE yap! (Örn: \\frac{1}{2} + \\frac{1}{2} · \\frac{1}{3} = \\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}).'
      ],
      formulas: [
        { label: 'Bölme Kuralı', expr: '\\frac{a}{b} ÷ \\frac{c}{d} = \\frac{a}{b} · \\frac{d}{c}' },
        { label: 'Kuvvetler', expr: '(-\\frac{a}{b})^{2} = +\\frac{a^{2}}{b^{2}}  |  (-\\frac{a}{b})^{3} = -\\frac{a^{3}}{b^{3}}' },
        { label: 'İşlem Önceliği', expr: 'Üs → Parantez → Çarpma/Bölme → Toplama/Çıkarma' }
      ],
      workedExamples: [
        {
          q: '1 − \\frac{1}{1 + \\frac{1}{3}} çok adımlı işleminin sonucunu adım adım bulunuz.',
          steps: [
            'En alttan başlayalım: 1 + \\frac{1}{3} = \\frac{4}{3}.',
            'Ana kesir: \\frac{1}{\\frac{4}{3}} = \\frac{3}{4}.',
            'Son adım: 1 − \\frac{3}{4} = \\frac{1}{4}.'
          ],
          answer: '\\frac{1}{4}'
        },
        {
          q: 'Bir dağcı 2 400 m’lik tırmanış parkurunun 1. gün \\frac{1}{4}’ünü, 2. gün kalan yolun \\frac{2}{3}’ünü tırmanmıştır. Geriye kaç metre kalmıştır?',
          steps: [
            '1. gün: 2400 · \\frac{1}{4} = 600 m ⇒ Kalan = 1 800 m.',
            '2. gün: 1800 · \\frac{2}{3} = 1 200 m.',
            'Geriye kalan = 1 800 − 1 200 = 600 m.'
          ],
          answer: '600 metre'
        },
        {
          q: '(-\\frac{1}{2})^{3} ÷ (-\\frac{3}{4}) + \\frac{5}{6} işleminin sonucu kaçtır?',
          steps: [
            'Önce üs: (-\\frac{1}{2})^{3} = -\\frac{1}{8}.',
            'Sonra bölme: (-\\frac{1}{8}) · (-\\frac{4}{3}) = +\\frac{4}{24} = \\frac{1}{6}.',
            'Toplama: \\frac{1}{6} + \\frac{5}{6} = \\frac{6}{6} = 1.'
          ],
          answer: '1'
        }
      ],
      questions: [
        {
          q: '2 − \\frac{1}{1 − \\frac{2}{5}} işleminin sonucu kaçtır?',
          options: ['\\frac{1}{3}', '\\frac{2}{3}', '\\frac{4}{3}', '\\frac{5}{3}'],
          answer: 0,
          hint: 'Önce 1 − \\frac{2}{5} = \\frac{3}{5}, sonra 1 ÷ \\frac{3}{5} = \\frac{5}{3}.',
          explain: '2 − \\frac{5}{3} = \\frac{6}{3} − \\frac{5}{3} = \\frac{1}{3}.'
        },
        {
          q: '(-\\frac{2}{3})^{2} + (-\\frac{1}{3})^{3} · 9 işleminin sonucu kaçtır?',
          options: ['\\frac{1}{9}', '\\frac{1}{3}', '\\frac{7}{9}', '-\\frac{1}{9}'],
          answer: 0,
          hint: '(-\\frac{2}{3})^{2} = \\frac{4}{9} ve (-\\frac{1}{27}) · 9 = -\\frac{3}{9}.',
          explain: '\\frac{4}{9} − \\frac{3}{9} = \\frac{1}{9}.'
        },
        {
          q: 'Sayı doğrusunda −2 ile −1 arası 4 eş parçaya bölünmüştür. A noktasının karesi (A^{2}) kaçtır?',
          visual: { type: 'numberLine', ticks: ['−2', '−1,5', '−1'], markerPct: 0.25, markerLabel: 'A', title: 'Rasyonel Sayı Doğrusu' },
          options: ['\\frac{49}{16}', '-\\frac{49}{16}', '\\frac{25}{16}', '\\frac{9}{16}'],
          answer: 0,
          hint: 'A noktası −1’den sola 3 adım: A = -1\\frac{3}{4} = -\\frac{7}{4}.',
          explain: '(-\\frac{7}{4})^{2} = +\\frac{49}{16}.'
        },
        {
          q: 'Bir su deposunun \\frac{2}{5}’i doludur. Depoya 36 litre daha su eklenince deponun \\frac{7}{10}’u dolduğuna göre deponun TAMAMI kaç litredir?',
          options: ['90 L', '100 L', '120 L', '150 L'],
          answer: 2,
          hint: '\\frac{7}{10} − \\frac{2}{5} = \\frac{3}{10}’u 36 litreye eşittir.',
          explain: '\\frac{3}{10}’u 36 L ise \\frac{1}{10}’u 12 L ⇒ Tamamı = 12 · 10 = 120 L.'
        },
        {
          q: 'Bir sporcu parasının önce \\frac{1}{3}’ünü, sonra kalanının \\frac{3}{4}’ünü harcadığında cebinde 150 TL kalıyor. Başlangıçta kaç TL’si vardı?',
          options: ['600 TL', '750 TL', '900 TL', '1 200 TL'],
          answer: 2,
          hint: '\\frac{1}{3} gidince \\frac{2}{3} kalır. Bunun \\frac{1}{4}’ü elinde kalır: \\frac{2}{3} · \\frac{1}{4} = \\frac{1}{6}.',
          explain: 'Kalan \\frac{1}{6} = 150 TL ⇒ Başlangıç = 150 · 6 = 900 TL.'
        },
        {
          q: '(-\\frac{3}{4}) ÷ (\\frac{1}{2} − \\frac{7}{8}) işleminin sonucu kaçtır?',
          options: ['−2', '−1', '1', '2'],
          answer: 3,
          hint: 'Parantez içi: \\frac{4}{8} − \\frac{7}{8} = -\\frac{3}{8}.',
          explain: '(-\\frac{3}{4}) · (-\\frac{8}{3}) = +2.'
        },
        {
          q: 'Bir kayak otelinin sıcaklığı sabah -3\\frac{1}{2} °C iken öğlene kadar 5\\frac{3}{4} °C artmıştır. Öğlen sıcaklığı kaç °C olur?',
          options: ['1\\frac{3}{4} °C', '2\\frac{1}{4} °C', '2\\frac{1}{2} °C', '−2\\frac{1}{4} °C'],
          answer: 1,
          hint: '-\\frac{7}{2} + \\frac{23}{4} = -\\frac{14}{4} + \\frac{23}{4}.',
          explain: '\\frac{9}{4} = 2\\frac{1}{4} °C.'
        },
        {
          q: '(\\frac{1}{2} − 1) · (\\frac{1}{3} − 1) · (\\frac{1}{4} − 1) işleminin sonucu kaçtır?',
          options: ['\\frac{1}{4}', '-\\frac{1}{4}', '-\\frac{1}{6}', '\\frac{1}{6}'],
          answer: 1,
          hint: '(-\\frac{1}{2}) · (-\\frac{2}{3}) · (-\\frac{3}{4}) çarpımında çapraz sadeleştir!',
          explain: 'Üç negatifin çarpımı negatiftir; 2’ler ve 3’ler sadeleşir ⇒ -\\frac{1}{4}.'
        }
      ]
    },
    {
      id: 'g7-es-kupler',
      theme: 'GEOMETRİK NİCELİKLER (1)',
      title: 'Eş Küplerden Oluşan Yapılar ve Görünümler',
      outcomes: [
        'MAT.7.4.1. Eş küplerle oluşturulan yapılar ile görünümleri arasındaki ilişkiyi çözümleyebilme'
      ],
      summary: 'Birim küplerden oluşturulan 3 boyutlu yapıların üstten kat planı (yükseklik tablosu) ile önden, arkadan, sağdan ve soldan 2 boyutlu görünümleri arasındaki ilişkileri çözümleriz.',
      notes: [
        '**Üstten Görünüm (Kat Planı)**ndaki her karenin içine o sütundaki küp sayısı yazılır; bu sayıların toplamı yapıdaki **toplam birim küp sayısını** verir.',
        '**Önden görünüm** her **sütundaki en büyük** yükseklikten, **sağdan/soldan görünüm** ise her **satırdaki en büyük** yükseklikten oluşur.',
        'Önden ↔ Arkadan ve Sağdan ↔ Soldan görünümler birbirinin **yatay ayna simetriğidir**.'
      ],
      pitfalls: [
        'Önden ve sağdan görünümlerde arkada gizli kalan daha alçak küpler görünmez; bu yüzden aynı önden görünüme sahip yapıların toplam küp sayıları **en az / en çok** şeklinde değişebilir!'
      ],
      formulas: [
        { label: 'Toplam Birim Küp', expr: 'Kat Planındaki Tüm Sayıların Toplamı' },
        { label: 'Önden Kare Sayısı', expr: 'Her Sütunun Maksimum Yüksekliği Toplamı' },
        { label: 'Sağdan Kare Sayısı', expr: 'Her Satırın Maksimum Yüksekliği Toplamı' }
      ],
      workedExamples: [
        {
          q: 'Üstten kat planı 1. satırda [4, 2, 1], 2. satırda [2, 3, 2] olan yapının toplam birim küp sayısı ile önden ve sağdan görünümlerindeki kare sayılarını bulunuz.',
          steps: [
            'Toplam küp = 4 + 2 + 1 + 2 + 3 + 2 = 14 birim küp.',
            'Önden (sütun maksimumları): maks(4,2)=4, maks(2,3)=3, maks(1,2)=2 ⇒ 4 + 3 + 2 = 9 kare.',
            'Sağdan (satır maksimumları): maks(4,2,1)=4, maks(2,3,2)=3 ⇒ 4 + 3 = 7 kare.'
          ],
          answer: '14 küp | Önden: 9 kare | Sağdan: 7 kare'
        },
        {
          q: 'Ayrıtı 1 br olan küplerle kurulu 3×3×3’lük tam küpün 8 köşesinden birer birim küp çıkarılırsa geriye kaç birim küp kalır?',
          steps: [
            'Başlangıçta 3 · 3 · 3 = 27 birim küp vardır.',
            '8 köşeden 1’er küp çıkarılırsa 27 − 8 = 19 birim küp kalır.'
          ],
          answer: '19 birim küp'
        },
        {
          q: 'Üstten görünümü 2×3 dikdörtgen ve önden görünümünde 3 sütunun yükseklikleri [3, 2, 4] olan yapı EN ÇOK kaç birim küpten oluşabilir?',
          steps: [
            'En çok küp için her sütundaki arka sıradaki kareler de en yüksek değerde olabilir.',
            'Kat planı en çok [[3, 2, 4], [3, 2, 4]] ⇒ 2 · (3 + 2 + 4) = 18 birim küp.'
          ],
          answer: '18 birim küp'
        }
      ],
      questions: [
        {
          q: 'Kat planı verilen eş küp yapısında toplam kaç birim küp vardır ve ÖNDEN görünümde kaç kare görülür?',
          visual: { type: 'cubesPlan', title: 'Üstten Kat Planı (Ön taraf aşağıda)', grid: [[4,1,2],[2,3,1]] },
          options: ['13 küp ve 9 kare', '13 küp ve 8 kare', '12 küp ve 9 kare', '13 küp ve 7 kare'],
          answer: 0,
          hint: 'Toplam = 4+1+2+2+3+1. Sütun maksimumları: 4, 3 ve 2.',
          explain: 'Toplam 13 küp; önden görünümde maks(4,2)+maks(1,3)+maks(2,1) = 4 + 3 + 2 = 9 kare görülür.'
        },
        {
          q: 'Kat planı [[3, 2, 4], [1, 3, 2]] olan yapının SAĞDAN görünümünde toplam kaç kare görülür?',
          visual: { type: 'cubesPlan', title: 'Üstten Kat Planı (Sağ taraf →)', grid: [[3,2,4],[1,3,2]] },
          options: ['6', '7', '8', '9'],
          answer: 1,
          hint: 'Sağdan bakıldığında her SATIRIN en büyük yüksekliği görünür!',
          explain: '1. satır maks(3,2,4) = 4; 2. satır maks(1,3,2) = 3 ⇒ 4 + 3 = 7 kare.'
        },
        {
          q: 'Önden görünümünde soldan sağa yükseklikleri 2, 4, 1, 3 olan bir yapının ARKADAN görünümünde yükseklikler soldan sağa nasıl sıralanır?',
          options: ['2, 4, 1, 3', '3, 1, 4, 2', '4, 3, 2, 1', '1, 2, 3, 4'],
          answer: 1,
          hint: 'Arkadan görünüm, önden görünümün yatay simetriğidir.',
          explain: 'Soldan sağa 2, 4, 1, 3 olan sıra arkadan bakıldığında tersine döner: 3, 1, 4, 2.'
        },
        {
          q: 'Kat planı [[2, 3], [1, 2]] olan yapıyı EN KÜÇÜK tam bir dikdörtgenler prizmasına tamamlamak için en az kaç birim küp eklenmelidir?',
          visual: { type: 'cubesPlan', title: 'Tamamlanacak Yapı Kat Planı', grid: [[2,3],[1,2]] },
          options: ['3', '4', '5', '6'],
          answer: 1,
          hint: 'Taban 2×2 ve en yüksek kule 3 ⇒ Tam prizma 2·2·3 = 12 küptür.',
          explain: 'Mevcut küp = 2+3+1+2 = 8. 12 − 8 = 4 birim küp eklenmelidir.'
        },
        {
          q: 'Tabanı 2×3 dikdörtgen olup önden görünüm sütunları [3, 1, 2] olan bir yapı EN AZ kaç birim küpten oluşabilir?',
          options: ['6', '8', '9', '12'],
          answer: 2,
          hint: 'Tabandaki 6 karenin hepsinde en az 1 küp bulunmalıdır! (En az kat planı: [[3,1,2],[1,1,1]])',
          explain: 'Üstten 2×3 göründüğü için 6 taban karesi de dolu olmalıdır: (3+1+2) + (1+1+1) = 9 küp!'
        },
        {
          q: '4×4×4’lük tam bir küp yapısının dış yüzeyini oluşturan küplerin tamamı boyanıyor. Hiç boyanmayan (içeride kalan) kaç birim küp vardır?',
          options: ['4', '8', '16', '27'],
          answer: 1,
          hint: 'Her kenardan 1’er kat soyulursa içeride 2×2×2’lik küp kalır.',
          explain: '(4 − 2)^{3} = 2^{3} = 8 birim küp hiç boyanmaz.'
        },
        {
          q: 'Kat planı [[3, 0, 2], [2, 1, 0]] olan yapının SAĞDAN görünümündeki kare sayısı ile ÖNDEN görünümündeki kare sayısının farkı kaçtır?',
          visual: { type: 'cubesPlan', title: 'Kat Planı', grid: [[3,0,2],[2,1,0]] },
          options: ['0', '1', '2', '3'],
          answer: 1,
          hint: 'Önden: 3+1+2 = 6 kare. Sağdan: 3+2 = 5 kare.',
          explain: '6 − 5 = 1.'
        },
        {
          q: 'Bir yapının üstten görünümünde 5 kare ve toplam 11 birim küp vardır. Bu yapıdaki kulelerin yükseklikleri 1, 2, 2, 3 ve ★ ise ★ kaçtır?',
          options: ['2', '3', '4', '5'],
          answer: 1,
          hint: '1 + 2 + 2 + 3 + ★ = 11.',
          explain: '8 + ★ = 11 ⇒ ★ = 3.'
        }
      ]
    },
    {
      id: 'g7-prizma-yuzey',
      theme: 'GEOMETRİK NİCELİKLER (1)',
      title: 'Dikdörtgenler Prizmasının Yüzey Alanı',
      outcomes: [
        'MAT.7.4.2. Dikdörtgenler prizmasının yüzey alanını yorumlayabilme',
        'MAT.7.4.6. Günlük hayat durumlarında dikdörtgenler prizmaları ile modellenen cisimlerin yüzey alanı ve hacmine yönelik problem çözebilme'
      ],
      summary: 'Dikdörtgenler prizmasının açınımı karşılıklı eş 3 çift dikdörtgen yüzden oluşur. Yüzey alanı 6 yüzün alanları toplamıdır; üstü açık kaplarda veya yapışık cisimlerde temas eden yüzler çıkarılır.',
      notes: [
        'Dikdörtgenler prizması yüzey alanı: **A = 2 · (a·b + a·c + b·c)**.',
        'Küpün 6 eş kare yüzü vardır: **A = 6 · a^{2}**.',
        'İki özdeş küp birer yüzleri çakışacak şekilde yapıştırıldığında **2 yüz içeride kaybolur**, dışarıda 10 yüz kalır.',
        'Üstü açık havuz/akvaryum sorularında **1 taban + 4 yan yüz** toplanır.'
      ],
      pitfalls: [
        'Bir küpün bir ayrıtı 2 katına çıkarılırsa yüzey alanı 2 katına değil **2^{2} = 4 katına** çıkar!',
        'Sadece duvar boyama sorularında taban ve tavanı toplama; yalnızca **Yanal Alan = 2·h·(a + b)** hesapla!'
      ],
      formulas: [
        { label: 'Dikdörtgenler Prizması', expr: 'A = 2 · (a·b + a·c + b·c)' },
        { label: 'Küp Yüzey Alanı', expr: 'A = 6 · a^{2}' },
        { label: 'Yanal Alan (4 Duvar)', expr: 'Yanal Alan = 2 · h · (a + b)' }
      ],
      workedExamples: [
        {
          q: 'Yüzey alanı 294 cm^{2} olan bir küpün bir ayrıt uzunluğu ve tüm ayrıtları toplamı kaç cm’dir?',
          steps: [
            '6 · a^{2} = 294 ⇒ a^{2} = 49 ⇒ a = 7 cm.',
            'Küpün 12 ayrıtı olduğundan tüm ayrıtları toplamı = 12 · 7 = 84 cm.'
          ],
          answer: 'a = 7 cm, Ayrıtlar toplamı = 84 cm'
        },
        {
          q: 'Taban ayrıtları 12 m ve 8 m, derinliği 2 m olan üstü açık bir yüzme havuzunun içi fayansla kaplanacaktır. Kaç m^{2} fayans gerekir?',
          steps: [
            'Alt taban = 12 · 8 = 96 m^{2}.',
            '4 yan duvar (Yanal Alan) = 2 · 2 · (12 + 8) = 4 · 20 = 80 m^{2}.',
            'Toplam = 96 + 80 = 176 m^{2}.'
          ],
          answer: '176 m^{2}'
        },
        {
          q: 'Bir ayrıtı 3 cm olan 3 özdeş küp yan yana yapıştırılarak bir kare prizma elde ediliyor. Oluşan yeni cismin yüzey alanı kaç cm^{2}’dir?',
          steps: [
            'Yeni prizmanın ayrıtları: 9 cm, 3 cm ve 3 cm.',
            'Alan = 2 · (9·3 + 9·3 + 3·3) = 2 · (27 + 27 + 9) = 2 · 63 = 126 cm^{2}.'
          ],
          answer: '126 cm^{2}'
        }
      ],
      questions: [
        {
          q: 'Şekildeki dikdörtgenler prizmasının tüm yüzey alanı kaç cm^{2}’dir?',
          visual: { type: 'prism', a: '9 cm', b: '5 cm', c: '4 cm', title: 'Dikdörtgenler Prizması' },
          options: ['180 cm^{2}', '202 cm^{2}', '101 cm^{2}', '220 cm^{2}'],
          answer: 1,
          hint: '2 · (9·5 + 9·4 + 5·4).',
          explain: '2 · (45 + 36 + 20) = 2 · 101 = 202 cm^{2}.'
        },
        {
          q: 'Bir ayrıtı 4 cm olan küp şeklindeki 3 özdeş blok yan yana yapıştırılıyor. Oluşan kare prizmanın yüzey alanı kaç cm^{2}’dir?',
          options: ['192 cm^{2}', '224 cm^{2}', '256 cm^{2}', '288 cm^{2}'],
          answer: 1,
          hint: '3 küpün 18 yüzünden 4 yüz içeride kalır ⇒ 14 kare yüz dışarıda! (14 · 4^{2})',
          explain: 'Bir yüz = 16 cm^{2}. 14 · 16 = 224 cm^{2}.'
        },
        {
          q: 'Yüzey alanı 150 cm^{2} olan bir küpün TÜM AYRITLARININ uzunlukları toplamı kaç cm’dir?',
          options: ['30 cm', '45 cm', '60 cm', '72 cm'],
          answer: 2,
          hint: '6 · a^{2} = 150 ⇒ a = 5 cm. Küpün 12 ayrıtı vardır!',
          explain: 'a = 5 cm ⇒ 12 · 5 = 60 cm.'
        },
        {
          q: 'Taban ayrıtları 10 m ve 6 m, yüksekliği 3 m olan üstü açık bir buz deposunun iç tabanı ve 4 yan duvarı kaplanacaktır. Toplam kaplama alanı kaç m^{2}’dir?',
          visual: { type: 'prism', a: '10 m', b: '6 m', c: '3 m', title: 'Üstü Açık Depo' },
          options: ['156 m^{2}', '180 m^{2}', '216 m^{2}', '96 m^{2}'],
          answer: 0,
          hint: 'Alt taban (60) + 4 yan duvar [2 · 3 · (10 + 6)].',
          explain: '60 + 96 = 156 m^{2}.'
        },
        {
          q: 'Bir küpün bir ayrıt uzunluğu 3 katına çıkarılırsa yüzey alanı kaç katına çıkar?',
          options: ['3', '6', '9', '27'],
          answer: 2,
          hint: 'Alan formülünde a^{2} vardır: (3a)^{2} = 9a^{2}.',
          explain: 'Yüzey alanı 3^{2} = 9 katına çıkar.'
        },
        {
          q: 'Taban ayrıtı 6 cm, yüzey alanı 264 cm^{2} olan bir KARE PRİZMANIN yüksekliği kaç cm’dir?',
          options: ['6 cm', '7 cm', '8 cm', '9 cm'],
          answer: 2,
          hint: 'İki kare taban = 2 · 36 = 72 cm^{2}. 4 yan yüz = 264 − 72 = 192 cm^{2}.',
          explain: 'Bir yan yüz = 192 ÷ 4 = 48 cm^{2}. Yükseklik = 48 ÷ 6 = 8 cm.'
        },
        {
          q: 'Ayrıtları 8 cm, 6 cm ve 4 cm olan bir kutunun metrekare yerine cm^{2} maliyeti 0,5 TL olan kâğıtla tamamen kaplanması kaç TL tutar?',
          options: ['96 TL', '104 TL', '112 TL', '208 TL'],
          answer: 1,
          hint: 'Önce yüzey alanını bul: 2 · (48 + 32 + 24) = 208 cm^{2}.',
          explain: '208 · 0,5 = 104 TL.'
        },
        {
          q: 'Ayrıtları 10 cm, 5 cm ve 4 cm olan bir prizmanın birbirinden farklı 3 yüzünün alanları toplamı kaç cm^{2}’dir?',
          options: ['110 cm^{2}', '150 cm^{2}', '200 cm^{2}', '220 cm^{2}'],
          answer: 0,
          hint: 'a·b + a·c + b·c toplamını bul (2 ile çarpma!).',
          explain: '50 + 40 + 20 = 110 cm^{2}.'
        }
      ]
    },
    {
      id: 'g7-prizma-hacim',
      theme: 'GEOMETRİK NİCELİKLER (1)',
      title: 'Prizma Hacmi ve Hacim—Sıvı Ölçme Birimleri',
      outcomes: [
        'MAT.7.4.3. Dikdörtgenler prizmasının hacmini eş nesneler aracılığıyla yorumlayabilme',
        'MAT.7.4.4. Dikdörtgenler prizmasının hacim bağıntısını değerlendirebilme',
        'MAT.7.4.5. Hacim ölçme birimleri arasındaki ilişkileri değerlendirebilme'
      ],
      summary: 'Dikdörtgenler prizmasının hacmi V = a · b · c bağıntısıyla bulunur. Hacim birimleri biner biner dönüşür ve 1 dm^{3} = 1 L köprüsüyle sıvı ölçme birimlerine bağlanır.',
      notes: [
        '**V = a · b · c = Taban Alanı · Yükseklik**. Küp hacmi: **V = a^{3}**.',
        'Hacim merdiveni (**m^{3} → dm^{3} → cm^{3} → mm^{3}**): Aşağı **×1000**, yukarı **÷1000**.',
        'Sıvı ölçüsü bağlantısı: **1 dm^{3} = 1 L**, **1 cm^{3} = 1 mL**, **1 m^{3} = 1 000 L**.'
      ],
      pitfalls: [
        'Küpün ayrıtı 2 katına çıkarsa hacmi 2 katına değil **2^{3} = 8 katına** çıkar!',
        'Kutu içine küçük küp yerleştirirken ayrıtlar tam bölünmüyorsa **her ayrıt ayrı ayrı bölünür** (tam sayı kısmı alınır)!'
      ],
      formulas: [
        { label: 'Prizma Hacmi', expr: 'V = a · b · c = Taban Alanı · h' },
        { label: 'Hacim Dönüşümü', expr: '1 m^{3} = 1000 dm^{3}  |  1 dm^{3} = 1000 cm^{3}' },
        { label: 'Hacim ↔ Sıvı', expr: '1 dm^{3} = 1 L  |  1 cm^{3} = 1 mL' }
      ],
      workedExamples: [
        {
          q: 'Ayrıtları 60 cm, 40 cm ve 50 cm olan bir akvaryumun \\frac{3}{4}’ü su ile doludur. Akvaryumda kaç LİTRE su vardır?',
          steps: [
            'Tam hacim = 60 · 40 · 50 = 120 000 cm^{3} = 120 dm^{3} = 120 L.',
            'Suyun hacmi = 120 · \\frac{3}{4} = 90 Litre.'
          ],
          answer: '90 Litre'
        },
        {
          q: 'Taban ayrıtları 50 cm ve 40 cm olan boş bir akvaryuma 36 Litre su dökülürse suyun yüksekliği kaç cm olur?',
          steps: [
            '36 L = 36 dm^{3} = 36 000 cm^{3}.',
            'Taban alanı = 50 · 40 = 2 000 cm^{2}.',
            'Yükseklik = 36 000 ÷ 2 000 = 18 cm.'
          ],
          answer: '18 cm'
        },
        {
          q: 'Ayrıtları 15 cm, 11 cm ve 8 cm olan kutunun içine ayrıtı 3 cm olan küplerden EN FAZLA kaç tane yerleştirilebilir?',
          steps: [
            '15 ÷ 3 = 5, 11 ÷ 3 = 3 (2 cm artar), 8 ÷ 3 = 2 (2 cm artar).',
            'En fazla = 5 · 3 · 2 = 30 küp.'
          ],
          answer: '30 küp'
        }
      ],
      questions: [
        {
          q: 'Şekildeki akvaryumun \\frac{2}{3}’ü su ile doludur. Akvaryumda kaç LİTRE su vardır?',
          visual: { type: 'prism', a: '60 cm', b: '50 cm', c: '30 cm', title: 'Dikdörtgenler Prizması Akvaryum' },
          options: ['45 L', '60 L', '75 L', '90 L'],
          answer: 1,
          hint: 'Tam hacim = 60·50·30 = 90 000 cm^{3} = 90 L.',
          explain: '90 · \\frac{2}{3} = 60 Litre.'
        },
        {
          q: 'Taban ayrıtları 40 cm ve 25 cm olan boş bir kaba 18 Litre su konulduğunda suyun yüksekliği kaç cm olur?',
          options: ['12 cm', '15 cm', '18 cm', '20 cm'],
          answer: 2,
          hint: '18 L = 18 000 cm^{3}; taban alanı = 40 · 25 = 1 000 cm^{2}.',
          explain: '18 000 ÷ 1 000 = 18 cm.'
        },
        {
          q: '0,04 m^{3} + 15 dm^{3} + 5 000 cm^{3} toplamı kaç LİTREDİR?',
          options: ['24 L', '55 L', '60 L', '65 L'],
          answer: 2,
          hint: 'Hepsini dm^{3} (Litre) cinsine çevir: 40 L + 15 L + 5 L.',
          explain: '0,04 m^{3} = 40 L; 15 dm^{3} = 15 L; 5 000 cm^{3} = 5 L. Toplam = 60 L.'
        },
        {
          q: 'Ayrıtları 13 cm, 9 cm ve 6 cm olan bir koliye ayrıtı 3 cm olan küp kutulardan EN FAZLA kaç tane sığar?',
          options: ['24', '26', '27', '30'],
          answer: 0,
          hint: 'Her ayrıtı ayrı ayrı 3’e bölüp tam kısımlarını çarp: 4 · 3 · 2.',
          explain: '13’e 4 tane, 9’a 3 tane, 6’ya 2 tane sığar ⇒ 4 · 3 · 2 = 24 küp.'
        },
        {
          q: 'Yüzey alanı 96 cm^{2} olan bir küpün HACMİ kaç cm^{3}’tür?',
          options: ['32 cm^{3}', '48 cm^{3}', '64 cm^{3}', '128 cm^{3}'],
          answer: 2,
          hint: '6 · a^{2} = 96 ⇒ a = 4 cm; hacim = a^{3}.',
          explain: '4^{3} = 64 cm^{3}.'
        },
        {
          q: '2,5 dm^{3} su, her biri 250 mL alan bardaklara doldurulursa kaç bardak tamamen dolar?',
          options: ['5', '8', '10', '25'],
          answer: 2,
          hint: '2,5 dm^{3} = 2 500 cm^{3} = 2 500 mL.',
          explain: '2 500 ÷ 250 = 10 bardak.'
        },
        {
          q: 'Bir küpün bir ayrıt uzunluğu 2 katına çıkarılırsa hacmi kaç katına çıkar?',
          options: ['2', '4', '6', '8'],
          answer: 3,
          hint: '(2a)^{3} = 8a^{3}.',
          explain: 'Hacim 2^{3} = 8 katına çıkar.'
        },
        {
          q: 'Ayrıtları 8 dm, 5 dm ve 4 dm olan bir su deposundaki su dakikada 8 Litre boşaltan muslukla kaç dakikada tamamen boşalır?',
          options: ['16 dk', '20 dk', '25 dk', '32 dk'],
          answer: 1,
          hint: 'Hacim = 8 · 5 · 4 = 160 dm^{3} = 160 L.',
          explain: '160 ÷ 8 = 20 dakika.'
        }
      ]
    },
    {
      id: 'g7-istatistik',
      theme: 'İSTATİSTİKSEL ARAŞTIRMA SÜRECİ',
      title: 'Sürekli Veri, Grafikler ve Yorum Eleştirisi',
      outcomes: [
        'MAT.7.6.1. Kategorik veya nicel (sürekli) veri ile çalışabilme ve veriye dayalı karar verebilme',
        'MAT.7.6.2. Başkaları tarafından oluşturulan kategorik veya nicel (sürekli) veriye dayalı istatistiksel sonuç veya yorumları tartışabilme'
      ],
      summary: 'Ölçümle elde edilen sürekli nicel veriler (sıcaklık, süre, boy) uygun grafiklerle analiz edilir; başkalarının sunduğu grafik ve istatistiksel iddialardaki ölçek/örneklem yanıltmaları eleştirel biçimde değerlendirilir.',
      notes: [
        '**Sürekli nicel veri**: Ölçümle bulunan ve iki değer arasında sonsuz ara değer alabilen verilerdir (sıcaklık −4,2°C, boy 162,5 cm).',
        '**Mod (Tepe Değer)**: En çok tekrar eden veri. **Medyan (Ortanca)**: Sıralı veride tam ortadaki değer (çift sayıda veride ortadaki ikisinin ortalaması).',
        '**Yanıltıcı Grafik Hileleri**: (1) Dikey eksenin 0’dan başlamaması (kesik eksen), (2) Eşit olmayan ölçek aralıkları, (3) Çok küçük veya taraflı (yanlı) örneklem!'
      ],
      pitfalls: [
        'Medyan (ortanca) bulmadan önce verileri **mutlaka küçükten büyüğe sırala**; sırasız listeden ortadakini almak en sık yapılan hatadır!',
        'Uç değer (çok büyük veya çok küçük tek bir veri) aritmetik ortalamayı aşırı etkiler; böyle durumlarda **medyan** daha gerçekçi bir özet verir.'
      ],
      formulas: [
        { label: 'Medyan (Çift Adet)', expr: 'Ortadaki iki verinin ortalaması' },
        { label: 'Mod (Tepe Değer)', expr: 'En yüksek frekanslı (en çok tekrar eden) değer' },
        { label: 'Daire Dilimi', expr: 'Merkez Açı = \\frac{Veri}{Toplam} · 360°' }
      ],
      workedExamples: [
        {
          q: '14, 9, 18, 12, 25, 16 veri grubunun medyanını (ortancasını) bulunuz.',
          steps: [
            'Önce küçükten büyüğe sıralayalım: 9, 12, 14, 16, 18, 25.',
            '6 veri (çift adet) olduğundan ortadaki iki sayı 14 ve 16 dır.',
            'Medyan = \\frac{14 + 16}{2} = 15.'
          ],
          answer: '15'
        },
        {
          q: 'Bir şirket maaşları 20 bin, 22 bin, 22 bin, 24 bin ve yöneticinin 112 bin TL olan 5 kişilik ekibin "ortalama maaş 40 bin TL" olduğunu duyuruyor. Bu yorum neden yanıltıcıdır?',
          steps: [
            'Ortalama = (20+22+22+24+112) ÷ 5 = 40 bin TL’dir; ancak 112 bin TL aşırı uç değerdir.',
            'Medyan = 22 bin TL olup çalışanların gerçek durumunu çok daha doğru temsil eder.'
          ],
          answer: 'Uç değer (112 bin TL) ortalamayı yapay biçimde yükselttiği için yanıltıcıdır.'
        },
        {
          q: 'Dikey ekseni 80’den başlatılan bir grafikte A = 84 (4 br boy) ve B = 92 (12 br boy) gösterilmiştir. B’nin A’nın 3 katı olduğu iddiası doğru mudur?',
          steps: [
            'Gerçekte 92 ÷ 84 ≈ 1,10 (sadece ~%10 fazla).',
            'Eksen 0 yerine 80’den başladığı için görsel boy oranı 12 ÷ 4 = 3 kat gibi yanıltıcı görünür.'
          ],
          answer: 'Yanlıştır; kesik eksen nedeniyle görsel abartı oluşmuştur.'
        }
      ],
      questions: [
        {
          q: 'Şekildeki grafikte dikey eksen 80’den başlatılmıştır. Bu grafik hakkında yapılan hangi eleştiri DOĞRUDUR?',
          visual: { type: 'bars', title: 'Sınav Ortalamaları (Kesik Eksen)', yStart: 80, items: [{k:'A Şubesi',v:84},{k:'B Şubesi',v:92}] },
          options: [
            'B Şubesinin ortalaması A Şubesinin 3 katıdır.',
            'Eksen 0’dan başlamadığı için 8 puanlık fark abartılı görünmektedir.',
            'A Şubesi daha yüksek puan almıştır.',
            'Bu veri sadece çizgi grafiğiyle gösterilebilir.'
          ],
          answer: 1,
          hint: 'Gerçek değerler 84 ve 92; fakat eksen 80’den başlıyor!',
          explain: '92 − 84 = 8 puanlık fark, eksen 80’den başladığı için sütun boyunda 3 kat gibi yanıltıcı görünür.'
        },
        {
          q: 'Grafikte 5 gün boyunca ölçülen dağ zirvesi sıcaklıkları verilmiştir. Bu verilerin MEDYANI (ortancası) kaç °C’dir?',
          visual: { type: 'lineChart', title: 'Zirve Sıcaklıkları (°C)', items: [{k:'Pzt',v:-4},{k:'Sal',v:-1},{k:'Çar',v:3},{k:'Per',v:-2},{k:'Cum',v:1}] },
          options: ['−2°C', '−1°C', '0°C', '1°C'],
          answer: 1,
          hint: 'Sıcaklıkları küçükten büyüğe sırala: −4, −2, −1, 1, 3.',
          explain: 'Sıralı 5 verinin tam ortasındaki 3. değer −1°C dir.'
        },
        {
          q: '18, 12, 24, 15, 30, 21 veri grubunun MEDYANI (ortancası) kaçtır?',
          options: ['18', '19,5', '20', '21'],
          answer: 1,
          hint: 'Sırala: 12, 15, 18, 21, 24, 30. Ortadaki ikisinin ortalamasını al.',
          explain: '\\frac{18 + 21}{2} = 19,5.'
        },
        {
          q: '10, 12, 12, 14, 15 ve 87 sayılarından oluşan veri grubunun merkezini temsil etmek için aritmetik ortalama yerine MEDYAN kullanılması neden daha uygundur?',
          options: [
            '87 aşırı uç değeri aritmetik ortalamayı yapay olarak yükselttiği için',
            'Veri sayısı çift olduğu için',
            'Tepe değer (mod) bulunamadığı için',
            'Tüm veriler negatif olduğu için'
          ],
          answer: 0,
          hint: '87 diğer tüm verilerden çok uzakta bir uç değerdir.',
          explain: 'Uç değerler ortalamayı bozar (ortalama 25 olurken medyan 13’tür); bu yüzden medyan daha gerçekçidir.'
        },
        {
          q: 'Aşağıdakilerden hangisi SÜREKLİ NİCEL veri grubuna örnektir?',
          options: [
            'Bir sınıftaki öğrencilerin ayakkabı numaraları',
            'Bir haftada okunan kitap sayıları',
            'Kayakçıların pisti tamamlama süreleri (saniye)',
            'Öğrencilerin seçtiği kulüp adları'
          ],
          answer: 2,
          hint: 'Ölçüm aletiyle ölçülen ve ara ondalık değerler alabilen veri süreklidir.',
          explain: 'Süre (ör. 42,37 sn) ölçümle elde edilen sürekli nicel veridir.'
        },
        {
          q: 'Bir okulda tüm öğrencilerin kütüphane kullanımını ölçmek için yalnızca kütüphane kulübündeki 12 öğrenciyle anket yapılması hangi bilimsel hatayı oluşturur?',
          options: [
            'Daire grafiği çizilememesi',
            'Örneklemin yanlı (taraflı) ve yetersiz seçilmesi',
            'Sürekli veri toplanması',
            'Açıklığın sıfır çıkması'
          ],
          answer: 1,
          hint: 'Kütüphane kulübü üyeleri tüm okulu tarafsız temsil edebilir mi?',
          explain: 'Örneklem hem taraflı hem de çok küçüktür; okul geneline genellenemez.'
        },
        {
          q: 'Bir veri grubunda 4, 7, 7, 9, 11, 11, ★ verileri vardır. Bu veri grubunun TEK BİR tepe değeri (modu) ve modu 11 olduğuna göre ★ kaçtır?',
          options: ['4', '7', '9', '11'],
          answer: 3,
          hint: 'Şu an 7 ve 11 ikişer kez geçiyor; 11’in tek mod olması için kaç kez geçmeli?',
          explain: '★ = 11 olursa 11 üç kez tekrar eder ve tek tepe değer (mod) olur.'
        },
        {
          q: '72 sporcunun katıldığı kış kampında 18 sporcu tırmanış seçmiştir. Daire grafiğinde tırmanış diliminin merkez açısı kaç derecedir?',
          options: ['60°', '72°', '90°', '108°'],
          answer: 2,
          hint: '\\frac{18}{72} = \\frac{1}{4}.',
          explain: '\\frac{1}{4} · 360° = 90°.'
        }
      ]
    }
  ]
};
