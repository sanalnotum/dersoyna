/**
 * 10. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v3 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[10] = {
  grade: 10,
  level: 'high',
  title: '10. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#059669',
  topics: [
    // =========================================================================
    // KONU 1: DİK ÜÇGENDE TRİGONOMETRİ, ÖZDEŞLİKLER VE SİNÜS-KOSİNÜS TEOREMLERİ
    // =========================================================================
    {
      id: 'g10-trigonometri-alan',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Dik Üçgende Trigonometri, Özdeşlikler ve Sinüs–Kosinüs Teoremleri',
      outcomes: [
        'MAT.10.1.1. Dik üçgende trigonometrik oranlara (sinüs, kosinüs, tanjant, kotanjant) ve trigonometrik özdeşliklere ilişkin çıkarım yapabilme.',
        'MAT.10.1.4. Sinüs ve kosinüs teoremlerini doğrulayabilme veya ispatlayabilme.'
      ],
      summary: 'Dik üçgendeki sinüs, kosinüs, tanjant ve kotanjant oranları ile temel özdeşlikler (sin²α + cos²α = 1, tan α·cot α = 1) kurulur; dar ve geniş açılı üçgenlerde kenar, açı ve alan hesaplamak için Sinüs ve Kosinüs Teoremleri uygulanır.',
      notes: [
        'Dik üçgende: **sin α = \\frac{Karşı}{Hipotenüs}**, **cos α = \\frac{Komşu}{Hipotenüs}**, **tan α = \\frac{Karşı}{Komşu}**, **cot α = \\frac{Komşu}{Karşı}**.',
        'Temel özdeşlikler: **sin^{2}α + cos^{2}α = 1**, **tan α = \\frac{sin α}{cos α}**, **tan α · cot α = 1**.',
        'Tümler açılar (α + β = 90°): **sin α = cos β** ve **tan α = cot β** (ör. sin 30° = cos 60° = \\frac{1}{2}).',
        'Geniş açıda kosinüs negatiftir: **cos 120° = −\\frac{1}{2}**, **cos 135° = −\\frac{\\sqrt{2}}{2}**, **cos 150° = −\\frac{\\sqrt{3}}{2}**.'
      ],
      pitfalls: [
        'Kosinüs teoreminde geniş açı (120°, 135° vb.) varsa **−2bc · cos A** terimindeki eksi ile negatif kosinüs çarpılır ve **ARTI (+)** olur!',
        'Sinüs teoreminde **\\frac{a}{sin A} = 2R** eşitliğinde R, iç teğet değil **çevrel çemberin yarıçapıdır**!'
      ],
      formulas: [
        { label: 'Pisagor Özdeşliği', expr: 'sin^{2}α + cos^{2}α = 1   |   tan α · cot α = 1' },
        { label: 'Kosinüs Teoremi', expr: 'a^{2} = b^{2} + c^{2} − 2bc · cos A' },
        { label: 'Sinüs & Alan', expr: '\\frac{a}{sin A} = \\frac{b}{sin B} = 2R   |   Alan = \\frac{1}{2}bc · sin A' }
      ],
      workedExamples: [
        {
          q: 'Dar açılı bir dik üçgende cos α = \\frac{8}{17} olduğuna göre tan α + sin α değerini bulunuz.',
          steps: [
            'Komşu = 8, Hipotenüs = 17 ⇒ 8-15-17 özel dik üçgeninden Karşı = 15 olur.',
            'tan α = \\frac{15}{8} ve sin α = \\frac{15}{17}.',
            'Toplam: \\frac{15}{8} + \\frac{15}{17} = \\frac{255 + 120}{136} = \\frac{375}{136}.'
          ],
          answer: '\\frac{375}{136}'
        },
        {
          q: 'ABC üçgeninde |AB| = 6 cm, |AC| = 10 cm ve m(Â) = 60° olduğuna göre |BC| = a uzunluğunu bulunuz.',
          steps: [
            'Kosinüs teoremi: a^{2} = 6^{2} + 10^{2} − 2·6·10·cos 60°.',
            'cos 60° = \\frac{1}{2} ⇒ a^{2} = 36 + 100 − 60 = 76 ⇒ a = \\sqrt{76} = 2\\sqrt{19} cm.'
          ],
          answer: '2\\sqrt{19} cm'
        },
        {
          q: '\\frac{1 + tan^{2}x}{1 + cot^{2}x} ifadesinin en sade hâlini bulunuz.',
          steps: [
            '1 + tan^{2}x = \\frac{1}{cos^{2}x} ve 1 + cot^{2}x = \\frac{1}{sin^{2}x}.',
            'Oran = \\frac{1/cos^{2}x}{1/sin^{2}x} = \\frac{sin^{2}x}{cos^{2}x} = tan^{2}x.'
          ],
          answer: 'tan^{2}x'
        }
      ],
      questions: [
        {
          q: 'Şekildeki ABC dik üçgeninde |AB| = 12 cm ve |BC| = 5 cm olduğuna göre **sin α + cos α** değeri kaçtır?',
          visual: { type: 'rightTriangle', title: 'ABC Dik Üçgeni', opp: '5 cm', adj: '12 cm', hyp: '?', angle: 'α', verts: ['A', 'B', 'C'] },
          options: ['\\frac{12}{13}', '\\frac{15}{13}', '\\frac{17}{13}', '\\frac{19}{13}'],
          answer: 2,
          hint: '5-12-13 özel dik üçgeninden hipotenüs 13 cm dir.',
          explain: 'sin α = \\frac{5}{13} ve cos α = \\frac{12}{13} olduğundan toplamları \\frac{17}{13} tür.'
        },
        {
          q: 'Şekildeki ABC üçgeninde |AB| = 8 cm, |AC| = 5 cm ve m(Â) = 60° olduğuna göre |BC| = x kaç cm dir?',
          visual: { type: 'obliqueTriangle', title: 'Kosinüs Teoremi Uygulaması', left: '8 cm', right: '5 cm', base: 'x = ?', topAngle: '60°' },
          options: ['6', '7', '\\sqrt{51}', '8'],
          answer: 1,
          hint: 'x^{2} = 8^{2} + 5^{2} − 2·8·5·cos 60° (cos 60° = \\frac{1}{2}).',
          explain: 'x^{2} = 64 + 25 − 40 = 49 ⇒ x = 7 cm.'
        },
        {
          q: 'Dar açı x için **tan x = \\frac{3}{4}** olduğuna göre **sin x · cos x** çarpımı kaçtır?',
          options: ['\\frac{6}{25}', '\\frac{9}{25}', '\\frac{12}{25}', '\\frac{16}{25}'],
          answer: 2,
          hint: '3-4-5 dik üçgeninde sin x = 3/5 ve cos x = 4/5 tir.',
          explain: 'sin x · cos x = \\frac{3}{5} · \\frac{4}{5} = \\frac{12}{25}.'
        },
        {
          q: 'Şekildeki ABC üçgeninde |BC| = 6\\sqrt{2} cm, m(Â) = 45° ve m(B̂) = 30° olduğuna göre |AC| = b kaç cm dir?',
          visual: { type: 'obliqueTriangle', title: 'Sinüs Teoremi Uygulaması', right: 'b = ?', base: '6√2 cm', topAngle: '45°', leftAngle: '30°' },
          options: ['4', '6', '6\\sqrt{3}', '8'],
          answer: 1,
          hint: '\\frac{6\\sqrt{2}}{sin 45°} = \\frac{b}{sin 30°} orantısını kur.',
          explain: '\\frac{6\\sqrt{2}}{\\sqrt{2}/2} = \\frac{b}{1/2} ⇒ 12 = 2b ⇒ b = 6 cm.'
        },
        {
          q: '**\\frac{1 − cos^{2}x}{sin x} + \\frac{1 − sin^{2}x}{cos x}** ifadesinin en sade hâli aşağıdakilerden hangisidir?',
          options: ['1', 'sin x + cos x', 'tan x + cot x', '2'],
          answer: 1,
          hint: '1 − cos^{2}x = sin^{2}x ve 1 − sin^{2}x = cos^{2}x özdeşliklerini kullan.',
          explain: '\\frac{sin^{2}x}{sin x} + \\frac{cos^{2}x}{cos x} = sin x + cos x.'
        },
        {
          q: 'Bir kayak merkezinde başlangıç noktasından 120° açıyla ayrılan 4 km ve 6 km uzunluğundaki iki pistin bitiş noktaları arasındaki kuş uçuşu mesafe kaç km dir?',
          visual: { type: 'obliqueTriangle', title: 'İki Kayak Pisti Arasındaki Mesafe', left: '4 km', right: '6 km', base: 'd = ?', topAngle: '120°' },
          options: ['2\\sqrt{7}', '2\\sqrt{13}', '2\\sqrt{19}', '8'],
          answer: 2,
          hint: 'cos 120° = −\\frac{1}{2} olduğunu unutma!',
          explain: 'd^{2} = 4^{2} + 6^{2} − 2·4·6·(−\\frac{1}{2}) = 16 + 36 + 24 = 76 ⇒ d = 2\\sqrt{19} km.'
        },
        {
          q: '**(sin x + cos x)^{2} = \\frac{7}{4}** olduğuna göre **sin x · cos x** değeri kaçtır?',
          options: ['\\frac{3}{8}', '\\frac{3}{4}', '\\frac{5}{8}', '\\frac{1}{4}'],
          answer: 0,
          hint: '(sin x + cos x)^{2} = 1 + 2·sin x·cos x.',
          explain: '1 + 2·sin x·cos x = \\frac{7}{4} ⇒ 2·sin x·cos x = \\frac{3}{4} ⇒ sin x·cos x = \\frac{3}{8}.'
        },
        {
          q: 'ABC üçgeninde |AB| = 8 cm, |AC| = 10 cm ve m(Â) = 30° olduğuna göre **Alan(ABC)** kaç cm^{2} dir?',
          options: ['16', '20', '20\\sqrt{3}', '40'],
          answer: 1,
          hint: 'Alan = \\frac{1}{2} · b · c · sin A (sin 30° = \\frac{1}{2}).',
          explain: 'Alan = \\frac{1}{2} · 8 · 10 · \\frac{1}{2} = 20 cm^{2}.'
        }
      ]
    },

    // =========================================================================
    // KONU 2: ÜÇGENİN YARDIMCI ELEMANLARI VE ALAN İLİŞKİLERİ
    // =========================================================================
    {
      id: 'g10-ucgen-yardimci-alan',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Üçgenin Yardımcı Elemanları ve Alan İlişkileri',
      outcomes: [
        'MAT.10.1.2. Üçgenin yardımcı elemanlarının özellikleri ile ilgili çıkarım yapabilme.',
        'MAT.10.1.3. Üçgenin bir kenarı ve o kenara ait yüksekliğinin değişimine bağlı olarak alanının değişimine ilişkin çıkarım yapabilme.'
      ],
      summary: 'İç açıortay teoremi, kenarortay ve ağırlık merkezinin (G) 2:1 bölme oranı, dik üçgende muhteşem üçlü, yükseklik ve taban değişimine bağlı üçgen alan oranları ile benzer üçgenlerde alan ilişkisi işlenir.',
      notes: [
        '**İç Açıortay Teoremi:** [AD] iç açıortay ise **\\frac{|AB|}{|BD|} = \\frac{|AC|}{|DC|}** (kollar / ayaklar eşittir).',
        '**Ağırlık Merkezi (G):** Kenarortayları köşeden kenara **2 : 1** oranında böler (**|AG| = 2·|GD|**) ve 3 kenarortay üçgeni **6 eş alana** ayırır.',
        '**Muhteşem Üçlü:** Dik üçgende hipotenüse ait kenarortay, hipotenüsün **yarısına eşittir** (**v_{a} = \\frac{a}{2}**).',
        'Tepe noktaları ortak (yükseklikleri eşit) üçgenlerin alanları oranı **tabanlarının oranına** eşittir; benzer üçgenlerde alanlar oranı **benzerlik oranının karesidir (k^{2})**.'
      ],
      pitfalls: [
        'Taban %20 artıp yükseklik %25 azaldığında alan %5 azalmaz! Çarpmalı oranla hesapla: **1,20 × 0,75 = 0,90 ⇒ %10 azalır**!',
        'Ağırlık merkezi G den köşeye olan parça **2k**, kenara olan parça **k** dır; oranları ters karıştırma!'
      ],
      formulas: [
        { label: 'İç Açıortay', expr: '\\frac{c}{m} = \\frac{b}{n}' },
        { label: 'Ağırlık Merkezi', expr: '|AG| = 2·|GD|   |   Alan(ABG) = \\frac{Alan(ABC)}{3}' },
        { label: 'Benzerlik & Alan', expr: '\\frac{Alan_{1}}{Alan_{2}} = k^{2}' }
      ],
      workedExamples: [
        {
          q: 'ABC üçgeninde [AD] iç açıortay, |AB| = 8 cm, |AC| = 12 cm ve |BC| = 15 cm ise |BD| kaç cm dir?',
          steps: [
            'İç açıortay oranından \\frac{|BD|}{|DC|} = \\frac{8}{12} = \\frac{2}{3}.',
            '|BD| = 2k, |DC| = 3k ⇒ 5k = 15 ⇒ k = 3 ⇒ |BD| = 2·3 = 6 cm.'
          ],
          answer: '6 cm'
        },
        {
          q: 'Dik kenarları 6 cm ve 8 cm olan dik üçgende hipotenüse ait kenarortay üzerinde bulunan ağırlık merkezi G nin dik köşeye uzaklığı kaç cm dir?',
          steps: [
            '6-8-10 üçgeninden hipotenüs |BC| = 10 cm.',
            'Muhteşem üçlüden kenarortay |AD| = \\frac{10}{2} = 5 cm.',
            '|AG| = \\frac{2}{3} · 5 = \\frac{10}{3} cm.'
          ],
          answer: '\\frac{10}{3} cm'
        },
        {
          q: 'Bir üçgenin tabanı %50 artırılır, bu tabana ait yüksekliği %20 azaltılırsa alanı yüzde kaç değişir?',
          steps: [
            'Başlangıç alanı = 10 · 10 / 2 = 50 kabul edelim.',
            'Yeni taban = 15, yeni yükseklik = 8 ⇒ Yeni alan = 15 · 8 / 2 = 60.',
            'Artış = \\frac{60 − 50}{50} = \\frac{10}{50} = %20 artar.'
          ],
          answer: '%20 artar'
        }
      ],
      questions: [
        {
          q: 'Şekildeki ABC üçgeninde [AD] iç açıortay, |AB| = 6 cm, |AC| = 9 cm ve |BD| = 4 cm olduğuna göre |DC| = x kaç cm dir?',
          visual: {
            type: 'obliqueTriangle',
            title: '[AD] İç Açıortay',
            left: '6 cm', right: '9 cm',
            cevian: { label: 'Açıortay', baseLeft: '4 cm', baseRight: 'x = ?' }
          },
          options: ['5', '6', '7', '8'],
          answer: 1,
          hint: 'İç açıortay teoremi: 6 / 4 = 9 / x.',
          explain: '\\frac{6}{4} = \\frac{9}{x} ⇒ 6x = 36 ⇒ x = 6 cm.'
        },
        {
          q: 'ABC üçgeninde G ağırlık merkezi, [AD] kenarortay ve **|GD| = 5 cm** olduğuna göre **[AD]** kenarortayının toplam uzunluğu kaç cm dir?',
          options: ['10', '12', '15', '18'],
          answer: 2,
          hint: '|AG| = 2·|GD| olduğundan |AD| = 3·|GD| dir.',
          explain: '|AG| = 10 cm ⇒ |AD| = 10 + 5 = 15 cm.'
        },
        {
          q: 'Şekildeki ABC üçgeninde |BD| = 3 cm, |DC| = 5 cm ve **Alan(ABD) = 18 cm^{2}** olduğuna göre **Alan(ABC)** kaç cm^{2} dir?',
          visual: {
            type: 'obliqueTriangle',
            title: 'Ortak Tepeli Üçgenlerde Alan',
            cevian: { label: '18 cm² | ?', baseLeft: '3 cm', baseRight: '5 cm' }
          },
          options: ['30', '42', '48', '54'],
          answer: 2,
          hint: 'Yükseklikler eşit olduğundan alanlar tabanlarla orantılıdır: 3k → 18.',
          explain: '3 cm tabana 18 cm^{2} düşüyorsa 1 cm ye 6 cm^{2} düşer. Toplam taban 8 cm ⇒ Alan(ABC) = 8·6 = 48 cm^{2}.'
        },
        {
          q: 'Bir üçgenin bir kenarı **%20 artırılıp** bu kenara ait yüksekliği **%25 azaltılırsa** üçgenin alanı nasıl değişir?',
          options: ['%5 azalır', '%10 azalır', '%10 artar', 'Değişmez'],
          answer: 1,
          hint: 'Çarpanları çarp: 1,20 × 0,75 = ?',
          explain: '1,20 · 0,75 = 0,90 olduğundan yeni alan eskisinin %90 ıdır, yani %10 azalır.'
        },
        {
          q: 'ABC dik üçgeninde m(Â) = 90°, hipotenüs |BC| = 24 cm ve G ağırlık merkezidir. Buna göre **|AG|** uzunluğu kaç cm dir?',
          options: ['6', '8', '10', '12'],
          answer: 1,
          hint: 'Önce muhteşem üçlü ile kenarortayı bul (24/2 = 12), sonra 2/3 ünü al!',
          explain: 'Kenarortay |AD| = \\frac{24}{2} = 12 cm. Ağırlık merkezi 2:1 böldüğünden |AG| = \\frac{2}{3}·12 = 8 cm.'
        },
        {
          q: 'G ağırlık merkezi olan ABC üçgeninde **Alan(ABG) = 14 cm^{2}** olduğuna göre **Alan(ABC)** kaç cm^{2} dir?',
          visual: {
            type: 'obliqueTriangle',
            title: 'Ağırlık Merkezi Alan Paylaşımı',
            cevian: { label: 'G', dashed: true, baseLeft: 'k', baseRight: 'k' }
          },
          options: ['28', '36', '42', '56'],
          answer: 2,
          hint: 'G noktası köşelerle birleştirildiğinde üçgeni 3 eş alana ayırır.',
          explain: 'Alan(ABG) = Alan(BCG) = Alan(ACG) = 14 ⇒ Alan(ABC) = 3·14 = 42 cm^{2}.'
        },
        {
          q: 'ABC üçgeninde [DE] ∥ [AB], **\\frac{|CD|}{|CB|} = \\frac{2}{5}** ve **Alan(CDE) = 12 cm^{2}** olduğuna göre **ABDE dörtgeninin alanı** kaç cm^{2} dir?',
          options: ['48', '54', '63', '75'],
          answer: 2,
          hint: 'Alanlar oranı benzerlik oranının karesidir: (2/5)^{2} = 4/25.',
          explain: '4S = 12 ⇒ S = 3. Dörtgen alanı 25S − 4S = 21S = 21·3 = 63 cm^{2}.'
        },
        {
          q: 'Kenar uzunlukları 5 cm, 7 cm ve 8 cm olan ABC üçgeninin iç açıortaylarının kesim noktası I dır. **Alan(ABI) = 15 cm^{2}** (|AB| = 5 cm) ise **Alan(ABC)** kaç cm^{2} dir?',
          options: ['45', '50', '60', '72'],
          answer: 2,
          hint: 'I noktasının tüm kenarlara uzaklığı (iç teğet yarıçapı r) eşittir; alanlar kenarlarla orantılıdır!',
          explain: '5 cm kenara 15 cm^{2} (3 katı) düşüyor. Toplam çevre 5 + 7 + 8 = 20 cm ⇒ Alan(ABC) = 20·3 = 60 cm^{2}.'
        }
      ]
    },

    // =========================================================================
    // KONU 3: İKİ KATEGORİK DEĞİŞKENLİ VERİ VE İSTATİSTİKSEL İLİŞKİLİLİK
    // =========================================================================
    {
      id: 'g10-iki-kategorik-veri',
      theme: 'İSTATİSTİKSEL ARAŞTIRMA SÜRECİ',
      title: 'İki Kategorik Değişkenli Veri ve İstatistiksel İlişkililik',
      outcomes: [
        'MAT.10.2.1. İki kategorik değişkenli veri ile çalışabilme ve iki kategorik değişken arasındaki ilişkililiğe dayalı karar verebilme.',
        'MAT.10.2.2. Başkaları tarafından oluşturulan iki kategorik değişkenli verilerin ilişkililiğine dayalı istatistiksel sonuç veya yorumları tartışabilme.'
      ],
      summary: 'İki kategorik (nitel) değişkenin birlikte incelenmesinde çift yönlü sıklık tabloları, ortak göreli sıklık ve satır/sütun koşullu yüzdeleri hesaplanır; değişkenlerin ilişkili mi yoksa bağımsız mı olduğuna karar verilir.',
      notes: [
        '**Kategorik değişken:** Sayısal ölçüm değil, etiket/sınıf belirten değişkendir (ör. sınıf düzeyi, tercih edilen kış sporu, evet/hayır).',
        '**Ortak Göreli Sıklık:** Belirli bir hücredeki sayının **genel toplama** bölünmesidir.',
        '**Koşullu Göreli Sıklık (Yüzde):** Bir hücredeki sayının kendi **satır veya sütun toplamına** bölünmesidir.',
        'Gruplar arası **koşullu yüzdeler belirgin biçimde farklıysa** iki değişken **İLİŞKİLİDİR**; koşullu yüzdeler eşit (veya çok yakınsa) **ilişki YOKTUR (bağımsızdır)**.'
      ],
      pitfalls: [
        'Grup mevcutları farklıyken **ham sayılara bakarak karar verme**! Örneğin 200 kişilik gruptaki 40 kişi (%20), 50 kişilik gruptaki 25 kişiden (%50) daha DÜŞÜK orandadır!',
        'İki kategorik değişken arasında ilişki bulunması tek başına **neden-sonuç (nedensellik)** kanıtlamaz!'
      ],
      formulas: [
        { label: 'Ortak Göreli Sıklık', expr: '\\frac{Hücre Sıklığı}{Genel Toplam} × 100' },
        { label: 'Satır Koşullu Yüzde', expr: '\\frac{Hücre Sıklığı}{Satır Toplamı} × 100' },
        { label: 'Bağımsızlık Koşulu', expr: 'P(A|B_{1}) = P(A|B_{2})  ⇒  İlişki Yok' }
      ],
      workedExamples: [
        {
          q: 'A şubesinde 40 öğrenciden 28 i, B şubesinde 50 öğrenciden 25 i kayak sporunu seçmiştir. Şube ile spor tercihi arasında ilişki var mıdır?',
          steps: [
            'A şubesi koşullu yüzdesi: \\frac{28}{40} = %70.',
            'B şubesi koşullu yüzdesi: \\frac{25}{50} = %50.',
            '%70 ≠ %50 (belirgin fark) olduğundan şube ile spor tercihi **ilişkilidir**.'
          ],
          answer: 'Evet, koşullu yüzdeler farklı (%70 ve %50) olduğundan ilişkilidir.'
        },
        {
          q: '160 öğrencilik bir çift yönlü tabloda "Lise ve Kış Kampına Katılan" hücrede 48 kişi vardır. Bu hücrenin ortak göreli sıklığı yüzde kaçtır?',
          steps: [
            'Ortak göreli sıklık genel toplama bölünerek bulunur.',
            '\\frac{48}{160} = \\frac{3}{10} = %30.'
          ],
          answer: '%30'
        },
        {
          q: 'Bir ankette "Müzik dinleyerek çalışanların başarı oranı yüksek çıktı, demek ki müzik başarıyı artırır" denmiştir. Bu yorumu tartışınız.',
          steps: [
            'İki değişken arasında pozitif bir ilişkililik gözlenebilir.',
            'Ancak deneysel kontrol olmadan bu ilişki **nedensellik** kanıtlamaz; çalışma süresi gibi gizli değişkenler etkili olabilir.'
          ],
          answer: 'İlişkililik tek başına nedensellik anlamına gelmez.'
        }
      ],
      questions: [
        {
          q: 'Tabloda 9 ve 10. sınıf öğrencilerinin kış sporu tercihleri verilmiştir. **9. sınıflar arasında** kayak seçenlerin koşullu yüzdesi kaçtır?',
          visual: {
            type: 'twoWayTable',
            title: 'Sınıf Düzeyi ve Kış Sporu Tercihi',
            headers: ['Sınıf', 'Kayak', 'Kızak', 'Toplam'],
            rows: [
              ['9. Sınıf', '36', '24', '60'],
              ['10. Sınıf', '16', '24', '40'],
              ['Toplam', '52', '48', '100']
            ]
          },
          options: ['%36', '%52', '%60', '%69'],
          answer: 2,
          hint: 'Satır koşullu yüzde = 36 / 60 (9. sınıf toplamına böl!).',
          explain: '\\frac{36}{60} = \\frac{3}{5} = %60 tır.'
        },
        {
          q: 'İki farklı kamp grubunun yazılı hazırlık sonuçları tabloda verilmiştir. Kamp grubu ile başarı durumu arasındaki ilişki için ne söylenebilir?',
          visual: {
            type: 'twoWayTable',
            title: 'Kamp Grubu ve Başarı Durumu',
            headers: ['Grup', 'Başarılı', 'Gelişmeli', 'Toplam'],
            rows: [
              ['A Grubu', '30', '10', '40'],
              ['B Grubu', '45', '15', '60'],
              ['Toplam', '75', '25', '100']
            ]
          },
          options: [
            'B grubu 45 kişiyle daha başarılıdır, güçlü ilişki vardır.',
            'Her iki grupta da başarı oranı %75 olduğundan ilişki yoktur (bağımsızdır).',
            'A grubu daha az öğrenciye sahip olduğu için başarısızdır.',
            'Veriler nicel olduğundan tablo kurulamaz.'
          ],
          answer: 1,
          hint: 'Koşullu yüzdeleri karşılaştır: 30/40 ve 45/60!',
          explain: 'A grubunda \\frac{30}{40} = %75, B grubunda \\frac{45}{60} = %75 tir. Koşullu yüzdeler eşit olduğundan iki değişken arasında ilişki yoktur.'
        },
        {
          q: 'Tablodaki 120 öğrencinin yüzde kaçı **"Akşam ve Salep"** kategorisindedir (ortak göreli sıklık)?',
          visual: {
            type: 'twoWayTable',
            title: 'Saat ve Sıcak İçecek Tercihi',
            headers: ['Zaman', 'Çay', 'Salep', 'Toplam'],
            rows: [
              ['Sabah', '45', '15', '60'],
              ['Akşam', '15', '45', '60'],
              ['Toplam', '60', '60', '120']
            ]
          },
          options: ['%25', '%37,5', '%45', '%75'],
          answer: 1,
          hint: 'Ortak göreli sıklık = 45 / 120.',
          explain: '\\frac{45}{120} = \\frac{3}{8} = 0,375 = %37,5.'
        },
        {
          q: 'İki kategorik değişkenin ilişkililiğini incelerken ham sayılar yerine **koşullu yüzdelerin** kullanılmasının temel nedeni nedir?',
          options: [
            'Sayıları daha küçük göstermek',
            'Satır/sütun grup büyüklükleri farklı olabileceğinden adil karşılaştırma yapmak',
            'Aritmetik ortalamayı bulmak',
            'Sayıları her zaman %50 ye eşitlemek'
          ],
          answer: 1,
          hint: 'Farklı mevcutlu iki grubu doğrudan kişi sayısıyla kıyaslamak yanıltıcıdır.',
          explain: 'Grup toplamları farklı olduğunda koşullu yüzdeler (oranlar) gerçek eğilimi adil biçimde gösterir.'
        },
        {
          q: 'Tabloya göre spor kulübüne **üye olanların** düzenli çalışma yüzdesi, **üye olmayanların** düzenli çalışma yüzdesinden kaç yüzde puanı fazladır?',
          visual: {
            type: 'twoWayTable',
            title: 'Spor Kulübü ve Düzenli Çalışma',
            headers: ['Üyelik', 'Düzenli', 'Düzensiz', 'Toplam'],
            rows: [
              ['Üye', '48', '12', '60'],
              ['Üye Değil', '20', '20', '40'],
              ['Toplam', '68', '32', '100']
            ]
          },
          options: ['20 puan', '28 puan', '30 puan', '36 puan'],
          answer: 2,
          hint: 'Üye: 48/60 = %80; Üye değil: 20/40 = %50.',
          explain: 'Üye olanlarda %80, olmayanlarda %50 dir. Fark = 80 − 50 = 30 yüzde puanıdır.'
        },
        {
          q: 'Bir raporda "Kışın sıcak çikolata içen kayakçılar daha hızlı kayıyor; demek ki sıcak çikolata hızı artırıyor" denmiştir. Bu istatistiksel yorumun temel kusuru nedir?',
          options: [
            'Veri sayısının çift olması',
            'İlişkililikten doğrudan nedensellik sonucu çıkarılması',
            'Yüzdelerin 100 e tamamlanması',
            'Grafiğin renkli çizilmesi'
          ],
          answer: 1,
          hint: 'Gözlemsel ilişkide gizli/karıştırıcı değişkenler olabilir.',
          explain: 'İki değişken arasındaki istatistiksel ilişkililik tek başına birinin diğerine neden olduğunu (nedensellik) kanıtlamaz.'
        },
        {
          q: '200 kişilik bir çift yönlü tabloda X grubunda 80, Y grubunda 120 kişi vardır. İki değişken **tamamen bağımsız** ve X grubunda "Evet" diyen 24 kişi ise Y grubunda "Evet" diyen kaç kişidir?',
          options: ['24', '30', '36', '48'],
          answer: 2,
          hint: 'Koşullu oranlar eşit olmalıdır: 24/80 = ?/120.',
          explain: '\\frac{24}{80} = 0,30 ⇒ 120 · 0,30 = 36 kişi olmalıdır.'
        },
        {
          q: 'Aşağıdaki araştırma sorularından hangisi **iki kategorik değişkenli** veri çalışması için uygundur?',
          options: [
            'Boy uzunluğu ile kilo arasındaki ilişki',
            'Seçilen kış sporu türü ile sınıf düzeyi arasındaki ilişki',
            'Bir sporcunun 10 yarışlık ortalama süresi',
            'Hava sıcaklığı ile kar kalınlığı arasındaki ilişki'
          ],
          answer: 1,
          hint: 'Her iki değişken de sayısal ölçüm değil, kategori (etiket) olmalıdır.',
          explain: 'Kış sporu türü ve sınıf düzeyi her ikisi de kategorik değişkendir; diğerleri niceldir.'
        }
      ]
    },

    // =========================================================================
    // KONU 4: ASAL ÇARPANLAR, EBOB-EKOK VE BÖLÜNEBİLME-KALAN MUHAKEMESİ
    // =========================================================================
    {
      id: 'g10-asal-ebob-ekok-bolme',
      theme: 'SAYILAR',
      title: 'Asal Çarpanlar, EBOB–EKOK ve Bölünebilme-Kalan Muhakemesi',
      outcomes: [
        'MAT.10.3.1. Bir doğal sayı ile asal çarpanları ve bölenleri arasındaki ilişkilere dair çıkarım yapabilme.',
        'MAT.10.3.2. Birden çok doğal sayının ortak bölenleriyle EBOB ve ortak katlarıyla EKOK ilişkilerine dair muhakeme yapabilme.',
        'MAT.10.3.3. Bir doğal sayının belirli doğal sayılara bölümünden kalanlarına dair muhakeme yapabilme.'
      ],
      summary: 'Asal çarpanlara ayırma ile pozitif ve tam bölen sayıları, EBOB–EKOK bağıntıları ve problem modelleri ile 3, 4, 8, 9, 11 ve aralarında asal bileşik bölenlerle bölünebilme-kalan muhakemesi çalışılır.',
      notes: [
        '**A = p^{a} · q^{b} · r^{c}** (p, q, r farklı asal) ise **Pozitif Bölen Sayısı (PBS) = (a+1)(b+1)(c+1)**; **Tam Bölen Sayısı = 2 · PBS**.',
        '**EBOB(a, b) · EKOK(a, b) = a · b** eşitliği tüm pozitif tam sayı çiftleri için geçerlidir.',
        'Aralarında asal sayıların **EBOB u 1**, **EKOK u çarpımlarıdır**. Ardışık iki doğal sayı daima aralarında asaldır.',
        'Bölünebilmede **36 = 4 × 9**, **45 = 5 × 9**, **30 = 3 × 10** gibi **aralarında asal** çarpanlara ayrılır; kalan işlemlerinde sayıların yerine **kalanları** yazılır.'
      ],
      pitfalls: [
        '12 ile bölünebilme için 2 ve 6 ya DEĞİL, aralarında asal olan **3 ve 4 e** bakılır!',
        '11 ile bölünebilmede işaretler soldan değil **EN SAĞDAN (birler basamağından) + − + − ...** şeklinde verilir!'
      ],
      formulas: [
        { label: 'Pozitif Bölen Sayısı', expr: 'A = p^{a}·q^{b}  ⇒  PBS = (a + 1)(b + 1)' },
        { label: 'EBOB–EKOK Çarpımı', expr: 'EBOB(a, b) · EKOK(a, b) = a · b' },
        { label: 'Kalan Kuralı', expr: '(A + B) ≡ (r_{A} + r_{B})  |  (A · B) ≡ (r_{A} · r_{B})' }
      ],
      workedExamples: [
        {
          q: '180 doğal sayısının pozitif tam bölen sayısını ve asal olmayan pozitif bölen sayısını bulunuz.',
          steps: [
            '180 = 2^{2} · 3^{2} · 5^{1}.',
            'Pozitif bölen sayısı = (2+1)(2+1)(1+1) = 3·3·2 = 18.',
            'Asal bölenleri {2, 3, 5} (3 tane) ⇒ Asal olmayan pozitif bölen = 18 − 3 = 15.'
          ],
          answer: '18 pozitif bölen (15 i asal değil)'
        },
        {
          q: 'EBOB(a, b) = 8 ve a + b = 72 koşulunu sağlayan (a, b) pozitif tam sayı çiftlerinden a · b çarpımı en büyük olanı bulunuz.',
          steps: [
            'a = 8x ve b = 8y (x, y aralarında asal). 8(x + y) = 72 ⇒ x + y = 9.',
            'Çarpımın büyük olması için x ve y yakın seçilir: (4, 5) aralarında asaldır.',
            'a = 32, b = 40 ⇒ a · b = 1280.'
          ],
          answer: '1280'
        },
        {
          q: '4738 · 5219 çarpımının 9 ile bölümünden kalan kaçtır?',
          steps: [
            '4738 ⇒ rakamlar toplamı 4+7+3+8 = 22 ⇒ 9 ile kalan 4.',
            '5219 ⇒ rakamlar toplamı 5+2+1+9 = 17 ⇒ 9 ile kalan 8.',
            'Kalanların çarpımı: 4 · 8 = 32 ⇒ 32 nin 9 ile kalanı **5** tir.'
          ],
          answer: '5'
        }
      ],
      questions: [
        {
          q: '**360** doğal sayısının kaç tane POZİTİF TAM BÖLENİ vardır?',
          options: ['18', '20', '24', '30'],
          answer: 2,
          hint: '360 = 2^{3} · 3^{2} · 5^{1} şeklinde asal çarpanlara ayır.',
          explain: 'PBS = (3+1)(2+1)(1+1) = 4 · 3 · 2 = 24.'
        },
        {
          q: '**EBOB(a, b) = 6** ve **EKOK(a, b) = 180** olmak üzere **a = 30** ise **b** kaçtır?',
          options: ['24', '36', '42', '48'],
          answer: 1,
          hint: 'a · b = EBOB(a, b) · EKOK(a, b) eşitliğini kullan.',
          explain: '30 · b = 6 · 180 = 1080 ⇒ b = 36.'
        },
        {
          q: 'Beş basamaklı **4a72b** doğal sayısı **36 ile tam bölünebildiğine** göre **a** rakamının alabileceği değerler toplamı kaçtır?',
          options: ['9', '11', '12', '15'],
          answer: 2,
          hint: '36 = 4 × 9. Önce 4 ile bölünmeden b ∈ {0, 4, 8} bul, sonra her biri için 9 ile bölünmeyi kontrol et.',
          explain: 'b=0 için 13+a=18 ⇒ a=5; b=4 için 17+a=18 ⇒ a=1; b=8 için 21+a=27 ⇒ a=6. Toplam = 5 + 1 + 6 = 12.'
        },
        {
          q: 'A sayısının 9 ile bölümünden kalan 5, B sayısının 9 ile bölümünden kalan 7 dir. Buna göre **A^{2} + 2B** sayısının 9 ile bölümünden kalan kaçtır?',
          options: ['1', '3', '5', '6'],
          answer: 1,
          hint: 'Sayıların yerine kalanlarını yaz: 5^{2} + 2·7 = 39.',
          explain: '5^{2} + 2·7 = 25 + 14 = 39 = 4·9 + 3 olduğundan kalan 3 tür.'
        },
        {
          q: 'Boyutları 84 m ve 120 m olan dikdörtgen kayak alanı hiç yer artmadan **eş kare parsellere** bölünecektir. EN AZ kaç kare parsel elde edilir?',
          visual: { type: 'rect', wLabel: '120 m', hLabel: '84 m', title: 'Eş Kare Parseller', sub: 'EBOB(84, 120) = ?' },
          options: ['56', '64', '70', '84'],
          answer: 2,
          hint: 'Bir karenin kenarı EBOB(84, 120) = 12 m dir.',
          explain: 'Parsel sayısı = \\frac{84}{12} · \\frac{120}{12} = 7 · 10 = 70.'
        },
        {
          q: '**45 · 10^{n}** doğal sayısının **60 tane pozitif tam böleni** olduğuna göre **n** kaçtır?',
          options: ['2', '3', '4', '5'],
          answer: 1,
          hint: '45 · 10^{n} = 2^{n} · 3^{2} · 5^{n+1} ⇒ 3(n+1)(n+2) = 60.',
          explain: '(n+1)(n+2) = 20 ⇒ 4 · 5 = 20 olduğundan n = 3 tür.'
        },
        {
          q: 'Beş basamaklı **72x54** doğal sayısı **11 ile tam bölündüğüne** göre **x** rakamı kaçtır?',
          options: ['4', '5', '7', '8'],
          answer: 2,
          hint: 'Sağdan (+ − + − +) koy: (4 + x + 7) − (5 + 2) = x + 4.',
          explain: 'x + 4 = 11 ⇒ x = 7 dir (72754 = 11 × 6614).'
        },
        {
          q: 'Üç teleferik hattı sırasıyla 12 dk, 15 dk ve 20 dk arayla hareket etmektedir. Saat **08.30** da birlikte kalktıktan sonra EN ERKEN saat kaçta tekrar birlikte kalkarlar?',
          options: ['09.00', '09.15', '09.30', '10.00'],
          answer: 2,
          hint: 'EKOK(12, 15, 20) kaç dakikadır?',
          explain: 'EKOK(12, 15, 20) = 60 dakika = 1 saat ⇒ 08.30 + 1 saat = 09.30.'
        }
      ]
    },

    // =========================================================================
    // KONU 5: FONKSİYONUN NİTEL ÖZELLİKLERİ VE KARESEL FONKSİYONLAR (x²)
    // =========================================================================
    {
      id: 'g10-fonksiyon-parabol',
      theme: 'NİCELİKLER VE DEĞİŞİMLER',
      title: 'Fonksiyonun Nitel Özellikleri ve Karesel Fonksiyonlar (x²)',
      outcomes: [
        'MAT.10.4.1. Gerçek sayılarda fonksiyon olma şartları ile gerçek sayılarda tanımlı fonksiyonların nitel özelliklerini matematiksel temsillerle değerlendirebilme.',
        'MAT.10.4.2. Gerçek sayılarda f(x) = x² karesel referans fonksiyonu ile g(x) = a·f(x ± r) ± k (a ≠ 0) karesel fonksiyonlarının nitel özelliklerine ilişkin matematiksel muhakeme yapabilme.'
      ],
      summary: 'Gerçek sayılarda fonksiyon olma şartı (dikey doğru testi), grafik üzerinden nitel özellik okuma ve f(x) = x² referans parabolünden g(x) = a(x − r)² + k karesel fonksiyonlarının tepe noktası, simetri ekseni, ekstremum ve artanlık-azalanlık analizi yapılır.',
      notes: [
        '**Dikey Doğru Testi:** Tanım kümesindeki her x için çizilen dikey doğru grafiği **tam 1 noktada** kesiyorsa grafik bir fonksiyondur.',
        '**g(x) = a(x − r)^{2} + k** karesel fonksiyonunun **tepe noktası T(r, k)** ve **simetri ekseni x = r** doğrusudur.',
        '**a > 0** ise kollar **yukarı** bakar (en küçük değer **k**, görüntü **[k, ∞)**); **a < 0** ise kollar **aşağı** bakar (en büyük değer **k**, görüntü **(−∞, k]**).',
        '**a > 0** iken fonksiyon **(−∞, r]** de **azalan**, **[r, ∞)** de **artandır**; **a < 0** iken tam tersi olur.'
      ],
      pitfalls: [
        '**g(x) = (x + 3)^{2} − 4** parabolünde tepe noktasının apsisi +3 DEĞİL, **r = −3** tür (x − (−3))!',
        'Kapalı bir **[p, q]** aralığında en küçük/en büyük değer aranırken **önce tepe noktası r ∈ [p, q] mi** diye kontrol edilir!'
      ],
      formulas: [
        { label: 'Tepe Noktalı Form', expr: 'g(x) = a · (x − r)^{2} + k   ⇒   T(r, k)' },
        { label: 'Genel Formdan Tepe', expr: 'r = −\\frac{b}{2a}   |   k = g(r)' },
        { label: 'Dönüşüm', expr: 'f(x) = x^{2}  →  g(x) = a·f(x − r) + k' }
      ],
      workedExamples: [
        {
          q: 'g(x) = 2(x − 3)^{2} − 8 karesel fonksiyonunun tepe noktasını, sıfırlarını ve görüntü kümesini bulunuz.',
          steps: [
            'Tepe noktası T(3, −8), simetri ekseni x = 3.',
            'Sıfırları: 2(x − 3)^{2} = 8 ⇒ (x − 3)^{2} = 4 ⇒ x = 5 veya x = 1.',
            'a = 2 > 0 (kollar yukarı) olduğundan görüntü kümesi [-8, ∞) olur.'
          ],
          answer: 'T(3, −8), sıfırları {1, 5}, görüntü kümesi [-8, ∞)'
        },
        {
          q: 'Tepe noktası T(−1, 5) olan ve A(1, −3) noktasından geçen parabolün kuralını yazınız.',
          steps: [
            'g(x) = a(x + 1)^{2} + 5 yazalım.',
            'g(1) = −3 ⇒ a(2)^{2} + 5 = −3 ⇒ 4a = −8 ⇒ a = −2.',
            'Kural: g(x) = −2(x + 1)^{2} + 5.'
          ],
          answer: 'g(x) = −2(x + 1)^{2} + 5'
        },
        {
          q: 'Bir kayak rampasından atlayış yörüngesi h(x) = −\\frac{1}{2}(x − 4)^{2} + 10 m dir. En yüksek irtifa kaç metredir?',
          steps: [
            'a = −\\frac{1}{2} < 0 olduğundan tepe noktası T(4, 10) maksimumdur.',
            'x = 4 m yatay mesafede en fazla 10 m yüksekliğe ulaşılır.'
          ],
          answer: '10 m'
        }
      ],
      questions: [
        {
          q: 'Grafiği verilen, tepe noktası **T(2, −3)** olan ve **(0, 1)** noktasından geçen g(x) karesel fonksiyonunun kuralı hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'y = g(x) Parabolü',
            xMin: -1, xMax: 5, yMin: -4, yMax: 4,
            curves: [{ fn: 'quad', a: 1, r: 2, k: -3, color: '#0284c7' }],
            points: [
              { x: 2, y: -3, label: 'T(2, −3)', color: '#e11d48', dx: 8, dy: 8 },
              { x: 0, y: 1, label: '(0, 1)', color: '#059669', dx: 8, dy: -6 }
            ]
          },
          options: ['g(x) = (x − 2)^{2} − 3', 'g(x) = (x + 2)^{2} − 3', 'g(x) = 2(x − 2)^{2} − 3', 'g(x) = −(x − 2)^{2} − 3'],
          answer: 0,
          hint: 'g(x) = a(x − 2)^{2} − 3 kuralında g(0) = 1 yazarak a yı bul.',
          explain: '4a − 3 = 1 ⇒ a = 1 olduğundan g(x) = (x − 2)^{2} − 3 tür.'
        },
        {
          q: 'f(x) = x^{2} referans fonksiyonu **3 birim sola** ve **4 birim aşağı** ötelenirse oluşan karesel fonksiyonun simetri ekseni ve en küçük değeri nedir?',
          options: ['x = 3 ve −4', 'x = −3 ve −4', 'x = −3 ve 4', 'x = 3 ve 4'],
          answer: 1,
          hint: '3 birim sola ⇒ (x + 3)^{2}; 4 birim aşağı ⇒ − 4.',
          explain: 'g(x) = (x + 3)^{2} − 4 olup simetri ekseni x = −3, en küçük değeri −4 tür.'
        },
        {
          q: 'Grafiği verilen **g(x) = −2(x − 1)^{2} + 8** fonksiyonunun görüntü kümesi aşağıdakilerden hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'g(x) = −2(x − 1)² + 8',
            xMin: -2, xMax: 4, yMin: -2, yMax: 9,
            curves: [{ fn: 'quad', a: -2, r: 1, k: 8, color: '#e11d48' }],
            points: [{ x: 1, y: 8, label: 'T(1, 8)', color: '#0284c7', dx: 8, dy: 4 }]
          },
          options: ['[8, ∞)', '(-∞, 8]', '(-∞, 1]', '[1, 8]'],
          answer: 1,
          hint: 'a = −2 < 0 olduğundan kollar aşağı açılır; en büyük değer 8 dir.',
          explain: 'Grafik y = 8 den aşağı doğru uzandığı için görüntü kümesi (−∞, 8] dir.'
        },
        {
          q: 'Bir kayakçının atlama rampasından havalanışı **h(t) = −(t − 3)^{2} + 16** metre olarak modellenmiştir. Kayakçı kaçıncı saniyede ve en fazla kaç metre yüksekliğe ulaşır?',
          visual: {
            type: 'coordGraph',
            title: 'Atlayış Yüksekliği h(t) (×4 m)',
            xMin: -1, xMax: 7, yMin: 0, yMax: 5,
            curves: [{ fn: 'quad', a: -0.25, r: 3, k: 4, color: '#059669' }],
            points: [{ x: 3, y: 4, label: 'Zirve (3 sn, 16 m)', color: '#e11d48', dx: -40, dy: -10 }]
          },
          options: ['3. saniyede, 16 m', '4. saniyede, 16 m', '3. saniyede, 9 m', '6. saniyede, 16 m'],
          answer: 0,
          hint: 'Tepe noktası T(3, 16) maksimum yüksekliği verir.',
          explain: 't = 3 için h(3) = 16 m en yüksek noktadır.'
        },
        {
          q: '**g(x) = (x − 4)^{2} − 9** fonksiyonunun sıfırları (x eksenini kestiği noktalar) arasındaki uzaklık kaç birimdir?',
          options: ['3', '4', '6', '8'],
          answer: 2,
          hint: '(x − 4)^{2} = 9 ⇒ x = 7 ve x = 1.',
          explain: 'Sıfırlar 1 ve 7 dir; aralarındaki uzaklık 7 − 1 = 6 birimdir.'
        },
        {
          q: '**f(x) = 3(x + 2)^{2} − 5** fonksiyonu hangi aralıkta ARTANDIR?',
          options: ['(-∞, −2]', '[-2, ∞)', '[2, ∞)', '[-5, ∞)'],
          answer: 1,
          hint: 'a = 3 > 0 (kollar yukarı) ve tepe noktası x = −2 dir.',
          explain: 'Tepe noktası x = −2 den sağa doğru grafik yükseldiği için [-2, ∞) aralığında artandır.'
        },
        {
          q: '**g(x) = x^{2} − 4x + 3** fonksiyonunun **[-1, 4]** kapalı aralığındaki EN BÜYÜK ve EN KÜÇÜK değerlerinin toplamı kaçtır?',
          visual: {
            type: 'coordGraph',
            title: 'g(x) = (x − 2)² − 1  [-1, 4] Aralığı',
            xMin: -2, xMax: 5, yMin: -2, yMax: 9,
            curves: [{ fn: 'quad', a: 1, r: 2, k: -1, color: '#0284c7' }],
            points: [
              { x: 2, y: -1, label: 'Min (2, −1)', color: '#e11d48', dx: 8, dy: 4 },
              { x: -1, y: 8, label: 'Max (−1, 8)', color: '#059669', dx: 8, dy: 4 }
            ]
          },
          options: ['5', '6', '7', '9'],
          answer: 2,
          hint: 'g(x) = (x − 2)^{2} − 1. Tepe x = 2 aralıkta! Uçları da hesapla: g(−1) ve g(4).',
          explain: 'En küçük değer g(2) = −1; en büyük değer g(−1) = 8 dir. Toplam = 8 + (−1) = 7.'
        },
        {
          q: 'Koordinat düzleminde verilen bir grafiğin gerçek sayılarda **fonksiyon** belirtip belirtmediğini belirleyen test hangisidir?',
          options: [
            'Yatay doğruların grafiği en az 2 kez kesmesi',
            'Tanım kümesindeki her x için dikey doğruların grafiği tam 1 noktada kesmesi',
            'Grafiğin mutlaka orijinden geçmesi',
            'Grafiğin y eksenine göre simetrik olması'
          ],
          answer: 1,
          hint: 'Tanım kümesindeki her eleman yalnızca BİR görüntüye gidebilir.',
          explain: 'Dikey doğru testi: her x ∈ Tanım kümesi için çizilen dikey doğru grafiği tam 1 noktada kesmelidir.'
        }
      ]
    }
  ]
};
