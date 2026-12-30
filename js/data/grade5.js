/**
 * 5. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v2 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[5] = {
  grade: 5,
  title: '5. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#0284c7',
  topics: [
    {
      id: 'g5-cokgenler',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Çokgenler ve Temel Özellikleri',
      outcomes: [
        'MAT.5.3.5. Çokgenleri düzlemde ardışık olarak kesişen doğruların oluşturduğu kapalı şekiller olarak yorumlayabilme',
        'MAT.5.3.6. Çokgenlerin özellikleri ile ilgili edindiği deneyimleri yansıtabilme'
      ],
      summary: 'Düzlemde en az 3 doğru parçasının uç uca eklenmesiyle oluşturulan kapalı geometrik şekillere çokgen denir. Çokgenler kenar sayılarına göre adlandırılır ve temel elemanları kenar, köşe, iç açı ve köşegendir.',
      notes: [
        'Bir **n-gen**de kenar sayısı = köşe sayısı = iç açı sayısı = **n** dir.',
        'Ardışık olmayan (komşu olmayan) iki köşeyi birleştiren doğru parçasına **köşegen** denir.',
        'Bir köşeden çizilen tüm köşegenler çokgeni **(n − 2)** tane üçgene ayırır.',
        'Kenar uzunlukları ve iç açıları eşit olan çokgenlere **düzgün çokgen** (eşkenar üçgen, kare vb.) denir.'
      ],
      pitfalls: [
        'Üçgenin tüm köşeleri birbirine komşu olduğundan **üçgenin köşegeni yoktur (0 adet)**; 1 veya 3 sanılmamalıdır.',
        'Çember, daire gibi eğri kenarlı veya ucu açık bırakılmış şekiller **çokgen değildir**.',
        'Köşegen sayısı bulunurken kenarlar köşegen olarak sayılmaz!'
      ],
      formulas: [
        { label: 'Temel Eşitlik', expr: 'Kenar = Köşe = İç Açı = n' },
        { label: '1 Köşeden Köşegen', expr: 'n − 3' },
        { label: 'Oluşan Üçgen Sayısı', expr: 'n − 2' }
      ],
      workedExamples: [
        {
          q: 'Bir çokgenin tek bir köşesinden çizilen tüm köşegenler bu çokgeni 5 tane üçgene ayırmaktadır. Bu çokgenin kenar sayısı, adı ve bir köşesinden çizilen köşegen sayısı kaçtır?',
          steps: [
            'Bir köşeden çizilen köşegenler çokgeni (n − 2) üçgene ayırır.',
            'n − 2 = 5 ⇒ n = 7 (Yedigen).',
            'Bir köşeden çizilen köşegen sayısı = n − 3 = 7 − 3 = 4 tanedir.'
          ],
          answer: '7 kenarlı (Yedigen), bir köşeden 4 köşegen çizilir.'
        },
        {
          q: 'Bir sekizgenin köşe sayısı ile bir beşgenin bir köşesinden çizilebilen köşegen sayısının çarpımı kaçtır?',
          steps: [
            'Sekizgenin köşe sayısı = 8.',
            'Beşgende bir köşeden çizilen köşegen = 5 − 3 = 2.',
            'Çarpım = 8 · 2 = 16 bulunur.'
          ],
          answer: '16'
        },
        {
          q: 'Çevresi 84 cm olan düzgün bir altıgenin bir kenarı ile çevresi 60 cm olan bir karenin bir kenarının uzunlukları farkı kaç cm’dir?',
          steps: [
            'Düzgün altıgenin 6 eş kenarı vardır: 84 ÷ 6 = 14 cm.',
            'Karenin 4 eş kenarı vardır: 60 ÷ 4 = 15 cm.',
            'Fark = 15 − 14 = 1 cm.'
          ],
          answer: '1 cm'
        }
      ],
      questions: [
        {
          q: 'Şekildeki altıgenin kırmızı köşesinden çizilebilecek tüm köşegenler gösterilmiştir. Bu köşegenler altıgeni kaç tane üçgene ayırır?',
          visual: { type: 'polygon', sides: 6, title: 'Bir Köşeden Köşegenleri Çizilmiş Altıgen', showDiags: true },
          options: ['3', '4', '5', '6'],
          answer: 1,
          hint: 'Bir köşeden çizilen köşegenler n-geni (n − 2) üçgene ayırır.',
          explain: 'Altıgende n = 6 olduğundan 6 − 3 = 3 köşegen çizilir ve bu köşegenler altıgeni 6 − 2 = 4 üçgene ayırır.'
        },
        {
          q: 'Bir çokgenin tek bir köşesinden en fazla 5 köşegen çizilebiliyorsa bu çokgenin kenar sayısı ile iç açı sayısının toplamı kaçtır?',
          options: ['12', '14', '16', '18'],
          answer: 2,
          hint: 'n − 3 = 5 denkleminden önce kenar sayısını (n) bul.',
          explain: 'n − 3 = 5 ⇒ n = 8 (sekizgen). 8 kenar + 8 iç açı = 16.'
        },
        {
          q: 'Şekildeki beşgende bir köşeden çizilebilen köşegen sayısı ile beşgenin toplam köşe sayısının çarpımı kaçtır?',
          visual: { type: 'polygon', sides: 5, title: 'Beşgen ve Köşegenleri', showDiags: true },
          options: ['10', '15', '20', '25'],
          answer: 0,
          hint: 'Beşgende köşe sayısı 5, bir köşeden çizilen köşegen sayısı 5 − 3 = 2 dir.',
          explain: '5 · 2 = 10 bulunur.'
        },
        {
          q: 'Bir çokgenin bir köşesinden çizilen köşegenler çokgeni 6 üçgene ayırdığına göre bu çokgen aşağıdakilerden hangisidir?',
          options: ['Altıgen', 'Yedigen', 'Sekizgen', 'Dokuzgen'],
          answer: 2,
          hint: 'Üçgen sayısı = n − 2.',
          explain: 'n − 2 = 6 ⇒ n = 8 olduğundan çokgen sekizgendir.'
        },
        {
          q: 'Kenar uzunlukları eşit bir yedigenin çevresi 91 cm’dir. Bu yedigenin bir kenar uzunluğu ile bir kenarı 9 cm olan eşkenar üçgenin kenar uzunluğu toplamı kaç cm’dir?',
          visual: { type: 'polygon', sides: 7, title: 'Çevresi 91 cm Olan Düzgün Yedigen', showDiags: false },
          options: ['20 cm', '21 cm', '22 cm', '24 cm'],
          answer: 2,
          hint: 'Yedigenin 1 kenarı = 91 ÷ 7.',
          explain: '91 ÷ 7 = 13 cm. 13 + 9 = 22 cm.'
        },
        {
          q: 'Aşağıdaki ifadelerden hangisi TÜM çokgenler için her zaman DOĞRUDUR?',
          options: [
            'En az bir köşegeni vardır.',
            'Kenar sayısı, iç açı sayısına eşittir.',
            'Tüm kenar uzunlukları birbirine eşittir.',
            'Bir köşeden en az 2 köşegen çizilebilir.'
          ],
          answer: 1,
          hint: 'Üçgeni düşünerek diğer şıkları ele!',
          explain: 'Üçgenin köşegeni 0 olduğundan A ve D yanlıştır; kenarlar farklı olabileceğinden C yanlıştır. Her çokgende kenar sayısı = iç açı sayısıdır.'
        },
        {
          q: 'İki farklı çokgenden birincisinin kenar sayısı 9, ikincisinin bir köşesinden çizilen köşegen sayısı 3’tür. İki çokgenin toplam köşe sayısı kaçtır?',
          options: ['12', '14', '15', '16'],
          answer: 2,
          hint: 'İkinci çokgende n − 3 = 3 ⇒ n = 6.',
          explain: '1. çokgen 9 köşeli, 2. çokgen 6 köşelidir. Toplam = 9 + 6 = 15.'
        },
        {
          q: 'Bir dikdörtgenin iki köşegeni aynı anda çizildiğinde dikdörtgenin içinde en küçük kaç adet üçgen bölge oluşur?',
          options: ['2', '3', '4', '6'],
          answer: 2,
          hint: 'İki köşegen ortada kesişerek şekli 4 üçgene böler.',
          explain: 'Köşegenlerin kesişim noktası dikdörtgeni 4 küçük üçgensel bölgeye ayırır.'
        }
      ]
    },
    {
      id: 'g5-ucgenler',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Kesişen Çemberler ve Üçgen Çeşitleri',
      outcomes: [
        'MAT.5.3.7. İki noktada kesişen çember çiftinin merkezleri ve kesişim noktalarından biri ile inşa edilen üçgenlerin kenar özelliklerine yönelik çıkarım yapabilme'
      ],
      summary: 'Merkezleri A ve B olan iki çember C noktasında kesiştiğinde oluşan ABC üçgeninde |AC| kenarı A merkezli çemberin yarıçapına (r_{1}), |BC| kenarı B merkezli çemberin yarıçapına (r_{2}) eşittir.',
      notes: [
        'Çember üzerindeki her noktanın merkeze olan uzaklığı **yarıçapa (r)** eşittir.',
        '**r_{1} = r_{2} = |AB|** ise oluşan ABC üçgeni **eşkenar üçgendir** (tüm iç açıları 60°).',
        'Üç kenardan **yalnızca ikisi eşitse** (ör. r_{1} = r_{2} ≠ |AB| veya r_{1} = |AB| ≠ r_{2}) üçgen **ikizkenar üçgendir**.',
        'Üç kenar da birbirinden farklıysa (**r_{1} ≠ r_{2} ≠ |AB|**) üçgen **çeşitkenar üçgendir**.'
      ],
      pitfalls: [
        'İki çemberin kesişebilmesi için merkezler arası |AB| uzaklığı, yarıçaplar toplamından (r_{1} + r_{2}) **küçük** olmalıdır.',
        'Soruda yarıçap (r) yerine **çap (R = 2r)** verilmişse önce 2’ye bölerek yarıçapı bulmalısın!'
      ],
      formulas: [
        { label: 'Üçgen Kenarları', expr: '|AC| = r_{1},  |BC| = r_{2},  |AB| = merkezler arası' },
        { label: 'Çap — Yarıçap', expr: 'r = Çap ÷ 2' },
        { label: 'Çevre (ABC)', expr: 'Ç(ABC) = r_{1} + r_{2} + |AB|' }
      ],
      workedExamples: [
        {
          q: 'Çapları 16 cm ve 12 cm olan A ve B merkezli iki çember C noktasında kesişmektedir. Merkezler arası uzaklık |AB| = 8 cm ise ABC üçgeninin çeşidi ve çevresi nedir?',
          steps: [
            'DİKKAT: Çap verilmiş! Önce yarıçapları bulalım: r_{1} = 16 ÷ 2 = 8 cm, r_{2} = 12 ÷ 2 = 6 cm.',
            'Kenarlar: |AC| = 8 cm, |BC| = 6 cm, |AB| = 8 cm.',
            'İki kenarı 8 cm olduğu için **ikizkenar üçgendir**. Çevre = 8 + 6 + 8 = 22 cm.'
          ],
          answer: 'İkizkenar üçgen, Çevre = 22 cm'
        },
        {
          q: 'A ve B merkezli iki eş çember C ve D noktalarında kesişiyor. Her çemberin yarıçapı 9 cm ve |AB| = 9 cm olduğuna göre ACBD dörtgeninin çevresi kaç cm’dir?',
          steps: [
            'C ve D noktaları her iki çemberin üzerindedir: |AC| = |AD| = |BC| = |BD| = 9 cm.',
            'ACBD dörtgeninin 4 dış kenarı da 9 cm olduğundan Çevre = 4 · 9 = 36 cm.'
          ],
          answer: '36 cm'
        },
        {
          q: 'Merkezleri arası 10 cm olan A ve B çemberlerinin kesişim noktasıyla kurulan ikizkenar ABC üçgeninin çevresi 26 cm ve r_{1} = r_{2} ise çemberlerin yarıçapı kaç cm’dir?',
          steps: [
            'r_{1} + r_{2} + 10 = 26 ⇒ r_{1} + r_{2} = 16 cm.',
            'r_{1} = r_{2} olduğundan 16 ÷ 2 = 8 cm bulunur.'
          ],
          answer: '8 cm'
        }
      ],
      questions: [
        {
          q: 'Şekildeki A ve B merkezli iki çember C noktasında kesişmektedir. Oluşan ABC üçgeninin çeşidi ve çevresi aşağıdakilerden hangisidir?',
          visual: { type: 'circlesTriangle', r1: '7 cm', r2: '5 cm', ab: '7 cm', title: 'Kesişen A ve B Merkezli Çemberler' },
          options: ['Eşkenar üçgen, 21 cm', 'İkizkenar üçgen, 19 cm', 'Çeşitkenar üçgen, 19 cm', 'İkizkenar üçgen, 17 cm'],
          answer: 1,
          hint: 'Üçgenin kenarları |AC| = 7 cm, |BC| = 5 cm ve |AB| = 7 cm dir.',
          explain: 'İki kenarı 7 cm olduğundan ikizkenar üçgendir. Çevre = 7 + 5 + 7 = 19 cm.'
        },
        {
          q: 'Çapı 18 cm olan A merkezli çember ile çapı 14 cm olan B merkezli çember C noktasında kesişiyor. |AB| = 10 cm olduğuna göre ABC üçgeninin çevresi kaç cm’dir?',
          options: ['26 cm', '32 cm', '42 cm', '28 cm'],
          answer: 0,
          hint: 'Önce çapları 2’ye bölerek yarıçapları bul: r_{1} = 9 cm, r_{2} = 7 cm.',
          explain: '|AC| = 9 cm, |BC| = 7 cm, |AB| = 10 cm ⇒ Çevre = 9 + 7 + 10 = 26 cm.'
        },
        {
          q: 'Şekildeki gibi C noktasında kesişen çemberlerde r_{1} = 9 cm, r_{2} = 9 cm ve |AB| = 9 cm’dir. A ve B çemberlerinin diğer kesişim noktası D ise ACBD dörtgeninin çevresi kaç cm’dir?',
          visual: { type: 'circlesTriangle', r1: '9 cm', r2: '9 cm', ab: '9 cm', title: 'Eş Çemberlerin Kesişimi' },
          options: ['27 cm', '36 cm', '45 cm', '54 cm'],
          answer: 1,
          hint: 'Dörtgenin 4 kenarı |AC|, |CB|, |BD| ve |DA| uzunluklarının her biri 9 cm dir.',
          explain: '4 · 9 = 36 cm.'
        },
        {
          q: 'İki eş çemberin merkezleri arası |AB| = 12 cm’dir. Kesişim noktası C ile oluşturulan ABC üçgeninin çevresi 32 cm olduğuna göre bu çemberlerden birinin ÇAPI kaç cm’dir?',
          options: ['10 cm', '16 cm', '20 cm', '24 cm'],
          answer: 2,
          hint: 'Önce r_{1} = r_{2} değerini bul, sonra çap için 2 ile çarp!',
          explain: 'r_{1} + r_{2} = 32 − 12 = 20 ⇒ r = 10 cm. Çap = 2 · 10 = 20 cm.'
        },
        {
          q: 'Yarıçapları 6 cm ve 11 cm olan iki çemberin merkezleri arası uzaklık 8 cm’dir. Kesişim noktasıyla oluşturulan üçgen kenarlarına göre hangi türdür?',
          visual: { type: 'circlesTriangle', r1: '6 cm', r2: '11 cm', ab: '8 cm', title: 'Farklı Yarıçaplı İki Çember' },
          options: ['Eşkenar üçgen', 'İkizkenar üçgen', 'Çeşitkenar üçgen', 'Eşkenar dörtgen'],
          answer: 2,
          hint: 'Kenar uzunlukları 6 cm, 8 cm ve 11 cm dir.',
          explain: 'Tüm kenar uzunlukları birbirinden farklı olduğu için çeşitkenar üçgendir.'
        },
        {
          q: 'Çevresi 42 cm olan bir eşkenar üçgen, merkezleri A ve B olan iki eş çemberin kesişimiyle inşa edilmiştir. A merkezli çemberin yarıçapı kaç cm’dir?',
          options: ['7 cm', '12 cm', '14 cm', '21 cm'],
          answer: 2,
          hint: 'Eşkenar üçgenin bir kenarı çemberin yarıçapına eşittir.',
          explain: '42 ÷ 3 = 14 cm.'
        },
        {
          q: 'Bir üçgenin kenar uzunlukları (2 · r_{1}) = 16 cm, r_{2} = 8 cm ve |AB| = 11 cm şeklinde veriliyor. Bu üçgenin türü ve çevresi nedir?',
          options: ['İkizkenar, 27 cm', 'Çeşitkenar, 35 cm', 'İkizkenar, 35 cm', 'Eşkenar, 24 cm'],
          answer: 0,
          hint: '2 · r_{1} = 16 ise r_{1} = 8 cm olur!',
          explain: 'Kenarlar 8 cm, 8 cm ve 11 cm olduğundan ikizkenar üçgendir. Çevre = 8 + 8 + 11 = 27 cm.'
        },
        {
          q: 'Merkezleri arası 9 cm olan A ve B çemberleri C noktasında kesişiyor. A çemberinin yarıçapı 9 cm olduğuna göre ABC üçgeninin EŞKENAR olması için B çemberinin yarıçapı kaç cm olmalıdır?',
          options: ['5 cm', '7 cm', '9 cm', '12 cm'],
          answer: 2,
          hint: 'Eşkenar üçgende tüm kenarlar eşittir: r_{1} = r_{2} = |AB|.',
          explain: '|AB| = 9 cm ve r_{1} = 9 cm olduğundan üçgenin eşkenar olması için r_{2} = 9 cm olmalıdır.'
        }
      ]
    },
    {
      id: 'g5-dogal-sayilar',
      theme: 'SAYILAR VE NİCELİKLER (1)',
      title: 'Çok Basamaklı Doğal Sayılar (Milyonlar)',
      outcomes: [
        'MAT.5.1.1. Altı basamaklı sayıları okuma ve yazmayı çok basamaklı sayılara genelleyebilme'
      ],
      summary: '7, 8 ve 9 basamaklı doğal sayılar sağdan sola doğru üçerli bölükler hâlinde (Birler, Binler, Milyonlar Bölüğü) gruplanır; basamak değeri ve sayı değeri kavramlarıyla çözümlenir ve karşılaştırılır.',
      notes: [
        'Okuma ve yazma **soldan sağa** bölük adlarıyla yapılır; **birler bölüğünün adı okunmaz**.',
        'Rakamın bulunduğu yerle çarpımı **Basamak Değeri**, rakamın kendi değeri **Sayı Değeri**dir.',
        'Sıralama yaparken önce **basamak sayısı** fazla olan büyüktür; eşitse en soldaki basamaktan başlanarak karşılaştırılır.'
      ],
      pitfalls: [
        'Okunmayan basamaklar atlanırsa basamak kayar! Her bölükte (en soldaki hariç) **tam 3 rakam** bulunmalıdır (Örn: 6 milyon 45 = **6 000 045**).',
        'Bir sayının **rakamları toplamı** sayı değerleri toplamıdır; basamak değerleri toplamı ise **sayının kendisidir**!'
      ],
      formulas: [
        { label: 'Bölük Yapısı', expr: '[Milyonlar] · [Binler] · [Birler]' },
        { label: 'Basamak Değeri', expr: 'Rakam · Bulunduğu Basamak (10^{k})' },
        { label: '9 Basamaklı En Küçük/Büyük', expr: '100 000 000  —  999 999 999' }
      ],
      workedExamples: [
        {
          q: '408 572 196 doğal sayısındaki 8 ve 5 rakamlarının basamak değerleri toplamı ile binler bölüğündeki rakamların sayı değerleri toplamının farkı kaçtır?',
          steps: [
            '8 milyonlar basamağında → 8 000 000; 5 yüz binler basamağında → 500 000. Toplam = 8 500 000.',
            'Binler bölüğü 572 dir. Sayı değerleri toplamı = 5 + 7 + 2 = 14.',
            'Fark = 8 500 000 − 14 = 8 499 986.'
          ],
          answer: '8 499 986'
        },
        {
          q: 'Milyonlar bölüğü 305, birler bölüğü 47 olan 9 basamaklı bir doğal sayının binler bölüğündeki rakamları toplamı 12 ve tüm rakamları birbirinden farklı değildir. Binler bölüğü EN KÜÇÜK kaç olabilir?',
          steps: [
            'Binler bölüğü 3 basamaklıdır (abc) ve a + b + c = 12 olmalıdır.',
            'En küçük değer için yüz binler basamağı 0 seçilebilir: 0 + b + c = 12.',
            'b en küçük 3, c en büyük 9 olur ⇒ 039. Sayı: 305 039 047.'
          ],
          answer: '039 (Sayı: 305 039 047)'
        },
        {
          q: '3, 0, 8, 1, 6, 4, 9, 2 rakamlarının tamamı birer kez kullanılarak oluşturulan 8 basamaklı EN KÜÇÜK çift sayı kaçtır?',
          steps: [
            'En sola 0 gelemeyeceği için 1, hemen yanına 0 konur: 10...',
            'Kalan rakamlar (2, 3, 4, 6, 8, 9) küçükten büyüğe sıralanır; çift olması için en sona 8 gelmelidir.',
            'Sayı: 10 234 698.'
          ],
          answer: '10 234 698'
        }
      ],
      questions: [
        {
          q: '"İki yüz dört milyon doksan bin yetmiş" doğal sayısında kaç tane 0 (sıfır) rakamı vardır?',
          options: ['3', '4', '5', '6'],
          answer: 2,
          hint: 'Sayıyı 3’erli bölüklerle yaz: 204 | 090 | 070.',
          explain: '204 090 070 sayısında tam 5 tane sıfır rakamı vardır.'
        },
        {
          q: '58 436 912 sayısında 4 rakamının basamak değeri ile 8 rakamının basamak değerinin toplamı kaçtır?',
          options: ['8 400 000', '8 040 000', '84 000 000', '8 004 000'],
          answer: 0,
          hint: '8 milyonlar (8 000 000), 4 yüz binler (400 000) basamağındadır.',
          explain: '8 000 000 + 400 000 = 8 400 000.'
        },
        {
          q: 'Tablodaki kayak merkezlerinin yıllık ziyaretçi sayıları büyükten küçüğe sıralandığında 2. sırada hangisi yer alır?',
          visual: { type: 'unitTable', title: 'Yıllık Ziyaretçi Sayıları', rows: [['Palandöken','12 089 400'],['Erciyes','12 809 040'],['Uludağ','12 098 999'],['Kartalkaya','9 998 750']] },
          options: ['Palandöken', 'Erciyes', 'Uludağ', 'Kartalkaya'],
          answer: 2,
          hint: 'Binler bölüklerini karşılaştır: 809 > 098 > 089.',
          explain: '12 809 040 (Erciyes) > 12 098 999 (Uludağ) > 12 089 400 (Palandöken) > 9 998 750. 2. sırada Uludağ vardır.'
        },
        {
          q: 'Birler bölüğü 8, milyonlar bölüğü 74 ve binler bölüğü 35 olan doğal sayının rakamları toplamı kaçtır?',
          options: ['19', '24', '27', '31'],
          answer: 2,
          hint: 'Sayı: 74 035 008.',
          explain: '7 + 4 + 0 + 3 + 5 + 0 + 0 + 8 = 27.'
        },
        {
          q: 'Rakamları birbirinden farklı 8 basamaklı EN KÜÇÜK doğal sayının on binler basamağındaki rakam kaçtır?',
          options: ['2', '3', '4', '5'],
          answer: 1,
          hint: 'Sayı 10 234 567 dir; binler bölüğü 234’ün ortasındaki basamağa bak!',
          explain: '10 234 567 sayısında binler bölüğü 234 olduğundan on binler basamağındaki rakam 3’tür.'
        },
        {
          q: '60A 482 159 < 603 482 159 eşitsizliğinde A yerine yazılabilecek rakamların toplamı kaçtır?',
          options: ['3', '5', '6', '10'],
          answer: 0,
          hint: 'A rakamı 3’ten küçük olmalıdır: 0, 1, 2.',
          explain: '0 + 1 + 2 = 3.'
        },
        {
          q: '905 040 012 doğal sayısının on milyonlar basamağı 3 artırılıp yüz binler basamağı 2 artırılırsa sayı ne kadar artar?',
          options: ['3 200 000', '30 200 000', '32 000 000', '30 020 000'],
          answer: 1,
          hint: '3 · 10 000 000 + 2 · 100 000.',
          explain: '30 000 000 + 200 000 = 30 200 000 artar.'
        },
        {
          q: 'Bölüklerindeki sayılar 402, 18 ve 7 olan 9 basamaklı EN BÜYÜK doğal sayı hangisidir?',
          options: ['402 018 007', '402 180 007', '402 007 018', '402 180 700'],
          answer: 0,
          hint: 'En büyük bölük (402) milyonlara, sonraki (018) binlere, en küçük (007) birlere konur.',
          explain: '402 | 018 | 007 = 402 018 007.'
        }
      ]
    },
    {
      id: 'g5-problemler',
      theme: 'SAYILAR VE NİCELİKLER (1)',
      title: 'Doğal Sayılarla Dört İşlem ve Gerçek Yaşam Problemleri',
      outcomes: [
        'MAT.5.1.2. Doğal sayılar ve işlemler içeren gerçek yaşam problemlerini çözebilme'
      ],
      summary: 'Çok adımlı gerçek yaşam problemlerinde verileri şerit modeliyle görselleştirir, kalanlı bölme bağıntılarını ve tahmin stratejilerini kullanarak sonuca ulaşırız.',
      notes: [
        'Kalanlı bölmede **Bölünen = (Bölen · Bölüm) + Kalan** ve daima **0 ≤ Kalan < Bölen**.',
        'Kalanın alabileceği en büyük doğal sayı değeri **Bölen − 1** dir.',
        'Araç, çadır, kutu veya masa paylaştırma sorularında kalan > 0 ise **bölüme +1 eklenip eklenmeyeceğini** anlamdan kontrol et!',
        'Kat–fazla problemlerinde toplamdan önce fazlalıkları çıkarıp eşit kat sayısına bölerek 1 katı bul.'
      ],
      pitfalls: [
        'Kalanlı bölmede böleni vermeden sadece kalanı verdiyse: **Bölen en az Kalan + 1** olabilir!',
        'Çok adımlı sorularda önce parantez/çarpma-bölme ilişkilerini sırayla yaz; ara sonucu son cevap sanma!'
      ],
      formulas: [
        { label: 'Kalanlı Bölme', expr: 'Bölünen = Bölen · Bölüm + Kalan' },
        { label: 'Kalan Sınırı', expr: 'Kalan ≤ Bölen − 1  ⇒  Bölen ≥ Kalan + 1' },
        { label: 'Kat–Fazla Toplamı', expr: '1 Kat = (Toplam − Fazlalıklar) ÷ Kat Sayısı' }
      ],
      workedExamples: [
        {
          q: 'Bir bölme işleminde bölüm 16, kalan 11 olduğuna göre bölünen sayı EN AZ kaç olabilir?',
          steps: [
            'Bölen, kalandan büyük olmak zorundadır: Bölen > 11 ⇒ En küçük bölen = 12.',
            'Bölünen = (12 · 16) + 11 = 192 + 11 = 203.'
          ],
          answer: '203'
        },
        {
          q: 'Bir kış kampındaki 3 grup toplam 285 çam fidanı dikmiştir. 2. grup 1. grubun 2 katı, 3. grup ise 2. gruptan 15 fazla fidan diktiğine göre 3. grup kaç fidan dikmiştir?',
          steps: [
            '1. grup = 1 kat, 2. grup = 2 kat, 3. grup = 2 kat + 15.',
            'Toplam = 5 kat + 15 = 285 ⇒ 5 kat = 270 ⇒ 1 kat = 54.',
            '3. grup = (2 · 54) + 15 = 108 + 15 = 123 fidan.'
          ],
          answer: '123 fidan'
        },
        {
          q: '318 sporcuyu zirveye taşıyacak teleferik kabinlerinin her biri en fazla 14 kişi almaktadır. Tüm sporcular taşındığında SON kabinde kaç boş koltuk kalır?',
          steps: [
            '318 ÷ 14 = 22 tam kabin (22 · 14 = 308) ve kalan 10 sporcu.',
            'Son 10 sporcu 23. kabine biner. Boş koltuk = 14 − 10 = 4.'
          ],
          answer: '4 boş koltuk'
        }
      ],
      questions: [
        {
          q: 'Bir bölme işleminde bölüm 23 ve kalan 14 olduğuna göre bölünen sayı EN AZ kaç olabilir?',
          options: ['336', '359', '360', '382'],
          answer: 1,
          hint: 'Bölen kalandan büyük olmalı: en az 14 + 1 = 15.',
          explain: 'En küçük bölen 15 dir. Bölünen = (15 · 23) + 14 = 345 + 14 = 359.'
        },
        {
          q: 'Bir kayak merkezine giden 250 sporcu 18 kişilik minibüslere binecektir. Tüm sporcular taşındığında SON minibüste kaç sporcu bulunur?',
          options: ['12', '14', '16', '18'],
          answer: 2,
          hint: '250 ÷ 18 işlemindeki KALAN son minibüsteki yolcu sayısını verir.',
          explain: '18 · 13 = 234. Kalan = 250 − 234 = 16 sporcu 14. minibüse biner.'
        },
        {
          q: 'İki takımdan A Takımının puanı B Takımının 3 katından 25 eksiktir. İki takımın toplam puanı 335 ise A Takımının puanı kaçtır?',
          options: ['90', '225', '245', '270'],
          answer: 2,
          hint: 'B = 1 kat, A = 3 kat − 25. Toplam: 4 kat − 25 = 335.',
          explain: '4 kat = 360 ⇒ 1 kat (B) = 90. A = 3 · 90 − 25 = 245.'
        },
        {
          q: 'Tanesi 175 TL olan kar gözlüklerinden 14 adet, tanesi 95 TL olan berelerden 12 adet alan bir spor kulübü toplam kaç TL öder?',
          options: ['3 490 TL', '3 590 TL', '3 690 TL', '3 750 TL'],
          answer: 1,
          hint: '(175 · 14) + (95 · 12) işlemini hesapla.',
          explain: '175 · 14 = 2450 TL, 95 · 12 = 1140 TL. Toplam = 2450 + 1140 = 3 590 TL.'
        },
        {
          q: 'Bir bölme işleminde bölen 17, bölüm 28 ise bölünen sayı EN FAZLA kaç olabilir?',
          options: ['476', '491', '492', '493'],
          answer: 2,
          hint: 'En büyük kalan = 17 − 1 = 16.',
          explain: '(17 · 28) + 16 = 476 + 16 = 492.'
        },
        {
          q: 'Peşin fiyatı 4 650 TL olan bir snowboard takımı, 1 200 TL peşinat ve 15 eşit taksitle alınıyor. Aylık bir taksit kaç TL’dir?',
          options: ['210 TL', '225 TL', '230 TL', '245 TL'],
          answer: 2,
          hint: '(4650 − 1200) ÷ 15.',
          explain: '4650 − 1200 = 3450 TL. 3450 ÷ 15 = 230 TL.'
        },
        {
          q: 'Saatte 75 km hızla 4 saat giden bir otobüs, kalan 270 km’lik yolu saatte 90 km hızla alıyor. Yolculuk toplam kaç saat sürmüştür?',
          options: ['6 saat', '7 saat', '8 saat', '9 saat'],
          answer: 1,
          hint: 'İkinci bölümün süresi = 270 ÷ 90.',
          explain: '270 ÷ 90 = 3 saat. Toplam süre = 4 + 3 = 7 saat.'
        },
        {
          q: 'Bir depodaki 1 480 şişe su 24’lü kolilere tamamen dolduruluyor. Artan şişelerin yeni bir koliyi tamamen doldurması için EN AZ kaç şişe daha gerekir?',
          options: ['8', '12', '16', '20'],
          answer: 0,
          hint: '1480 ÷ 24 kalanını bul, 24’ten çıkar.',
          explain: '24 · 61 = 1464, kalan 16 şişe. Yeni kolinin dolması için 24 − 16 = 8 şişe daha gerekir.'
        }
      ]
    },
    {
      id: 'g5-cevre-alan',
      theme: 'GEOMETRİK NİCELİKLER',
      title: 'Dikdörtgenin Çevresi ve Alanı',
      outcomes: [
        'MAT.5.4.1. Kenar uzunlukları doğal sayı olan bir dikdörtgenin çevre uzunluğu verildiğinde kenar uzunluklarını yorumlayabilme',
        'MAT.5.4.2. Birim karelerden yola çıkarak dikdörtgenin alanını değerlendirebilme'
      ],
      summary: 'Dikdörtgenin çevresi tüm kenarlarının toplamıdır; alanı ise içini dolduran birim kare sayısıdır. Aynı çevreye sahip dikdörtgenlerin alanları farklı, aynı alana sahip dikdörtgenlerin çevreleri farklı olabilir.',
      notes: [
        'Çevresi verilen dikdörtgende **Kısa Kenar + Uzun Kenar = Çevre ÷ 2**.',
        'Çevresi sabit olan dikdörtgenlerde kenarlar **yaklaştıkça (kareye yaklaştıkça) ALAN BÜYÜR**; uzaklaştıkça alan küçülür.',
        'Alanı sabit olan dikdörtgenlerde kenarlar **yaklaştıkça ÇEVRE KÜÇÜLÜR**; uzaklaştıkça çevre büyür.',
        'Bir dikdörtgenin köşesinden küçük bir dikdörtgen kesilip çıkarıldığında **alan azalır** fakat dış **çevre uzunluğu DEĞİŞMEZ**!'
      ],
      pitfalls: [
        'Çevre uzunluğu birim (**cm, m**), alan ise **kare birim (cm^{2}, m^{2})** ile ifade edilir.',
        'Kare özel bir dikdörtgendir; soru "kenarları farklı" demedikçe kare (a = b) durumunu da hesaba kat!'
      ],
      formulas: [
        { label: 'Dikdörtgen Çevre', expr: 'Ç = 2 · (a + b)  ⇒  a + b = Ç ÷ 2' },
        { label: 'Dikdörtgen Alan', expr: 'Alan = a · b' },
        { label: 'Kare', expr: 'Ç = 4 · a   |   Alan = a · a = a^{2}' }
      ],
      workedExamples: [
        {
          q: 'Kenar uzunlukları 14 cm ve 9 cm olan dikdörtgen bir kartonun köşesinden kenarları 4 cm ve 3 cm olan bir dikdörtgen kesilip çıkarılıyor. Kalan şeklin alanı ve çevresi kaçtır?',
          steps: [
            'İlk alan = 14 · 9 = 126 cm^{2}. Kesilen alan = 4 · 3 = 12 cm^{2}.',
            'Kalan alan = 126 − 12 = 114 cm^{2}.',
            'Köşeden kesildiği için içeri giren kenarlar dışarıdaki kenarları dengeler: Çevre değişmez! Ç = 2 · (14 + 9) = 46 cm.'
          ],
          answer: 'Alan = 114 cm^{2}, Çevre = 46 cm'
        },
        {
          q: 'Çevresi 32 m olan, kenar uzunlukları doğal sayı dikdörtgen bir buz pistinin alanı EN FAZLA ve EN AZ kaç m^{2} olabilir?',
          steps: [
            'a + b = 32 ÷ 2 = 16 m.',
            'En büyük alan için kenarlar eşit seçilir (8 m ve 8 m): 8 · 8 = 64 m^{2}.',
            'En küçük alan için kenarlar en uzak seçilir (1 m ve 15 m): 1 · 15 = 15 m^{2}.'
          ],
          answer: 'En fazla 64 m^{2}, en az 15 m^{2}'
        },
        {
          q: 'Alanı 48 cm^{2} olan ve kenar uzunlukları doğal sayı olan bir dikdörtgenin çevresi EN AZ kaç cm olabilir?',
          steps: [
            'Çarpımı 48 olan çiftler: (1,48), (2,24), (3,16), (4,12), (6,8).',
            'En yakın kenar çifti (6 ve 8): Ç = 2 · (6 + 8) = 28 cm.'
          ],
          answer: '28 cm'
        }
      ],
      questions: [
        {
          q: 'Şekildeki dikdörtgen levhanın köşesinden 4 cm × 3 cm’lik parça kesilip atılıyor. Kalan şeklin ALANI ve ÇEVRESİ sırasıyla kaçtır?',
          visual: { type: 'compositeRect', W: '12 cm', H: '8 cm', cutW: '4 cm', cutH: '3 cm', title: 'Köşeden Parça Kesilmiş Dikdörtgen' },
          options: ['84 cm^{2} ve 40 cm', '84 cm^{2} ve 34 cm', '96 cm^{2} ve 40 cm', '84 cm^{2} ve 46 cm'],
          answer: 0,
          hint: 'Alan azalır (12·8 − 4·3), köşeden kesildiği için çevre DEĞİŞMEZ!',
          explain: 'Alan = 96 − 12 = 84 cm^{2}. Çevre = 2 · (12 + 8) = 40 cm.'
        },
        {
          q: 'Kenar uzunlukları doğal sayı ve çevresi 26 cm olan bir dikdörtgenin alanı EN FAZLA kaç cm^{2} olabilir?',
          options: ['36 cm^{2}', '40 cm^{2}', '42 cm^{2}', '49 cm^{2}'],
          answer: 2,
          hint: 'a + b = 13 için birbirine en yakın iki doğal sayıyı seç (6 ve 7).',
          explain: 'a + b = 26 ÷ 2 = 13. En yakın doğal sayılar 6 ve 7 olduğundan Alan = 6 · 7 = 42 cm^{2}.'
        },
        {
          q: 'Alanı 36 cm^{2} olan ve kenar uzunlukları doğal sayı olan kaç farklı dikdörtgen çizilebilir? (Kare dâhil)',
          options: ['4', '5', '6', '9'],
          answer: 1,
          hint: '36’yı iki doğal sayının çarpımı şeklinde yaz: (1,36), (2,18)...',
          explain: '(1,36), (2,18), (3,12), (4,9) ve (6,6) olmak üzere 5 farklı dikdörtgen çizilebilir.'
        },
        {
          q: 'Çevresi 36 cm olan karenin alanı ile kısa kenarı 5 cm ve çevresi 36 cm olan dikdörtgenin alanı arasındaki fark kaç cm^{2}’dir?',
          visual: { type: 'rect', wLabel: 'Uzun kenar = ?', hLabel: '5 cm', title: 'Çevre = 36 cm' },
          options: ['12 cm^{2}', '16 cm^{2}', '20 cm^{2}', '24 cm^{2}'],
          answer: 1,
          hint: 'Karenin kenarı 9 cm (alan 81); dikdörtgende a + 5 = 18 ⇒ a = 13 cm (alan 65).',
          explain: '81 − 65 = 16 cm^{2}.'
        },
        {
          q: 'Kenar uzunlukları 16 m ve 9 m olan dikdörtgen bir pistin alanına EŞİT alana sahip KARE bir pistin çevresi kaç metredir?',
          options: ['36 m', '48 m', '50 m', '64 m'],
          answer: 1,
          hint: 'Önce alanı bul (16 · 9 = 144 m^{2}); hangi sayının karesi 144 tür?',
          explain: 'Alan = 144 m^{2} ⇒ karenin bir kenarı 12 m. Çevre = 4 · 12 = 48 m.'
        },
        {
          q: 'Alanı 60 m^{2} ve kenar uzunlukları doğal sayı olan bir dikdörtgenin çevresi EN AZ kaç metredir?',
          options: ['32 m', '34 m', '38 m', '46 m'],
          answer: 0,
          hint: 'Çarpımı 60 olan en yakın doğal sayılar 6 ve 10 dur.',
          explain: '6 · 10 = 60. Çevre = 2 · (6 + 10) = 32 m.'
        },
        {
          q: 'Uzun kenarı kısa kenarının 3 katı olan bir dikdörtgenin çevresi 64 cm olduğuna göre ALANI kaç cm^{2}’dir?',
          options: ['144 cm^{2}', '192 cm^{2}', '216 cm^{2}', '256 cm^{2}'],
          answer: 1,
          hint: 'Kısa + Uzun = 32 cm ve toplam 4 kat = 32 cm.',
          explain: 'Kısa kenar = 8 cm, uzun kenar = 24 cm. Alan = 8 · 24 = 192 cm^{2}.'
        },
        {
          q: 'Kenarları 15 cm ve 10 cm olan bir dikdörtgenin içine kenarı 5 cm olan eş karelerden EN FAZLA kaç tane boşluk kalmadan sığar?',
          options: ['4', '5', '6', '8'],
          answer: 2,
          hint: 'Büyük alanı (150 cm^{2}) küçük karenin alanına (25 cm^{2}) böl.',
          explain: '150 ÷ 25 = 6 adet kare sığar (uzun kenara 3, kısa kenara 2 tane).'
        }
      ]
    }
  ]
};
