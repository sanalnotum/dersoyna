/**
 * 6. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v2 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[6] = {
  grade: 6,
  title: '6. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#059669',
  topics: [
    {
      id: 'g6-ondalik-basamak',
      theme: 'SAYILAR VE NİCELİKLER (2)',
      title: 'Ondalık Gösterimler ve Basamak Değerleri',
      outcomes: [
        'MAT.6.1.5. Gerçek yaşam durumlarında ondalık gösterimlerin basamak değerlerini kesirlerden yararlanarak yorumlayabilme'
      ],
      summary: 'Paydası 10, 100 veya 1000 olarak ifade edilen kesirlerin virgüllü gösterimine ondalık gösterim denir. Basamak değerleri kesirlerden yararlanarak çözümlenir ve istenen basamağa yuvarlanır.',
      notes: [
        'Virgülden sonraki basamaklar sırasıyla **onda birler (\\frac{1}{10} = 0,1)**, **yüzde birler (\\frac{1}{100} = 0,01)** ve **binde birler (\\frac{1}{1000} = 0,001)** basamağıdır.',
        'Ondalık gösterimin en sağına yazılan sıfırlar sayının değerini değiştirmez: **3,5 = 3,50 = 3,500**.',
        'Yuvarlamada hedef basamağın hemen sağındaki rakam **5 veya 5’ten büyükse** hedef basamak 1 artırılır; **5’ten küçükse** değişmez.'
      ],
      pitfalls: [
        'Çözümlemede arada olmayan basamaklara **mutlaka 0 yaz!** Örn: 4·10 + 3·0,01 = **40,03** (4,3 veya 40,3 değildir!).',
        'Ondalık sıralamada basamak sayısı fazla olan büyük sanılmamalıdır: **0,4 > 0,399** (çünkü 0,400 > 0,399).'
      ],
      formulas: [
        { label: 'Kesirli Çözümleme', expr: 'ab,cde = a·10 + b·1 + c·\\frac{1}{10} + d·\\frac{1}{100} + e·\\frac{1}{1000}' },
        { label: 'Ondalık Karşılıklar', expr: '\\frac{1}{10} = 0,1  |  \\frac{1}{100} = 0,01  |  \\frac{1}{1000} = 0,001' }
      ],
      workedExamples: [
        {
          q: '30,508 ondalık gösterimini hem kesirli hem ondalık biçimde çözümleyiniz ve yüzde birler basamağına yuvarlayınız.',
          steps: [
            'Kesirli: 3·10 + 5·\\frac{1}{10} + 8·\\frac{1}{1000}.',
            'Ondalık: 3·10 + 5·0,1 + 8·0,001.',
            'Yüzde birler basamağında 0 var, sağında 8 (≥ 5) olduğundan 0 → 1 olur: **30,51**.'
          ],
          answer: '30,51'
        },
        {
          q: 'Onda birler basamağına yuvarlandığında 6,4 olan EN BÜYÜK iki ondalık basamaklı sayı ile EN KÜÇÜK iki ondalık basamaklı sayının farkı kaçtır?',
          steps: [
            '6,4’e yuvarlanan en büyük iki ondalık basamaklı sayı = 6,44.',
            '6,4’e yuvarlanan en küçük iki ondalık basamaklı sayı = 6,35.',
            'Fark = 6,44 − 6,35 = 0,09.'
          ],
          answer: '0,09'
        },
        {
          q: '14,2A7 > 14,259 eşitsizliğini sağlayan A rakamlarının toplamı kaçtır?',
          steps: [
            'A = 5 için 14,257 < 14,259 (sağlamaz!).',
            'A ∈ {6, 7, 8, 9} sağlar.',
            'Toplam = 6 + 7 + 8 + 9 = 30.'
          ],
          answer: '30'
        }
      ],
      questions: [
        {
          q: '(5 · 10) + (3 · \\frac{1}{10}) + (9 · \\frac{1}{1000}) şeklinde çözümlenen sayının yüzde birler basamağı 4 artırılırsa oluşan yeni sayı hangisidir?',
          options: ['50,349', '50,709', '54,309', '50,394'],
          answer: 0,
          hint: 'İlk sayı 50,309 dur. Yüzde birler basamağındaki 0’ı 4 artır.',
          explain: '50,309 + 0,04 = 50,349.'
        },
        {
          q: 'Onda birler basamağına yuvarlandığında 8,6 olan, virgülden sonra 2 basamaklı EN KÜÇÜK ondalık gösterim hangisidir?',
          options: ['8,54', '8,55', '8,59', '8,61'],
          answer: 1,
          hint: 'Yüzde birler basamağı en az 5 olmalıdır ki onda birler 5’ten 6’ya yükselsin.',
          explain: '8,55 sayısında 5’in sağında 5 olduğu için 8,6’ya yuvarlanır; 8,54 ise 8,5’e yuvarlanır.'
        },
        {
          q: 'Tabloda 4 kayakçının iniş süreleri verilmiştir. En hızlı (en kısa sürede) yarışı bitiren sporcu hangisidir?',
          visual: { type: 'unitTable', title: 'Slalom Bitiş Süreleri (Saniye)', rows: [['1. Sporcu','42,38 sn'],['2. Sporcu','42,309 sn'],['3. Sporcu','42,4 sn'],['4. Sporcu','42,315 sn']] },
          options: ['1. Sporcu', '2. Sporcu', '3. Sporcu', '4. Sporcu'],
          answer: 1,
          hint: 'Tüm süreleri 3 ondalık basamağa tamamla: 42,380 / 42,309 / 42,400 / 42,315.',
          explain: 'En küçük süre 42,309 sn olduğundan 2. Sporcu en hızlıdır.'
        },
        {
          q: 'Sayı doğrusunda 2,4 ile 2,5 arası 10 eş parçaya bölünmüştür. İşaretli K noktasının değeri hangisidir?',
          visual: { type: 'numberLine', ticks: ['2,4', '2,45', '2,5'], markerPct: 0.7, markerLabel: 'K', title: 'Ondalık Sayı Doğrusu' },
          options: ['2,46', '2,47', '2,48', '2,7'],
          answer: 1,
          hint: '2,45’ten 2 adım (0,02) sağdadır.',
          explain: '2,40’tan 7 parça ileride olduğundan K = 2,47.'
        },
        {
          q: '4,2■8 < 4,231 eşitsizliğinde ■ yerine gelebilecek kaç farklı rakam vardır?',
          options: ['2', '3', '4', '5'],
          answer: 1,
          hint: '■ = 3 olduğunda 4,238 > 4,231 olacağına dikkat et!',
          explain: '■ yerine yalnızca 0, 1 ve 2 gelebilir (3 farklı rakam).'
        },
        {
          q: '17,846 sayısının yüzde birler basamağına yuvarlanmış hâli ile onda birler basamağına yuvarlanmış hâlinin farkı kaçtır?',
          options: ['0,04', '0,05', '0,06', '0,15'],
          answer: 1,
          hint: 'Yüzde birler: 17,85 | Onda birler: 17,8.',
          explain: '17,85 − 17,80 = 0,05.'
        },
        {
          q: '36,425 ondalık gösteriminde 4 rakamının basamak değeri, 2 rakamının basamak değerinin kaç katıdır?',
          options: ['2', '10', '20', '200'],
          answer: 2,
          hint: '0,4 ÷ 0,02 işlemini yap.',
          explain: '0,4 = 40/100 ve 0,02 = 2/100 olduğundan 40 ÷ 2 = 20 katıdır.'
        },
        {
          q: 'Tam kısmı 19, binde birler basamağı 7, onda birler basamağı 4 ve diğer basamağı 0 olan sayı hangisidir?',
          options: ['19,47', '19,047', '19,407', '19,704'],
          answer: 2,
          hint: 'Onda birler = 4, yüzde birler = 0, binde birler = 7.',
          explain: '19,407.'
        }
      ]
    },
    {
      id: 'g6-kesir-bolme',
      theme: 'SAYILAR VE NİCELİKLER (2)',
      title: 'Kesir ve Bölme İşlemi İlişkisi',
      outcomes: [
        'MAT.6.1.6. Kesir ve bölme işlemi arasındaki ilişkiye yönelik tümevarımsal akıl yürütebilme'
      ],
      summary: 'Her \\frac{a}{b} kesri "a ÷ b" bölme işlemini temsil eder. Kesirler genişletme/sadeleştirme veya doğrudan bölme yoluyla sonlu ya da devirli ondalık gösterime dönüştürülür.',
      notes: [
        'Kesir çizgisi bölme işlemini ifade eder: **\\frac{a}{b} = a ÷ b** (b ≠ 0).',
        'En sade hâlinde paydası yalnızca 2 ve/veya 5 çarpanlarından oluşan kesirler **sonlu ondalık**, paydasında 3, 7, 9, 11 gibi çarpanlar kalanlar **devirli ondalık** olur.',
        'Tekrar eden rakam veya rakam grubunun üstüne çizgi konur: **\\frac{1}{3} = 0,\\ov{3}**, **\\frac{5}{6} = 0,8\\ov{3}**.'
      ],
      pitfalls: [
        'Kesri hemen devirli sanmadan önce **SADELEŞTİR**! Örn: \\frac{9}{12} = \\frac{3}{4} = 0,75 (paydada 3 varmış gibi görünür ama sadeleşir ve sonludur!).',
        '1,2\\ov{7} sayısında sadece 7 devreder (1,2777...); 1,\\ov{27} sayısında ise 27 birlikte devreder (1,2727...).'
      ],
      formulas: [
        { label: 'Kesir = Bölme', expr: '\\frac{a}{b} = a ÷ b' },
        { label: 'Temel Dönüşümler', expr: '\\frac{1}{4}=0,25  |  \\frac{3}{4}=0,75  |  \\frac{1}{8}=0,125' },
        { label: 'Devirli Örnekler', expr: '\\frac{1}{3}=0,\\ov{3}  |  \\frac{2}{3}=0,\\ov{6}  |  \\frac{1}{9}=0,\\ov{1}' }
      ],
      workedExamples: [
        {
          q: '\\frac{15}{12} kesrinin ondalık gösterimini iki farklı yolla bulunuz.',
          steps: [
            '1. Yol: Önce 3 ile sadeleştirelim: \\frac{15}{12} = \\frac{5}{4}. Sonra 25 ile genişletelim: \\frac{125}{100} = 1,25.',
            '2. Yol: 15 ÷ 12 = 1,25.'
          ],
          answer: '1,25'
        },
        {
          q: '7 litre sıcak çorba 6 özdeş termosa eşit olarak paylaştırılıyor. Her termosta kaç litre çorba olur? (Devirli ondalıkla yazınız)',
          steps: [
            'Paylaşım = 7 ÷ 6 = \\frac{7}{6}.',
            '7 ÷ 6 = 1,16666... ⇒ 6 rakamı sonsuza kadar tekrar eder.'
          ],
          answer: '1,1\\ov{6} L'
        },
        {
          q: '0,6\\ov{4}, 0,\\ov{64} ve 0,64 ondalık gösterimlerini küçükten büyüğe sıralayınız.',
          steps: [
            'İlk 4 ondalık basamağı açalım: 0,6400 | 0,6444... | 0,6464...',
            'Sıralama: 0,64 < 0,6\\ov{4} < 0,\\ov{64}.'
          ],
          answer: '0,64 < 0,6\\ov{4} < 0,\\ov{64}'
        }
      ],
      questions: [
        {
          q: 'Aşağıdaki kesirlerden hangisinin ondalık gösterimi SONLU bir ondalık gösterimdir?',
          options: ['\\frac{7}{12}', '\\frac{9}{15}', '\\frac{5}{9}', '\\frac{4}{6}'],
          answer: 1,
          hint: 'Kesirleri en sade hâline getirip paydalarına bak!',
          explain: '\\frac{9}{15} = \\frac{3}{5} = \\frac{6}{10} = 0,6 (sonlu). Diğerleri devirlidir.'
        },
        {
          q: '11 ÷ 6 işleminin sonucu devirli ondalık gösterimle aşağıdakilerden hangisine eşittir?',
          options: ['1,8\\ov{3}', '1,\\ov{83}', '1,8\\ov{6}', '1,\\ov{8}'],
          answer: 0,
          hint: '11 ÷ 6 = 1,83333...',
          explain: 'Yalnızca 3 rakamı tekrar ettiği için 1,8\\ov{3} şeklinde yazılır.'
        },
        {
          q: '5 özdeş kayak sopası toplam 8 eşit ağırlık birimi geldiğine göre 1 kayak sopası kaç birim ağırlığındadır?',
          options: ['0,625', '1,25', '1,6', '1,8'],
          answer: 2,
          hint: '8 ÷ 5 = \\frac{8}{5} = \\frac{16}{10}.',
          explain: '8 ÷ 5 = 1,6 birim.'
        },
        {
          q: '0,4\\ov{5}, 0,\\ov{45} ve 0,455 sayılarının BÜYÜKTEN KÜÇÜĞE doğru sıralanışı hangisidir?',
          options: [
            '0,4\\ov{5} > 0,455 > 0,\\ov{45}',
            '0,455 > 0,4\\ov{5} > 0,\\ov{45}',
            '0,\\ov{45} > 0,4\\ov{5} > 0,455',
            '0,4\\ov{5} > 0,\\ov{45} > 0,455'
          ],
          answer: 0,
          hint: 'Virgülden sonraki 4 basamağı aç: 0,4555..., 0,4545..., 0,4550.',
          explain: '0,4555... > 0,4550 > 0,4545... ⇒ 0,4\\ov{5} > 0,455 > 0,\\ov{45}.'
        },
        {
          q: '\\frac{21}{24} kesrinin ondalık gösterimi aşağıdakilerden hangisidir?',
          options: ['0,75', '0,825', '0,875', '0,8\\ov{7}'],
          answer: 2,
          hint: 'Önce 3 ile sadeleştir (\\frac{7}{8}), sonra 125 ile genişlet!',
          explain: '\\frac{21}{24} = \\frac{7}{8} = \\frac{875}{1000} = 0,875.'
        },
        {
          q: 'Sayı doğrusunda 1 ile 2 arası 8 eş parçaya bölünmüştür. 1’den sağa doğru 5. çizgideki noktanın ondalık gösterimi kaçtır?',
          visual: { type: 'numberLine', ticks: ['1', '1,5', '2'], markerPct: 0.625, markerLabel: '?', title: '1 ile 2 Arası 8 Eş Parça' },
          options: ['1,525', '1,625', '1,65', '1,75'],
          answer: 1,
          hint: '1 + \\frac{5}{8} = 1 + 0,625.',
          explain: '\\frac{5}{8} = \\frac{625}{1000} = 0,625 ⇒ 1,625.'
        },
        {
          q: '\\frac{17}{25} kesrinin ondalık gösterimindeki rakamların toplamı kaçtır?',
          options: ['10', '12', '14', '15'],
          answer: 2,
          hint: '4 ile genişlet: \\frac{68}{100} = 0,68.',
          explain: '0 + 6 + 8 = 14.'
        },
        {
          q: '13 metre uzunluğundaki ip 4 eş parçaya bölündüğünde her bir parçanın uzunluğu kaç metre olur?',
          options: ['3,15 m', '3,2 m', '3,25 m', '3,4 m'],
          answer: 2,
          hint: '\\frac{13}{4} = 3\\frac{1}{4}.',
          explain: '13 ÷ 4 = 3,25 m.'
        }
      ]
    },
    {
      id: 'g6-kesir-yuzde-prob',
      theme: 'SAYILAR VE NİCELİKLER (2)',
      title: 'Kesir, Ondalık ve Yüzde Problemleri',
      outcomes: [
        'MAT.6.1.7. Gerçek yaşam durumlarında karşılaşılan kesir, ondalık ve yüzde gösterimleri ile ilgili dört işlem gerektiren problemleri çözebilme'
      ],
      summary: 'İndirim, zam, paylaştırma, bütçe ve mesafe problemlerini kesir, ondalık ve yüzde gösterimleri arasında akıcı geçişler yaparak çözeriz.',
      notes: [
        'Kesirle bölmede 1. kesir aynen kalır, 2. kesir ters çevrilir: **\\frac{a}{b} ÷ \\frac{c}{d} = \\frac{a}{b} · \\frac{d}{c}**.',
        'Ondalık sayılarda bölme yaparken bölen tam sayı olana kadar her iki sayının virgülü eşit sayıda sağa kaydırılır.',
        'Bir çokluğun **%a**’sı = Çokluk · \\frac{a}{100}.',
        '**%25 indirim** demek fiyatın **%75’ini** ödemek; **%20 zam** demek fiyatın **%120’sini** ödemektir.'
      ],
      pitfalls: [
        'Önce %20 zam yapılıp sonra %20 indirim yapıldığında **eski fiyata DÖNÜLMEZ!** (100 → 120 → 96 TL olur!).',
        'Kalanın kesri sorularında bütünün değil **kalan miktarın** kesri hesaplanır!'
      ],
      formulas: [
        { label: 'Kesir Bölmesi', expr: '\\frac{a}{b} ÷ \\frac{c}{d} = \\frac{a}{b} · \\frac{d}{c}' },
        { label: 'Yüzde Hesabı', expr: 'x sayısının %y’si = x · \\frac{y}{100}' },
        { label: 'İndirimli Fiyat', expr: 'Yeni = Eski · \\frac{100 − indirim}{100}' }
      ],
      workedExamples: [
        {
          q: '1 200 TL’lik bir kayak takımına önce %20 indirim yapılıyor, ardından indirimli fiyat üzerinden %10 kasa indirimi uygulanıyor. Son satış fiyatı kaç TL’dir?',
          steps: [
            'İlk indirim (%20): 1200 · \\frac{20}{100} = 240 TL ⇒ 1200 − 240 = 960 TL.',
            'İkinci indirim (%10): 960 · \\frac{10}{100} = 96 TL ⇒ 960 − 96 = 864 TL.'
          ],
          answer: '864 TL (Dikkat: Toplam %30 indirim olsaydı 840 TL olurdu!)'
        },
        {
          q: '5,4 litre sıcak çikolata \\frac{3}{20} litrelik fincanlara tamamen doldurulursa kaç fincan elde edilir?',
          steps: [
            '\\frac{3}{20} = \\frac{15}{100} = 0,15 L.',
            '5,4 ÷ 0,15 = 540 ÷ 15 = 36 fincan.'
          ],
          answer: '36 fincan'
        },
        {
          q: 'Bir sporcu harçlığının \\frac{2}{5}’ini ulaşıma, kalanının %50’sini yemeğe harcıyor. Geriye 180 TL kaldığına göre başlangıçtaki harçlığı kaç TL’dir?',
          steps: [
            '\\frac{2}{5} = %40 ulaşıma gider ⇒ %60 kalır.',
            'Kalan %60’ın yarısı (%50’si) = %30 yemeğe gider ⇒ %30 kalır.',
            '%30 = 180 TL ise %10 = 60 TL ⇒ %100 = 600 TL.'
          ],
          answer: '600 TL'
        }
      ],
      questions: [
        {
          q: 'Etiket fiyatı 1 000 TL olan bir kışlık monta önce %20 indirim, sonra indirimli fiyata %25 indirim daha yapılıyor. Montun son fiyatı kaç TL’dir?',
          options: ['550 TL', '600 TL', '625 TL', '650 TL'],
          answer: 1,
          hint: 'Önce 1000’in %20’sini çıkar (800 TL), sonra 800’ün %25’ini çıkar!',
          explain: '1000 − 200 = 800 TL. 800’ün %25’i = 200 TL ⇒ 800 − 200 = 600 TL.'
        },
        {
          q: '7,2 litre sahlep her biri \\frac{3}{10} litrelik bardaklara doldurulup tanesi 45 TL’den satılıyor. Toplam kaç TL gelir elde edilir?',
          options: ['960 TL', '1 040 TL', '1 080 TL', '1 125 TL'],
          answer: 2,
          hint: 'Bardak sayısı = 7,2 ÷ 0,3 = 24.',
          explain: '24 bardak · 45 TL = 1 080 TL.'
        },
        {
          q: 'Bir pistin \\frac{3}{8}’ini kayan sporcu 225 m daha kayarsa pistin TAM YARISINA ulaşmış oluyor. Pistin tamamı kaç metredir?',
          options: ['1 200 m', '1 500 m', '1 800 m', '2 000 m'],
          answer: 2,
          hint: '\\frac{1}{2} − \\frac{3}{8} = \\frac{1}{8}’i 225 m dir.',
          explain: '225 · 8 = 1 800 m.'
        },
        {
          q: 'Bir dikdörtgenin kenar uzunlukları 3,6 m ve 2,5 m’dir. Bu dikdörtgenin alanı kaç m^{2}’dir?',
          visual: { type: 'rect', wLabel: '3,6 m', hLabel: '2,5 m', title: 'Kar Alanı' },
          options: ['7,5 m^{2}', '8,4 m^{2}', '9 m^{2}', '9,6 m^{2}'],
          answer: 2,
          hint: '36 · 25 = 900; iki ondalık basamak ayır.',
          explain: '3,6 · 2,5 = 9,00 = 9 m^{2}.'
        },
        {
          q: 'Bir ürün %15 indirimle 680 TL’ye satıldığına göre bu ürünün İNDİRİMSİZ fiyatı kaç TL’dir?',
          options: ['750 TL', '780 TL', '800 TL', '820 TL'],
          answer: 2,
          hint: '%85’i 680 TL olan sayıyı bul: 680 ÷ 85 · 100.',
          explain: '680 ÷ 85 = 8 ⇒ %100 = 8 · 100 = 800 TL.'
        },
        {
          q: '(\\frac{5}{6} − \\frac{1}{3}) ÷ \\frac{5}{12} işleminin sonucu kaçtır?',
          options: ['\\frac{6}{5}', '\\frac{5}{6}', '1', '\\frac{12}{5}'],
          answer: 0,
          hint: 'Parantez içi: \\frac{5}{6} − \\frac{2}{6} = \\frac{3}{6} = \\frac{1}{2}.',
          explain: '\\frac{1}{2} · \\frac{12}{5} = \\frac{6}{5}.'
        },
        {
          q: 'Bir okul gezisinin bütçesinin %35’i konaklamaya, \\frac{2}{5}’i ulaşıma ayrılmıştır. Kalan 2 500 TL yemek için ayrıldığına göre toplam bütçe kaç TL’dir?',
          options: ['8 000 TL', '10 000 TL', '12 000 TL', '12 500 TL'],
          answer: 1,
          hint: '\\frac{2}{5} = %40. Kalan yüzde = %100 − (%35 + %40) = %25.',
          explain: '%25’i 2 500 TL ise tamamı (%100) = 2500 · 4 = 10 000 TL.'
        },
        {
          q: 'Kilogramı 64,5 TL olan kestane şekerinden 0,6 kg ve tanesi 18,3 TL olan 2 sıcak çay alan bir kişi 100 TL verirse kaç TL para üstü alır?',
          options: ['24,7 TL', '25,3 TL', '26,7 TL', '27,3 TL'],
          answer: 0,
          hint: '64,5 · 0,6 = 38,7 TL ve 18,3 · 2 = 36,6 TL.',
          explain: 'Toplam = 38,7 + 36,6 = 75,3 TL. Para üstü = 100 − 75,3 = 24,7 TL.'
        }
      ]
    },
    {
      id: 'g6-uzunluk',
      theme: 'SAYILAR VE NİCELİKLER (2)',
      title: 'Standart Uzunluk Ölçme Birimleri',
      outcomes: [
        'MAT.6.1.8. Karşılaştığı günlük hayat ya da matematiksel durumlarda standart uzunluk ölçme birimlerini değerlendirebilme'
      ],
      summary: 'Standart uzunluk ölçme birimi metredir (m). Birimler arasında aşağı inerken her basamakta 10 ile çarpılır, yukarı çıkarken her basamakta 10’a bölünür.',
      notes: [
        'Sıralama: **km — hm — dam — m — dm — cm — mm**.',
        'Farklı uzunluk birimleriyle toplama, çıkarma veya karşılaştırma yapmadan önce hepsini **aynı birime** dönüştür.',
        'Ondalık sayıyı 10, 100, 1000 ile çarparken virgül sağa; bölerken sola kayar.'
      ],
      pitfalls: [
        'km → m arası **3 basamaktır (×1000)**; m → cm arası **2 basamaktır (×100)**; cm → mm arası **1 basamaktır (×10)**.',
        '1,5 m + 25 cm = 1,75 m eder; sakın 1,5 + 25 = 26,5 yapma!'
      ],
      formulas: [
        { label: 'Birim Merdiveni', expr: 'km → hm → dam → m → dm → cm → mm (×10 / ÷10)' },
        { label: 'Temel Eşitlikler', expr: '1 km = 1000 m  |  1 m = 100 cm = 1000 mm' }
      ],
      workedExamples: [
        {
          q: '3,2 km’lik bir yürüyüş parkurunun önce 1 450 m’sini, sonra 65 000 cm’sini yürüyen bir dağcının bitişe kaç METRE yolu kalmıştır?',
          steps: [
            '3,2 km = 3 200 m.',
            '65 000 cm = 650 m.',
            'Toplam yürünmüş yol = 1 450 + 650 = 2 100 m.',
            'Kalan = 3 200 − 2 100 = 1 100 m.'
          ],
          answer: '1 100 m'
        },
        {
          q: 'Uzunluğu 4,8 m olan bir halat 160 mm’lik eş parçalara kesilirse kaç parça elde edilir?',
          steps: [
            '4,8 m = 4 800 mm.',
            '4 800 ÷ 160 = 30 parça.'
          ],
          answer: '30 parça'
        },
        {
          q: 'Bir adımı 65 cm olan bir sporcu çevresi 2,6 km olan pistin etrafında 1 tam tur atarsa kaç adım atmış olur?',
          steps: [
            '2,6 km = 2 600 m = 260 000 cm.',
            '260 000 ÷ 65 = 4 000 adım.'
          ],
          answer: '4 000 adım'
        }
      ],
      questions: [
        {
          q: 'Tablodaki 3 parkurun toplam uzunluğu kaç KİLOMETREDİR?',
          visual: { type: 'unitTable', title: 'Kış Yürüyüş Parkurları', rows: [['1. Etap','1,45 km'],['2. Etap','850 m'],['3. Etap','20 000 cm']] },
          options: ['2,3 km', '2,5 km', '2,7 km', '3,5 km'],
          answer: 1,
          hint: 'Hepsini metreye çevir: 1450 m + 850 m + 200 m.',
          explain: '1450 + 850 + 200 = 2 500 m = 2,5 km.'
        },
        {
          q: 'Uzunluğu 3,6 m olan bir şeritten 45 cm’lik 6 eş parça kesiliyor. Geriye kaç MİLİMETRE şerit kalır?',
          options: ['90 mm', '900 mm', '1 200 mm', '1 800 mm'],
          answer: 1,
          hint: '3,6 m = 360 cm. Kesilen: 6 · 45 = 270 cm.',
          explain: 'Kalan = 360 − 270 = 90 cm = 900 mm.'
        },
        {
          q: 'Bir adımı 75 cm olan bir yürüyüşçü 1,5 km’lik yolu tamamlamak için kaç adım atmalıdır?',
          options: ['200', '1 500', '2 000', '2 500'],
          answer: 2,
          hint: '1,5 km = 150 000 cm.',
          explain: '150 000 ÷ 75 = 2 000 adım.'
        },
        {
          q: '2,4 dam + 16 m + 50 dm işleminin sonucu kaç METREDİR?',
          options: ['35 m', '45 m', '55 m', '65 m'],
          answer: 1,
          hint: '1 dam = 10 m ve 10 dm = 1 m.',
          explain: '24 m + 16 m + 5 m = 45 m.'
        },
        {
          q: 'Dikdörtgen şeklindeki bir pistin uzun kenarı 0,4 km, kısa kenarı 150 m’dir. Bu pistin çevresi kaç metredir?',
          visual: { type: 'rect', wLabel: '0,4 km', hLabel: '150 m', title: 'Kayak Pisti' },
          options: ['550 m', '800 m', '1 100 m', '1 200 m'],
          answer: 2,
          hint: '0,4 km = 400 m.',
          explain: 'Çevre = 2 · (400 + 150) = 1 100 m.'
        },
        {
          q: 'Kalınlığı 12 mm olan 250 adet defter üst üste dizilirse oluşan yığının yüksekliği kaç METRE olur?',
          options: ['0,3 m', '3 m', '30 m', '3,6 m'],
          answer: 1,
          hint: '12 · 250 = 3 000 mm; metreye çevirmek için 1000’e böl.',
          explain: '3 000 mm ÷ 1000 = 3 m.'
        },
        {
          q: 'Aşağıdaki uzunluklardan hangisi diğer üçünden FARKLIDIR?',
          options: ['0,08 km', '80 m', '8 000 cm', '8 000 mm'],
          answer: 3,
          hint: 'Hepsini metreye çevirip karşılaştır.',
          explain: '0,08 km = 80 m = 8 000 cm; fakat 8 000 mm = 8 m dir.'
        },
        {
          q: '0,35 hm uzunluğundaki bir teleferik halatı 7 eş bölüme ayrılırsa her bölüm kaç DESİMETRE (dm) olur?',
          options: ['5 dm', '50 dm', '500 dm', '35 dm'],
          answer: 1,
          hint: 'hm → dam → m → dm (3 basamak aşağı, ×1000).',
          explain: '0,35 hm = 350 dm. 350 ÷ 7 = 50 dm.'
        }
      ]
    },
    {
      id: 'g6-veri-olasilik',
      theme: 'İSTATİSTİKSEL ARAŞTIRMA & OLASILIK',
      title: 'Veri Analizi ve Gözleme Dayalı Olasılık',
      outcomes: [
        'MAT.6.5.1. Kategorik veya nicel (kesikli) veri ile çalışabilme ve veriye dayalı karar verebilme',
        'MAT.6.6.1. Bir olayın olasılığını gözleme dayalı tahmin edebilme'
      ],
      summary: 'Araştırma sorusuyla elde edilen kategorik veya kesikli nicel veriler sütun grafiği, aritmetik ortalama ve açıklıkla analiz edilir; tekrarlı deney gözlemlerine göre olayların olasılığı tahmin edilir.',
      notes: [
        '**Aritmetik Ortalama** = Verilerin Toplamı ÷ Veri Sayısı. Gruba ortalamadan büyük veri eklenirse ortalama artar.',
        '**Açıklık** = En Büyük Değer − En Küçük Değer (verilerin yayılımını gösterir; küçük açıklık daha tutarlı/istikrarlı performanstır!).',
        '**Gözleme Dayalı Olasılık (Göreli Sıklık)** = \\frac{İstenen Gözlem Sayısı}{Toplam Deney Sayısı}; daima **0 ile 1** arasındadır.'
      ],
      pitfalls: [
        'Veri grubuna yeni bir değer eklendiğinde **veri sayısının da 1 arttığını** unutma!',
        'Açıklık ile aritmetik ortalamayı karıştırma: Açıklık sadece en büyük ve en küçük değerin farkıdır.'
      ],
      formulas: [
        { label: 'Aritmetik Ortalama', expr: 'Ortalama = \\frac{Veriler Toplamı}{Veri Adedi}' },
        { label: 'Açıklık', expr: 'Açıklık = En Büyük − En Küçük' },
        { label: 'Gözleme Dayalı Olasılık', expr: 'P = \\frac{İstenen Gözlem}{Toplam Deney}  (0 ≤ P ≤ 1)' }
      ],
      workedExamples: [
        {
          q: '5 sınavın aritmetik ortalaması 82’dir. 6. sınavdan kaç puan alınırsa yeni ortalama 85 olur?',
          steps: [
            'İlk 5 sınavın toplamı = 5 · 82 = 410.',
            '6 sınavın ortalaması 85 olması için gereken toplam = 6 · 85 = 510.',
            '6. sınav puanı = 510 − 410 = 100.'
          ],
          answer: '100'
        },
        {
          q: 'İki takımın 4 maçtaki puanları: A Takımı (78, 80, 82, 80) ve B Takımı (50, 100, 70, 100). Her iki takımın ortalaması 80 olduğuna göre hangisi daha tutarlıdır?',
          steps: [
            'A Takımı açıklığı = 82 − 78 = 4.',
            'B Takımı açıklığı = 100 − 50 = 50.',
            'Açıklığı küçük olan **A Takımı** çok daha tutarlı/istikrarlıdır.'
          ],
          answer: 'A Takımı (Açıklığı 4 < 50)'
        },
        {
          q: 'Bir hedefe 40 atış yapıldığında 26 kez isabet sağlanmıştır. Gözleme dayalı olasılık tahminiyle 100 atışta yaklaşık kaç isabet beklenir?',
          steps: [
            'Göreli sıklık = \\frac{26}{40} = \\frac{13}{20} = \\frac{65}{100} = %65.',
            '100 atışta yaklaşık 65 isabet beklenir.'
          ],
          answer: '65 isabet (%65)'
        }
      ],
      questions: [
        {
          q: 'Grafikte 4 takımın kış yarışındaki puanları verilmiştir. Bu verilerin aritmetik ortalaması ile açıklığının toplamı kaçtır?',
          visual: { type: 'bars', title: 'Takım Puanları', items: [{k:'A Takımı',v:26},{k:'B Takımı',v:18},{k:'C Takımı',v:32},{k:'D Takımı',v:12}] },
          options: ['40', '42', '44', '46'],
          answer: 1,
          hint: 'Ortalama = (26+18+32+12)÷4 = 22. Açıklık = 32 − 12 = 20.',
          explain: 'Ortalama = 88 ÷ 4 = 22; Açıklık = 32 − 12 = 20. Toplam = 22 + 20 = 42.'
        },
        {
          q: '4 sayının aritmetik ortalaması 24’tür. Bu gruba hangi sayı eklenirse yeni ortalama 27 olur?',
          options: ['33', '36', '39', '42'],
          answer: 2,
          hint: 'İlk toplam = 96; 5 sayının toplamı 5 · 27 = 135 olmalıdır.',
          explain: '135 − 96 = 39.'
        },
        {
          q: 'Bir torbadan 50 kez kart çekilip geri atılıyor. 18 kez mavi, 32 kez kırmızı kart çıkıyor. Gözleme dayalı olarak mavi çıkma olasılığı yüzde kaç tahmin edilir?',
          options: ['%18', '%32', '%36', '%40'],
          answer: 2,
          hint: '\\frac{18}{50} kesrini 2 ile genişlet.',
          explain: '\\frac{18}{50} = \\frac{36}{100} = %36.'
        },
        {
          q: 'A Takımının 5 yarış puanı ortalaması 75 ve açıklığı 6; B Takımının ortalaması 75 ve açıklığı 28’dir. Buna göre hangi yorum DOĞRUDUR?',
          options: [
            'B Takımının tüm puanları daha yüksektir.',
            'A Takımı daha istikrarlı (tutarlı) performans göstermiştir.',
            'A Takımının puanları toplamı daha fazladır.',
            'B Takımının en küçük puanı A’dan büyüktür.'
          ],
          answer: 1,
          hint: 'Ortalamalar eşitken açıklığı küçük olan grup daha tutarlıdır.',
          explain: 'Açıklık (6 < 28) verilerin ortalamaya daha yakın ve istikrarlı olduğunu gösterir.'
        },
        {
          q: '15, 22, 19, 31, ★ veri grubunun AÇIKLIĞI 24 olduğuna göre ★ sayısı aşağıdakilerden hangisi OLABİLİR?',
          options: ['9', '38', '39', '40'],
          answer: 2,
          hint: 'En küçük değer 15 iken en büyük değer 15 + 24 kaç olur?',
          explain: '★ = 15 + 24 = 39 olduğunda en büyük değer 39, en küçük değer 15 ve açıklık 39 − 15 = 24 olur.'
        },
        {
          q: '6 öğrencinin boy ortalaması 154 cm’dir. Gruptan boyu 164 cm olan bir öğrenci ayrılırsa kalan 5 öğrencinin boy ortalaması kaç cm olur?',
          options: ['150 cm', '151 cm', '152 cm', '153 cm'],
          answer: 2,
          hint: 'İlk toplam = 6 · 154 = 924 cm. 164 çıkarıp 5’e böl.',
          explain: '(924 − 164) ÷ 5 = 760 ÷ 5 = 152 cm.'
        },
        {
          q: 'Bir madeni para 80 kez atıldığında 44 kez tura geliyor. Gözleme dayalı olarak YAZI gelme olasılığı en sade kesirle kaçtır?',
          options: ['\\frac{11}{20}', '\\frac{9}{20}', '\\frac{7}{20}', '\\frac{1}{2}'],
          answer: 1,
          hint: 'Yazı sayısı = 80 − 44 = 36.',
          explain: '\\frac{36}{80} = \\frac{9}{20}.'
        },
        {
          q: 'Aşağıdakilerden hangisi KESİKLİ NİCEL (sayılabilen sayısal) bir veridir?',
          options: ['En sevilen kış sporu', 'Öğrencilerin göz rengi', 'Bir haftada çözülen soru sayısı', 'Okulun bulunduğu ilçe'],
          answer: 2,
          hint: 'Sayılarak tam değerler alan veriyi seç.',
          explain: 'Çözülen soru sayısı sayılabilir (kesikli) nicel veridir; diğerleri kategoriktir.'
        }
      ]
    }
  ]
};
