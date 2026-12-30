/**
 * 11. SINIF MATEMATİK — Türkiye Yüzyılı Maarif Modeli (v3 Profesyonel Yazılı Sürümü)
 * 2026-2027 1. Dönem 2. Ortak Yazılı (ÖDSGM Konu-Soru Dağılımına Tam Uyumlu)
 */
window.KarZirvesi = window.KarZirvesi || {};
window.KarZirvesi.Curriculum = window.KarZirvesi.Curriculum || {};

window.KarZirvesi.Curriculum[11] = {
  grade: 11,
  level: 'high',
  title: '11. Sınıf Matematik',
  modelBadge: 'Türkiye Yüzyılı Maarif Modeli',
  examTitle: '1. Dönem 2. Ortak Yazılı',
  accent: '#d97706',
  topics: [
    // =========================================================================
    // KONU 1: İKİ NİCEL DEĞİŞKENLİ VERİ, SAÇILIM GRAFİĞİ VE İLİŞKİLİLİK
    // =========================================================================
    {
      id: 'g11-iki-nicel-veri',
      theme: 'İSTATİSTİKSEL ARAŞTIRMA SÜRECİ',
      title: 'İki Nicel Değişkenli Veri, Saçılım Grafiği ve İlişkililik',
      outcomes: [
        'MAT.11.1.1. İki nicel değişkenli veri ile çalışabilme ve iki nicel değişken arasındaki ilişkililiğe dayalı karar verebilme.',
        'MAT.11.1.2. Başkaları tarafından oluşturulan iki nicel değişkenli verilerin ilişkililiğine dayalı istatistiksel sonuç veya yorumları tartışabilme.'
      ],
      summary: 'İki sayısal (nicel) değişken arasındaki ilişki saçılım (serpilme) grafiği, korelasyon yönü ve gücü (r ∈ [−1, 1]), aykırı değer etkisi ve en uygun doğru (regresyon) modeliyle kestirim yaparak analiz edilir.',
      notes: [
        '**Pozitif doğrusal ilişki (r > 0):** x artarken y de artma eğilimindedir (sağa yukarı yönelim).',
        '**Negatif doğrusal ilişki (r < 0):** x artarken y azalma eğilimindedir (sağa aşağı yönelim).',
        '**Korelasyon katsayısı r ∈ [−1, 1]** aralığındadır: **|r|** değeri **1 e yaklaştıkça** doğrusal ilişki güçlenir, **0 a yaklaştıkça** zayıflar.',
        '**Aykırı değer**, genel eğilimden çok uzakta kalan veri noktasıdır ve korelasyonun gücünü/doğrunun eğimini bozar.'
      ],
      pitfalls: [
        '**r = −0,91**, **r = +0,85** ten DAHA GÜÇLÜ bir doğrusal ilişkiyi gösterir! Güç için işarete değil **mutlak değere (|r|)** bakılır!',
        'Veri aralığının çok dışındaki değerler için tahmin (**dış kestirim / ekstrapolasyon**) güvenilmezdir ve korelasyon asla **nedensellik** kanıtlamaz!'
      ],
      formulas: [
        { label: 'Korelasyon Sınırı', expr: '−1 ≤ r ≤ 1   (|r| → 1 : Güçlü)' },
        { label: 'En Uygun Doğru', expr: 'y = a · x + b   (a > 0 : Pozitif, a < 0 : Negatif)' }
      ],
      workedExamples: [
        {
          q: 'Bir kayak merkezinde günlük güneşlenme süresi (x saat) ile kar erime miktarı (y cm) için en uygun doğru y = 1,5x + 2 olarak bulunmuştur. 6 saat güneşli bir günde tahmini erime miktarı kaç cm dir?',
          steps: [
            'Doğru denkleminde x = 6 yazalım.',
            'y = 1,5 · 6 + 2 = 9 + 2 = 11 cm.'
          ],
          answer: '11 cm'
        },
        {
          q: 'A veri setinde r = −0,88, B veri setinde r = +0,74 bulunmuştur. Hangi veri setindeki doğrusal ilişki daha güçlüdür?',
          steps: [
            'Doğrusal ilişkinin gücü |r| ile ölçülür: |−0,88| = 0,88 > |0,74| = 0,74.',
            'Dolayısıyla A veri setinde negatif yönlü ama daha güçlü bir doğrusal ilişki vardır.'
          ],
          answer: 'A veri seti (|−0,88| > 0,74)'
        },
        {
          q: 'Bir araştırmada "Dondurma satışı arttıkça güneş gözlüğü satışı artıyor (r = 0,94), demek ki dondurma yemek gözlük aldırıyor" denmiştir. Bu yorumu değerlendiriniz.',
          steps: [
            'İki değişken arasında çok güçlü pozitif korelasyon vardır.',
            'Ancak ikisini de artıran gizli ortak değişken **hava sıcaklığıdır**; biri diğerinin nedeni değildir.'
          ],
          answer: 'Korelasyon nedensellik değildir; ortak değişken hava sıcaklığıdır.'
        }
      ],
      questions: [
        {
          q: 'Haftalık çalışma süresi (x) ile yazılı puanı (y) arasındaki saçılım grafiği verilmiştir. İki değişken arasındaki ilişki nasıl tanımlanır?',
          visual: {
            type: 'scatterPlot',
            title: 'Çalışma Süresi ve Yazılı Puanı',
            xLabel: 'Haftalık Çalışma (saat)', yLabel: 'Puan',
            pts: [[1.2,1.8],[2.1,2.6],[3.0,3.8],[4.2,4.6],[5.3,5.9],[6.4,6.7],[7.5,7.9],[8.6,8.8]],
            trend: [0.8, 1.3, 9.2, 9.4]
          },
          options: [
            'Negatif yönlü güçlü doğrusal ilişki',
            'Pozitif yönlü güçlü doğrusal ilişki',
            'Doğrusal ilişki yoktur',
            'Sabit ilişki vardır'
          ],
          answer: 1,
          hint: 'Noktalar soldan sağa yukarı yönlü ve doğruya çok yakın dizilmiş!',
          explain: 'x arttıkça y de düzenli biçimde arttığı ve noktalar doğru etrafında sıkı toplandığı için pozitif yönlü güçlü doğrusal ilişki vardır.'
        },
        {
          q: 'Rakım arttıkça hava sıcaklığının düştüğünü gösteren saçılım grafiğinin korelasyon katsayısı (r) aşağıdakilerden hangisi OLABİLİR?',
          visual: {
            type: 'scatterPlot',
            title: 'Rakım ve Hava Sıcaklığı',
            xLabel: 'Rakım', yLabel: 'Sıcaklık',
            pts: [[1.2,8.8],[2.3,7.9],[3.4,6.6],[4.8,5.8],[6.0,4.5],[7.3,3.2],[8.6,2.1]],
            trend: [0.8, 9.2, 9.0, 1.7]
          },
          options: ['+0,88', '+0,12', '−0,86', '−1,45'],
          answer: 2,
          hint: 'Negatif yönlü güçlü ilişki ve her zaman −1 ≤ r ≤ 1 olmalıdır!',
          explain: 'r değeri [−1, 1] aralığında olmalıdır (−1,45 imkânsızdır). Azalan güçlü eğilim için r = −0,86 uygundur.'
        },
        {
          q: 'Bir saçılım grafiğinin en uygun doğru modeli **y = 4x + 52** (x: haftalık saat, y: yazılı puanı) olarak belirlenmiştir. Haftada **8 saat** çalışan bir öğrencinin tahmini puanı kaçtır?',
          options: ['76', '80', '84', '88'],
          answer: 2,
          hint: 'Modelde x = 8 yaz: 4·8 + 52.',
          explain: 'y = 4·8 + 52 = 32 + 52 = 84 puan.'
        },
        {
          q: 'Saçılım grafiğinde diğer noktalardan çok uzakta kalan **K noktası** ne olarak adlandırılır ve korelasyon katsayısına etkisi nasıldır?',
          visual: {
            type: 'scatterPlot',
            title: 'Aykırı Değer İncelemesi',
            xLabel: 'Antrenman Süresi', yLabel: 'Skor',
            pts: [[1.5,1.8],[2.8,3.1],[4.0,4.2],[5.5,5.6],[6.8,6.9],[8.2,8.1]],
            outlier: [2.0, 8.8, 'K']
          },
          options: [
            'Medyan noktasıdır; ilişkiyi değiştirmez',
            'Aykırı değerdir; doğrusal korelasyon gücünü zayıflatır',
            'Tepe noktasıdır; korelasyonu 1 yapar',
            'Ortalama değerdir; eğimi sıfırlar'
          ],
          answer: 1,
          hint: 'Genel doğrusal düzenden sapan tekil noktaya ne denir?',
          explain: 'K bir aykırı değerdir ve genel doğrusal hizayı bozduğu için korelasyon katsayısının mutlak değerini düşürür.'
        },
        {
          q: 'Aşağıdaki korelasyon katsayılarından hangisi **EN GÜÇLÜ** doğrusal ilişkiyi gösterir?',
          options: ['r = 0,72', 'r = −0,91', 'r = 0,85', 'r = −0,15'],
          answer: 1,
          hint: 'İşarete değil mutlak değerine (|r|) bak!',
          explain: '|−0,91| = 0,91 en büyük mutlak değer olduğundan en güçlü doğrusal ilişkiyi gösterir.'
        },
        {
          q: 'Gözlenen verilerin x ∈ [2, 10] aralığında olduğu bir doğrusal modelle **x = 60** için tahmin yapılması neden sakıncalıdır?',
          options: [
            'Çünkü x = 60 çift sayıdır',
            'Veri aralığının çok dışında dış kestirim (ekstrapolasyon) yapıldığından doğrusal eğilim geçerliliğini yitirebilir',
            'Doğru denklemi 10 dan büyük sayılarda tanımsızdır',
            'Korelasyon katsayısı negatif olur'
          ],
          answer: 1,
          hint: 'Veri aralığı dışına taşan tahminlere dış kestirim (ekstrapolasyon) denir.',
          explain: 'Gözlenen aralığın çok dışındaki dış kestirimlerde modelin doğrusal kalacağı garanti edilemez.'
        },
        {
          q: 'İki nicel değişken arasında **r = +0,92** bulunmuştur. Buna göre "x değişkeni doğrudan y değişkenine neden olmaktadır" yargısı neden hatalıdır?',
          options: [
            'r değeri 1 e eşit olmadığı için',
            'Güçlü korelasyon tek başına nedensellik kanıtlamaz; üçüncü bir değişken etkili olabilir',
            'Pozitif ilişkilerde nedensellik olmaz',
            'Veriler kategorik olduğu için'
          ],
          answer: 1,
          hint: 'İlişkililik ≠ Nedensellik ilkesini hatırla.',
          explain: 'Korelasyon iki değişkenin birlikte değiştiğini gösterir ancak tek başına neden-sonuç ilişkisi kanıtlamaz.'
        },
        {
          q: 'Noktaların belirgin bir eğilim göstermeden rastgele dağıldığı saçılım grafiğinde korelasyon katsayısı (r) hangi değere en yakındır?',
          visual: {
            type: 'scatterPlot',
            title: 'Rastgele Dağılım',
            xLabel: 'x', yLabel: 'y',
            pts: [[1.4,7.8],[2.2,2.4],[3.6,8.2],[4.8,3.2],[5.5,6.9],[6.9,1.9],[7.8,7.6],[8.5,4.1]]
          },
          options: ['−1', '−0,85', '0', '+0,95'],
          answer: 2,
          hint: 'Doğrusal eğilim yoksa r sıfıra yakındır.',
          explain: 'Belirgin artma veya azalma eğilimi olmadığından r ≈ 0 dır.'
        }
      ]
    },

    // =========================================================================
    // KONU 2: DÖRTGENLERDE AÇI, UZUNLUK, KÖŞEGEN VE ALAN
    // =========================================================================
    {
      id: 'g11-dortgenler-genel',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Dörtgenlerde Açı, Uzunluk, Köşegen ve Alan',
      outcomes: [
        'MAT.11.2.1. Üçgenlerde açı, benzerlik ve alan özelliklerinden yola çıkarak dörtgenlerin açı, kenar, köşegen, simetri ve alan özelliklerine ilişkin muhakeme yapabilme.'
      ],
      summary: 'Genel dışbükey dörtgenlerde iç/dış açı bağıntıları, ardışık iç açıortay açısı, köşegenleri dik kesişen dörtgenlerde kenar bağıntısı, köşegenlerle alan hesaplama ve kenar orta noktalarının oluşturduğu paralelkenar özellikleri incelenir.',
      notes: [
        'Her dışbükey dörtgende iç açılar toplamı = dış açılar toplamı = **360°** dir.',
        '**Köşegenleri dik kesişen (AC ⊥ BD)** dörtgende karşılıklı kenar kareleri toplamı eşittir: **a^{2} + c^{2} = b^{2} + d^{2}**.',
        'Dörtgenin alanı köşegenler ve aralarındaki α açısıyla: **Alan(ABCD) = \\frac{1}{2} · |AC| · |BD| · sin α** (dikse **\\frac{|AC|·|BD|}{2}**).',
        'Köşegenlerin ayırdığı 4 üçgenin alanları için karşılıklı çarpımlar eşittir: **S_{1} · S_{3} = S_{2} · S_{4}**.',
        'Herhangi bir dörtgenin kenarlarının orta noktaları birleştirilirse daima **paralelkenar** oluşur: **Çevre(KLMN) = |AC| + |BD|** ve **Alan(KLMN) = \\frac{Alan(ABCD)}{2}**.'
      ],
      pitfalls: [
        '**a^{2} + c^{2} = b^{2} + d^{2}** kuralı her dörtgende değil, YALNIZCA **köşegenleri dik kesişen** (AC ⊥ BD) dörtgenlerde geçerlidir!',
        'S_{1}, S_{2}, S_{3}, S_{4} alanlarında yan yana olanlar değil **KARŞILIKLI** üçgenlerin alanları çarpılır!'
      ],
      formulas: [
        { label: 'Dik Köşegen Bağıntısı', expr: 'AC ⊥ BD  ⇒  a^{2} + c^{2} = b^{2} + d^{2}' },
        { label: 'Köşegen ile Alan', expr: 'Alan = \\frac{1}{2} · e · f · sin α   |   S_{1}·S_{3} = S_{2}·S_{4}' },
        { label: 'Orta Noktalar (Varignon)', expr: 'Çevre(KLMN) = e + f   |   Alan(KLMN) = \\frac{Alan(ABCD)}{2}' }
      ],
      workedExamples: [
        {
          q: 'Köşegenleri dik kesişen ABCD dörtgeninde |AB| = 4 cm, |BC| = 6 cm, |CD| = 7 cm ise |AD| = x kaç cm dir?',
          steps: [
            'AC ⊥ BD olduğundan a^{2} + c^{2} = b^{2} + d^{2} uygulanır.',
            '4^{2} + 7^{2} = 6^{2} + x^{2} ⇒ 16 + 49 = 36 + x^{2} ⇒ x^{2} = 29 ⇒ x = \\sqrt{29} cm.'
          ],
          answer: '\\sqrt{29} cm'
        },
        {
          q: 'Köşegenleri 8 cm ve 14 cm, aralarındaki açı 60° olan dörtgenin alanını bulunuz.',
          steps: [
            'Alan = \\frac{1}{2} · 8 · 14 · sin 60°.',
            '56 · \\frac{\\sqrt{3}}{2} = 28\\sqrt{3} cm^{2}.'
          ],
          answer: '28\\sqrt{3} cm^{2}'
        },
        {
          q: 'ABCD dörtgeninde köşegenler 4 üçgen oluşturuyor. Karşılıklı alanlar 9 cm^{2} ve 16 cm^{2}, diğer iki alandan biri 12 cm^{2} ise dörtgenin toplam alanı kaç cm^{2} dir?',
          steps: [
            'S_{1} · S_{3} = S_{2} · S_{4} ⇒ 9 · 16 = 12 · S_{4} ⇒ 144 = 12·S_{4} ⇒ S_{4} = 12 cm^{2}.',
            'Toplam alan = 9 + 16 + 12 + 12 = 49 cm^{2}.'
          ],
          answer: '49 cm^{2}'
        }
      ],
      questions: [
        {
          q: 'Şekildeki köşegenleri dik kesişen ABCD dörtgeninde |AB| = 5 cm, |BC| = 7 cm ve |CD| = 8 cm olduğuna göre **|AD| = x** kaç cm dir?',
          visual: { type: 'quadShape', variant: 'orthQuad', title: 'AC ⊥ BD Dik Köşegenli Dörtgen', labels: { a: '5', b: '7', c: '8', d: 'x = ?' } },
          options: ['6', '2\\sqrt{10}', '\\sqrt{42}', '7'],
          answer: 1,
          hint: '5^{2} + 8^{2} = 7^{2} + x^{2} denklemini çöz.',
          explain: '25 + 64 = 49 + x^{2} ⇒ x^{2} = 40 ⇒ x = 2\\sqrt{10} cm.'
        },
        {
          q: 'ABCD dışbükey dörtgeninde m(Â) = 110° ve m(B̂) = 70° dir. C ve D köşelerinin iç açıortaylarının E noktasında oluşturduğu **m(CÊD)** açısı kaç derecedir?',
          options: ['70°', '80°', '90°', '100°'],
          answer: 2,
          hint: 'm(CÊD) = \\frac{m(Â) + m(B̂)}{2} özelliğini kullan!',
          explain: 'm(Ĉ) + m(D̂) = 360° − 180° = 180° ⇒ yarısı 90° ⇒ m(CÊD) = 180° − 90° = 90°.'
        },
        {
          q: 'Köşegen uzunlukları **|AC| = 10 cm**, **|BD| = 12 cm** ve köşegenleri arasındaki açı **30°** olan ABCD dörtgeninin alanı kaç cm^{2} dir?',
          options: ['30', '30\\sqrt{3}', '60', '120'],
          answer: 0,
          hint: 'Alan = \\frac{1}{2} · 10 · 12 · sin 30°.',
          explain: 'Alan = \\frac{1}{2} · 10 · 12 · \\frac{1}{2} = 30 cm^{2}.'
        },
        {
          q: 'Köşegenleri kesişen bir dörtgende karşılıklı üçgen alanları **6 cm^{2}** ve **24 cm^{2}**, diğer iki üçgenden birinin alanı **8 cm^{2}** olduğuna göre dördüncü üçgenin alanı kaç cm^{2} dir?',
          options: ['12', '16', '18', '20'],
          answer: 2,
          hint: 'S_{1} · S_{3} = S_{2} · S_{4} ⇒ 6 · 24 = 8 · S_{4}.',
          explain: '144 = 8 · S_{4} ⇒ S_{4} = 18 cm^{2}.'
        },
        {
          q: 'ABCD dörtgeninin kenarlarının orta noktaları birleştirilerek oluşturulan KLMN dörtgeninin çevresi **28 cm** dir. ABCD nin köşegen uzunlukları toplamı **|AC| + |BD|** kaç cm dir?',
          options: ['14', '28', '42', '56'],
          answer: 1,
          hint: 'Orta taban özelliğinden Çevre(KLMN) = |AC| + |BD| dir.',
          explain: 'Orta noktalar paralelkenarının çevresi köşegenler toplamına eşit olduğundan |AC| + |BD| = 28 cm dir.'
        },
        {
          q: 'Bir ABCD dörtgeninin kenar orta noktalarının birleştirilmesiyle oluşan KLMN dörtgeninin alanı **24 cm^{2}** olduğuna göre **Alan(ABCD)** kaç cm^{2} dir?',
          options: ['36', '48', '72', '96'],
          answer: 1,
          hint: 'Varignon paralelkenarının alanı tüm dörtgenin alanının yarısıdır.',
          explain: 'Alan(ABCD) = 2 · Alan(KLMN) = 2 · 24 = 48 cm^{2}.'
        },
        {
          q: 'Köşegenleri dik kesişen bir dörtgende |AC| = 14 cm ve |BD| = 9 cm olduğuna göre dörtgenin alanı kaç cm^{2} dir?',
          visual: { type: 'quadShape', variant: 'orthQuad', title: 'AC ⊥ BD, |AC|=14, |BD|=9', labels: { a: '', b: '', c: '', d: '' } },
          options: ['46', '63', '84', '126'],
          answer: 1,
          hint: 'Dik köşegenlerde Alan = (e · f) / 2.',
          explain: 'Alan = \\frac{14 · 9}{2} = 63 cm^{2}.'
        },
        {
          q: 'ABCD dörtgeninin kenar orta noktaları birleştirildiğinde oluşan KLMN dörtgeninin **DİKDÖRTGEN** olması için ABCD nin köşegenleri hangi koşulu sağlamalıdır?',
          options: [
            'Köşegen uzunlukları eşit olmalıdır',
            'Köşegenler birbirini dik kesmelidir (AC ⊥ BD)',
            'Köşegenler açıortay olmalıdır',
            'Kenar uzunlukları eşit olmalıdır'
          ],
          answer: 1,
          hint: 'KLMN nin komşu kenarları AC ve BD köşegenlerine paraleldir!',
          explain: 'Komşu kenarların 90° yapması için paralel oldukları AC ve BD köşegenleri birbirine dik (AC ⊥ BD) olmalıdır.'
        }
      ]
    },

    // =========================================================================
    // KONU 3: ÖZEL DÖRTGENLER VE ARALARINDAKİ İLİŞKİLER
    // =========================================================================
    {
      id: 'g11-ozel-dortgenler',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'Özel Dörtgenler ve Aralarındaki İlişkiler',
      outcomes: [
        'MAT.11.2.2. Özel dörtgenlerin kenar, açı, köşegen ve simetri özelliklerinden hareketle aralarındaki ilişkileri yapılandırabilme.'
      ],
      summary: 'Yamuk, ikizkenar/dik yamuk, paralelkenar, eşkenar dörtgen, dikdörtgen, kare ve deltoidin kenar, açı, köşegen, simetri ekseni ve alan özellikleri ile aralarındaki kapsama hiyerarşisi ele alınır.',
      notes: [
        '**Yamuk:** Orta taban = **\\frac{a + c}{2}**, köşegen orta noktaları arası = **\\frac{|a − c|}{2}**, Alan = **\\frac{a + c}{2} · h**.',
        '**Paralelkenar:** Karşılıklı kenarlar ve açılar eş, ardışık açılar toplamı **180°**, köşegenler birbirini **ortalar**.',
        '**Eşkenar Dörtgen:** Tüm kenarlar eş, köşegenler **dik ortalar** ve **açıortaydır**, Alan = **\\frac{e · f}{2} = a · h**.',
        '**Hiyerarşi:** Her **kare** hem dikdörtgen, hem eşkenar dörtgen, hem paralelkenar, hem deltoid, hem de yamuktur!'
      ],
      pitfalls: [
        'Dikdörtgenin köşegenleri eşit ve birbirini ortalar ama **DİK KESİŞMEZ** (yalnız karede dik kesişir)!',
        'Paralelkenarın simetri ekseni **YOKTUR** (0 adet), yalnızca merkezsel (nokta) simetrisi vardır!'
      ],
      formulas: [
        { label: 'Yamuk Alan & Orta Taban', expr: 'Alan = \\frac{a + c}{2} · h   |   |KL| = \\frac{|a − c|}{2}' },
        { label: 'Eşkenar Dörtgen & Deltoid', expr: 'e ⊥ f   |   Alan = \\frac{e · f}{2}' },
        { label: 'Kare Köşegen & Alan', expr: 'd = a\\sqrt{2}   |   Alan = a^{2} = \\frac{d^{2}}{2}' }
      ],
      workedExamples: [
        {
          q: 'Alt tabanı 18 cm, üst tabanı 10 cm ve yüksekliği 6 cm olan yamuğun orta tabanını ve alanını bulunuz.',
          steps: [
            'Orta taban = \\frac{18 + 10}{2} = 14 cm.',
            'Alan = 14 · 6 = 84 cm^{2}.'
          ],
          answer: 'Orta taban 14 cm, Alan 84 cm^{2}'
        },
        {
          q: 'Çevresi 52 cm ve köşegenlerinden biri 10 cm olan eşkenar dörtgenin alanını bulunuz.',
          steps: [
            'Bir kenar = 52 ÷ 4 = 13 cm; köşegenin yarısı = 5 cm.',
            '5-12-13 dik üçgeninden diğer köşegenin yarısı 12 cm ⇒ tam köşegen 24 cm.',
            'Alan = \\frac{10 · 24}{2} = 120 cm^{2}.'
          ],
          answer: '120 cm^{2}'
        },
        {
          q: 'Bir dikdörtgenin köşegeni 10 cm ve bir kenarı 6 cm dir. Bu dikdörtgenin alanı kaç cm^{2} dir?',
          steps: [
            '6-8-10 dik üçgeninden diğer kenar 8 cm dir.',
            'Alan = 6 · 8 = 48 cm^{2}.'
          ],
          answer: '48 cm^{2}'
        }
      ],
      questions: [
        {
          q: 'Şekilde alt tabanı 16 cm, üst tabanı 8 cm ve yüksekliği 7 cm olan yamuğun alanı kaç cm^{2} dir?',
          visual: { type: 'quadShape', variant: 'trapezoid', title: 'Yamuk Alan Hesabı', labels: { top: '8 cm', bottom: '16 cm', h: '7 cm' } },
          options: ['64', '76', '84', '96'],
          answer: 2,
          hint: 'Alan = ((16 + 8) / 2) · 7.',
          explain: 'Orta taban 12 cm ⇒ Alan = 12 · 7 = 84 cm^{2}.'
        },
        {
          q: 'Köşegen uzunlukları **12 cm** ve **16 cm** olan şekildeki eşkenar dörtgenin çevresi kaç cm dir?',
          visual: { type: 'quadShape', variant: 'rhombus', title: 'Eşkenar Dörtgen', labels: { d1: '16 cm', d2: '12 cm', side: 'a = ?' } },
          options: ['32', '40', '48', '56'],
          answer: 1,
          hint: 'Köşegenler dik ortalar: 6-8-10 dik üçgeni!',
          explain: 'Yarı köşegenler 6 ve 8 cm ⇒ kenar 10 cm ⇒ Çevre = 4 · 10 = 40 cm.'
        },
        {
          q: 'Bir yamuğun orta taban uzunluğu **13 cm** ve köşegenlerinin orta noktaları arasındaki uzaklık **3 cm** olduğuna göre alt tabanı kaç cm dir?',
          options: ['14', '15', '16', '18'],
          answer: 2,
          hint: '(a + c)/2 = 13 ⇒ a + c = 26 ve (a − c)/2 = 3 ⇒ a − c = 6.',
          explain: 'a + c = 26 ve a − c = 6 toplanırsa 2a = 32 ⇒ a = 16 cm.'
        },
        {
          q: 'Bir paralelkenarda ardışık iki iç açının ölçüleri **3x + 15°** ve **2x + 25°** olduğuna göre bu paralelkenarın DAR açısı kaç derecedir?',
          options: ['75°', '81°', '85°', '99°'],
          answer: 1,
          hint: 'Ardışık açılar toplamı 180°: 5x + 40 = 180.',
          explain: '5x = 140 ⇒ x = 28 ⇒ Dar açı = 2(28) + 25 = 81°.'
        },
        {
          q: 'Köşegen uzunlukları **10 cm** ve **18 cm** olan bir deltoidin alanı kaç cm^{2} dir?',
          options: ['45', '72', '90', '180'],
          answer: 2,
          hint: 'Deltoidde köşegenler dik kesişir: Alan = (e · f)/2.',
          explain: 'Alan = \\frac{10 · 18}{2} = 90 cm^{2}.'
        },
        {
          q: 'Özel dörtgenler arasındaki hiyerarşi ve özelliklere göre aşağıdakilerden hangisi YANLIŞTIR?',
          options: [
            'Her kare bir dikdörtgendir.',
            'Her kare bir eşkenar dörtgendir.',
            'Her eşkenar dörtgen bir paralelkenardır.',
            'Her dikdörtgenin köşegenleri birbirini dik keser.'
          ],
          answer: 3,
          hint: 'Uzun ve kısa kenarı farklı bir dikdörtgende köşegenler dik midir?',
          explain: 'Dikdörtgende köşegenler eşit ve birbirini ortalar ama dik kesişmez (yalnız karede diktir).'
        },
        {
          q: 'Tabanları **6 cm** ve **14 cm**, yan kenarları **5 cm** olan ikizkenar yamuğun alanı kaç cm^{2} dir?',
          visual: { type: 'quadShape', variant: 'trapezoid', title: 'İkizkenar Yamuk', labels: { top: '6 cm', bottom: '14 cm', h: 'h = ?', left: '5 cm', right: '5 cm' } },
          options: ['24', '30', '36', '40'],
          answer: 1,
          hint: 'Dikmeler indirildiğinde yan parçalar (14 − 6)/2 = 4 cm ⇒ 3-4-5 üçgeni!',
          explain: 'Yükseklik h = 3 cm bulunur. Alan = \\frac{14 + 6}{2} · 3 = 10 · 3 = 30 cm^{2}.'
        },
        {
          q: 'Köşegen uzunluğu **8\\sqrt{2} cm** olan bir karenin alanı kaç cm^{2} dir?',
          options: ['32', '64', '96', '128'],
          answer: 1,
          hint: 'a\\sqrt{2} = 8\\sqrt{2} ⇒ a = 8 cm.',
          explain: 'Bir kenarı 8 cm olduğundan Alan = 8^{2} = 64 cm^{2}.'
        }
      ]
    },

    // =========================================================================
    // KONU 4: İÇBÜKEY / DIŞBÜKEY ÇOKGENLER VE DÜZGÜN ÇOKGEN PROBLEMLERİ
    // =========================================================================
    {
      id: 'g11-cokgenler',
      theme: 'GEOMETRİK ŞEKİLLER',
      title: 'İçbükey / Dışbükey Çokgenler ve Düzgün Çokgen Problemleri',
      outcomes: [
        'MAT.11.2.3. Çokgenleri içbükey veya dışbükey olarak sınıflandırabilme.',
        'MAT.11.2.4. Dışbükey çokgenlerin kenar, açı, köşegen, simetri ve alan özelliklerine dair çıkarım yapabilme.',
        'MAT.11.2.5. Çokgenlerin kenar, açı, köşegen, simetri ve alan özelliklerini içeren problemler çözebilme.'
      ],
      summary: 'İçbükey (konkav) ve dışbükey (konveks) çokgen ayrımı, n kenarlı çokgende iç-dış açı ve köşegen formülleri ile düzgün beşgen, altıgen ve sekizgenin açı, köşegen ve alan problemleri incelenir.',
      notes: [
        '**Dışbükey (Konveks):** Tüm iç açıları 180° den küçüktür ve tüm köşegenleri çokgenin içindedir. **İçbükey (Konkav):** En az bir iç açısı **180° den büyüktür**.',
        'n kenarlı dışbükey çokgende: **İç açılar toplamı = (n − 2) · 180°**, **Dış açılar toplamı = 360°** (kenar sayısından bağımsız!).',
        'Düzgün n-gende: **1 Dış Açı = \\frac{360°}{n}**, **1 İç Açı = 180° − \\frac{360°}{n}**, **Toplam Köşegen = \\frac{n(n − 3)}{2}**.',
        '**Düzgün Altıgen:** 6 eşkenar üçgenden oluşur ⇒ **Alan = 6 · \\frac{a^{2}\\sqrt{3}}{4}**, en uzun köşegen = **2a**, en kısa köşegen = **a\\sqrt{3}**.'
      ],
      pitfalls: [
        'Çokgenin kenar sayısını bulurken iç açı formülüyle uğraşmak yerine daima **DIŞ AÇILAR TOPLAMI = 360°** kuralını kullan; 3 kat daha hızlıdır!',
        'Düzgün n-genin simetri ekseni sayısı tam olarak kenar sayısına (**n**) eşittir!'
      ],
      formulas: [
        { label: 'İç & Dış Açı', expr: 'S_{iç} = (n − 2)·180°   |   Düzgün Dış = \\frac{360°}{n}' },
        { label: 'Köşegen Sayısı', expr: 'K = \\frac{n · (n − 3)}{2}' },
        { label: 'Düzgün Altıgen Alanı', expr: 'Alan = 6 · \\frac{a^{2}\\sqrt{3}}{4} = \\frac{3\\sqrt{3}}{2}a^{2}' }
      ],
      workedExamples: [
        {
          q: 'Bir iç açısının ölçüsü bir dış açısının ölçüsünün 4 katı olan düzgün çokgenin toplam köşegen sayısı kaçtır?',
          steps: [
            'Dış açı = x, iç açı = 4x ⇒ 5x = 180° ⇒ x = 36°.',
            'Kenar sayısı n = \\frac{360°}{36°} = 10 (düzgün ongen).',
            'Köşegen sayısı = \\frac{10 · 7}{2} = 35.'
          ],
          answer: '35 köşegen'
        },
        {
          q: 'Bir kenarı 6 cm olan düzgün altıgenin alanını ve en uzun köşegenini bulunuz.',
          steps: [
            'Alan = 6 · \\frac{6^{2}\\sqrt{3}}{4} = 6 · 9\\sqrt{3} = 54\\sqrt{3} cm^{2}.',
            'En uzun köşegen = 2a = 12 cm.'
          ],
          answer: 'Alan 54\\sqrt{3} cm^{2}, en uzun köşegen 12 cm'
        },
        {
          q: 'Bir dışbükey çokgende bir köşeden çizilen köşegenler çokgeni 7 üçgene ayırıyorsa bu çokgenin iç açılar toplamı kaç derecedir?',
          steps: [
            'Üçgen sayısı n − 2 = 7 ⇒ n = 9.',
            'İç açılar toplamı = 7 · 180° = 1260°.'
          ],
          answer: '1260°'
        }
      ],
      questions: [
        {
          q: 'Şekildeki düzgün sekizgenin (n = 8) bir iç açısının ölçüsü kaç derecedir?',
          visual: { type: 'polygon', sides: 8, title: 'Düzgün Sekizgen (n = 8)', showDiags: false },
          options: ['120°', '135°', '140°', '144°'],
          answer: 1,
          hint: 'Önce 1 dış açıyı bul: 360° / 8 = 45°.',
          explain: 'Dış açı 45° olduğundan bir iç açı 180° − 45° = 135° dir.'
        },
        {
          q: 'İç açılarının ölçüleri toplamı **1440°** olan dışbükey çokgenin toplam **KÖŞEGEN sayısı** kaçtır?',
          options: ['27', '35', '40', '44'],
          answer: 1,
          hint: '(n − 2) · 180° = 1440° ⇒ n = 10; sonra n(n − 3)/2 hesapla.',
          explain: 'n = 10 (ongen) olduğundan toplam köşegen sayısı \\frac{10 · 7}{2} = 35 tir.'
        },
        {
          q: 'Bir dış açısının ölçüsü **24°** olan düzgün çokgen kaç kenarlıdır?',
          options: ['12', '14', '15', '18'],
          answer: 2,
          hint: 'n = 360° / 24°.',
          explain: '\\frac{360°}{24°} = 15 kenarlıdır.'
        },
        {
          q: 'Bir kenar uzunluğu **4 cm** olan şekildeki düzgün altıgenin alanı kaç cm^{2} dir?',
          visual: { type: 'polygon', sides: 6, title: 'Düzgün Altıgen (a = 4 cm)', showDiags: true },
          options: ['12\\sqrt{3}', '18\\sqrt{3}', '24\\sqrt{3}', '36\\sqrt{3}'],
          answer: 2,
          hint: '6 tane eşkenar üçgenin alanı: 6 · (4^{2}\\sqrt{3} / 4).',
          explain: 'Alan = 6 · 4\\sqrt{3} = 24\\sqrt{3} cm^{2}.'
        },
        {
          q: 'Bir çokgenin **İÇBÜKEY (konkav)** olarak sınıflandırılabilmesi için aşağıdakilerden hangisi mutlaka gerçekleşmelidir?',
          options: [
            'Kenar uzunlukları farklı olmalıdır',
            'En az bir iç açısının ölçüsü 180° den büyük olmalıdır',
            'Kenar sayısı tek olmalıdır',
            'Dış açılar toplamı 360° den büyük olmalıdır'
          ],
          answer: 1,
          hint: 'İçbükey çokgenlerde içe doğru girinti yapan köşe > 180° dir.',
          explain: 'En az bir iç açısı 180° den büyük (ve en az bir köşegeni dışarıda kalan) çokgenler içbükeydir.'
        },
        {
          q: 'Şekildeki düzgün beşgende bir köşeden çizilen iki köşegen arasındaki **orta açının** ölçüsü kaç derecedir?',
          visual: { type: 'polygon', sides: 5, title: 'Düzgün Beşgende Köşegen Açısı', showDiags: true },
          options: ['30°', '36°', '45°', '54°'],
          answer: 1,
          hint: 'İç açı 108°; iki yandaki ikizkenar üçgenlerin taban açıları 36° dir.',
          explain: '108° − 36° − 36° = 36° (üç eşit 36° lik açıya böler!).'
        },
        {
          q: 'Bir kenarı **6 cm** olan düzgün altıgenin **en uzun köşegeni** ile **en kısa köşegeninin** uzunlukları sırasıyla kaç cm dir?',
          options: ['12 cm ve 6\\sqrt{2} cm', '12 cm ve 6\\sqrt{3} cm', '9 cm ve 6\\sqrt{3} cm', '12 cm ve 9 cm'],
          answer: 1,
          hint: 'En uzun = 2a, en kısa = a\\sqrt{3} (30°-30°-120° üçgeni).',
          explain: 'a = 6 için en uzun köşegen 2·6 = 12 cm, en kısa köşegen 6\\sqrt{3} cm dir.'
        },
        {
          q: 'Bir dışbükey çokgenin üç iç açısı **110°, 130°, 140°** ve geriye kalan tüm iç açıları **160°** dir. Bu çokgen kaç kenarlıdır?',
          options: ['10', '12', '13', '15'],
          answer: 2,
          hint: 'Dış açıları topla! 70° + 50° + 40° + (n − 3)·20° = 360°.',
          explain: '160° + 20°(n − 3) = 360° ⇒ n − 3 = 10 ⇒ n = 13 kenarlıdır.'
        }
      ]
    },

    // =========================================================================
    // KONU 5: TRİGONOMETRİK FONKSİYONLAR VE GRAFİK DÖNÜŞÜMLERİ
    // =========================================================================
    {
      id: 'g11-trigo-fonksiyonlar',
      theme: 'NİCELİKLER VE DEĞİŞİMLER (1)',
      title: 'Trigonometrik Fonksiyonlar ve Grafik Dönüşümleri',
      outcomes: [
        'MAT.11.3.1. f(x) = sin x, cos x, tan x, cot x referans trigonometrik fonksiyonları ile g(x) = k·f(mx ± r) ± s dönüşümlerinin nitel özelliklerine ilişkin matematiksel muhakeme yapabilme.'
      ],
      summary: 'Sinüs, kosinüs, tanjant ve kotanjant fonksiyonlarının tanım/görüntü kümeleri, teklik-çiftlik simetrileri ile g(x) = k·f(mx ± r) ± s dönüşümlerinde genlik, periyot, faz kayması ve düşey öteleme incelenir.',
      notes: [
        '**g(x) = k · sin(mx + r) + s** ve **k · cos(mx + r) + s** için **Periyot T = \\frac{2π}{|m|}** dir.',
        '**g(x) = k · tan(mx + r) + s** ve **k · cot(mx + r) + s** için **Periyot T = \\frac{π}{|m|}** dir.',
        'sin ve cos için **Görüntü Kümesi = [−|k| + s , |k| + s]** (Genlik = **|k|**).',
        '**cos(−x) = cos x** (**çift** fonksiyon, y eksenine simetrik); **sin(−x) = −sin x**, **tan(−x) = −tan x**, **cot(−x) = −cot x** (**tek** fonksiyon, orijine simetrik).'
      ],
      pitfalls: [
        'Periyot hesabında **k** ve **s** katsayıları periyodu DEĞİŞTİRMEZ; periyot yalnızca x in katsayısı **|m|** ye bağlıdır!',
        'k negatif olsa bile genlik daima pozitiftir (**|k|**); en büyük değer **|k| + s**, en küçük değer **−|k| + s** dir!'
      ],
      formulas: [
        { label: 'Periyot (sin / cos)', expr: 'T = \\frac{2π}{|m|}' },
        { label: 'Periyot (tan / cot)', expr: 'T = \\frac{π}{|m|}' },
        { label: 'Görüntü Kümesi', expr: 'y ∈ [−|k| + s , |k| + s]' }
      ],
      workedExamples: [
        {
          q: 'g(x) = −5 · sin(4x + \\frac{π}{3}) + 2 fonksiyonunun esas periyodunu ve görüntü kümesini bulunuz.',
          steps: [
            'm = 4 ⇒ Periyot T = \\frac{2π}{|4|} = \\frac{π}{2}.',
            '|k| = 5, s = 2 ⇒ En küçük = −5 + 2 = −3, En büyük = 5 + 2 = 7.',
            'Görüntü kümesi = [-3, 7].'
          ],
          answer: 'T = \\frac{π}{2}, Görüntü kümesi [-3, 7]'
        },
        {
          q: 'f(x) = 3 · cot(\\frac{x}{2} − \\frac{π}{4}) + 1 fonksiyonunun esas periyodunu bulunuz.',
          steps: [
            'cot için T = \\frac{π}{|m|}, burada m = \\frac{1}{2}.',
            'T = \\frac{π}{1/2} = 2π.'
          ],
          answer: '2π'
        },
        {
          q: 'f(x) = tan(3x) fonksiyonunu tanımsız yapan en küçük pozitif x değerini bulunuz.',
          steps: [
            'tan u ifadesi u = \\frac{π}{2} + kπ değerlerinde tanımsızdır.',
            '3x = \\frac{π}{2} ⇒ x = \\frac{π}{6}.'
          ],
          answer: '\\frac{π}{6}'
        }
      ],
      questions: [
        {
          q: 'Grafiği verilen **g(x) = 3 · sin(2x) + 1** fonksiyonunun esas periyodu (T) ve görüntü kümesi hangisidir?',
          visual: {
            type: 'coordGraph',
            title: 'g(x) = 3·sin(2x) + 1 Grafiği',
            xMin: 0, xMax: 6.3, yMin: -3, yMax: 5,
            xTicks: [0, 1, 2, 3, 4, 5, 6],
            curves: [{ fn: 'sin', a: 3, m: 2, r: 0, k: 1, color: '#0284c7' }],
            points: [{ x: 0.785, y: 4, label: 'Max=4', color: '#e11d48', dx: 6, dy: 4 }]
          },
          options: ['T = π ve [-2, 4]', 'T = 2π ve [-2, 4]', 'T = π ve [-3, 3]', 'T = \\frac{π}{2} ve [-2, 4]'],
          answer: 0,
          hint: 'T = 2π / 2 ve −3 + 1 ≤ g(x) ≤ 3 + 1.',
          explain: 'm = 2 ⇒ T = \\frac{2π}{2} = π; en küçük −3+1 = −2, en büyük 3+1 = 4 ⇒ [-2, 4].'
        },
        {
          q: '**f(x) = −4 · cos(3x − \\frac{π}{6}) + 5** fonksiyonunun alabileceği EN BÜYÜK ve EN KÜÇÜK değerlerin toplamı kaçtır?',
          options: ['8', '9', '10', '14'],
          answer: 2,
          hint: 'En büyük = |−4| + 5 = 9, En küçük = −|−4| + 5 = 1.',
          explain: 'En büyük 9, en küçük 1 olup toplamları 9 + 1 = 10 dur.'
        },
        {
          q: '**h(x) = 2 · tan(4x + π) − 3** fonksiyonunun esas periyodu kaçtır?',
          options: ['\\frac{π}{4}', '\\frac{π}{2}', 'π', '2π'],
          answer: 0,
          hint: 'tan fonksiyonu için periyot T = π / |m| dir (2π değil!).',
          explain: 'T = \\frac{π}{|4|} = \\frac{π}{4}.'
        },
        {
          q: 'Grafiği verilen **g(x) = k · cos(x) + s** (k > 0) fonksiyonu x = 0 da en büyük **3**, x = π de en küçük **−1** değerini almaktadır. **k** ve **s** değerleri sırasıyla kaçtır?',
          visual: {
            type: 'coordGraph',
            title: 'g(x) = k·cos(x) + s',
            xMin: 0, xMax: 6.3, yMin: -2, yMax: 4,
            xTicks: [0, 1, 2, 3, 4, 5, 6],
            curves: [{ fn: 'cos', a: 2, m: 1, r: 0, k: 1, color: '#e11d48' }],
            points: [
              { x: 0, y: 3, label: '(0, 3)', color: '#0284c7', dx: 8, dy: 4 },
              { x: 3.14, y: -1, label: '(π, −1)', color: '#059669', dx: 8, dy: 4 }
            ]
          },
          options: ['k = 2, s = 1', 'k = 1, s = 2', 'k = 3, s = −1', 'k = 2, s = −1'],
          answer: 0,
          hint: 'k + s = 3 ve −k + s = −1 sistemini çöz!',
          explain: 'İki denklem toplanırsa 2s = 2 ⇒ s = 1 ve k = 2 bulunur.'
        },
        {
          q: '**f(x) = tan(2x)** fonksiyonunu tanımsız yapan EN KÜÇÜK pozitif x değeri hangisidir?',
          options: ['\\frac{π}{6}', '\\frac{π}{4}', '\\frac{π}{3}', '\\frac{π}{2}'],
          answer: 1,
          hint: '2x = π / 2 denklemini çöz.',
          explain: '2x = \\frac{π}{2} ⇒ x = \\frac{π}{4} için tan(π/2) tanımsızdır.'
        },
        {
          q: 'Referans trigonometrik fonksiyonlardan hangisi **ÇİFT FONKSİYON** (grafiği y eksenine göre simetrik) özelliğine sahiptir?',
          options: ['f(x) = sin x', 'f(x) = cos x', 'f(x) = tan x', 'f(x) = cot x'],
          answer: 1,
          hint: 'f(−x) = f(x) eşitliğini sağlayan hangisidir?',
          explain: 'cos(−x) = cos x olduğundan kosinüs çift fonksiyondur; diğer üçü tek fonksiyondur.'
        },
        {
          q: 'Birim çemberde II. bölgede gösterilen 150° lik açının bitim noktası P(−\\frac{\\sqrt{3}}{2}, \\frac{1}{2}) dir. Buna göre **sin 150° + cos 150°** değeri kaçtır?',
          visual: { type: 'unitCircle', title: 'Birim Çemberde 150°', deg: 150, pointLabel: 'P(−√3/2, 1/2)' },
          options: ['\\frac{1 + \\sqrt{3}}{2}', '\\frac{1 − \\sqrt{3}}{2}', '\\frac{\\sqrt{3} − 1}{2}', '−\\frac{1 + \\sqrt{3}}{2}'],
          answer: 1,
          hint: 'Birim çemberde P(cos α, sin α) dır.',
          explain: 'sin 150° = \\frac{1}{2} ve cos 150° = −\\frac{\\sqrt{3}}{2} ⇒ toplam = \\frac{1 − \\sqrt{3}}{2}.'
        },
        {
          q: 'Bir kış gözlem istasyonunda günlük sıcaklık **S(t) = 6 · sin(\\frac{π}{12}t) − 2** (°C, t saat) ile modellenmiştir. Bu modelin periyodu ve ulaşılabilecek en yüksek sıcaklık nedir?',
          options: ['12 saat ve 4 °C', '24 saat ve 4 °C', '24 saat ve 6 °C', '12 saat ve 8 °C'],
          answer: 1,
          hint: 'T = 2π / (π/12) ve Max = 6 − 2.',
          explain: 'T = \\frac{2π}{π/12} = 24 saat; en yüksek sıcaklık 6·(1) − 2 = 4 °C dir.'
        }
      ]
    }
  ]
};
