/**
 * Kar Zirvesi Matematik 3D — Vektörel (SVG) Matematik Görsel ve Diyagram Motoru (v2)
 * Çalışma ekranı ve yeni nesil / şekilli yazılı soruları için yüksek çözünürlüklü
 * çevrimdışı SVG diyagramları üretir.
 */
window.KarZirvesi = window.KarZirvesi || {};

window.KarZirvesi.Visuals = (function () {
  const wrap = (w, h, inner, label = '') =>
    `<svg class="math-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

  const library = {
    // ================= 5. SINIF =================
    'g5-cokgenler': () => wrap(580, 220, `
      <rect width="580" height="220" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Çokgenler: Kenar, Köşe, İç Açı ve Köşegen İlişkisi</text>
      <!-- Üçgen -->
      <polygon points="75,58 30,152 120,152" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
      <circle cx="75" cy="58" r="4.5" fill="#e11d48"/><circle cx="30" cy="152" r="4.5" fill="#e11d48"/><circle cx="120" cy="152" r="4.5" fill="#e11d48"/>
      <text x="75" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Üçgen (n = 3)</text>
      <text x="75" y="196" text-anchor="middle" font-size="11" fill="#475569">Köşegen: 0</text>
      <!-- Dörtgen -->
      <polygon points="170,66 260,66 248,152 158,152" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
      <line x1="170" y1="66" x2="248" y2="152" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="260" y1="66" x2="158" y2="152" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="210" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Dörtgen (n = 4)</text>
      <text x="210" y="196" text-anchor="middle" font-size="11" fill="#475569">1 köşeden: 1 | Toplam: 2</text>
      <!-- Beşgen -->
      <polygon points="355,52 408,90 388,152 322,152 302,90" fill="#bbf7d0" stroke="#059669" stroke-width="3"/>
      <line x1="355" y1="52" x2="388" y2="152" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="355" y1="52" x2="322" y2="152" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>
      <circle cx="355" cy="52" r="4.5" fill="#e11d48"/>
      <text x="355" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Beşgen (n = 5)</text>
      <text x="355" y="196" text-anchor="middle" font-size="11" fill="#475569">1 köşeden: 5−3 = 2</text>
      <!-- Altıgen -->
      <polygon points="500,52 546,78 546,128 500,154 454,128 454,78" fill="#fecdd3" stroke="#e11d48" stroke-width="3"/>
      <line x1="500" y1="52" x2="546" y2="128" stroke="#0c4a6e" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="500" y1="52" x2="500" y2="154" stroke="#0c4a6e" stroke-width="2" stroke-dasharray="5,4"/>
      <line x1="500" y1="52" x2="454" y2="128" stroke="#0c4a6e" stroke-width="2" stroke-dasharray="5,4"/>
      <circle cx="500" cy="52" r="4.5" fill="#0c4a6e"/>
      <text x="500" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Altıgen (n = 6)</text>
      <text x="500" y="196" text-anchor="middle" font-size="11" fill="#475569">1 köşeden: 6−3 = 3</text>
    `, 'Çokgenler ve köşegenler'),

    'g5-ucgenler': () => wrap(580, 224, `
      <rect width="580" height="224" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">İki Kesişen Çember ile Üçgen İnşası (Maarif Modeli)</text>
      <!-- Eşkenar -->
      <circle cx="102" cy="128" r="56" fill="rgba(56,189,248,0.14)" stroke="#0284c7" stroke-width="2.2"/>
      <circle cx="158" cy="128" r="56" fill="rgba(245,158,11,0.14)" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="102,128 158,128 130,80" fill="rgba(16,185,129,0.28)" stroke="#059669" stroke-width="3"/>
      <circle cx="102" cy="128" r="4" fill="#0f172a"/><text x="90" y="143" font-size="12" font-weight="800" fill="#0f172a">A</text>
      <circle cx="158" cy="128" r="4" fill="#0f172a"/><text x="163" y="143" font-size="12" font-weight="800" fill="#0f172a">B</text>
      <circle cx="130" cy="80" r="4" fill="#e11d48"/><text x="126" y="71" font-size="12" font-weight="800" fill="#e11d48">C</text>
      <text x="130" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">r</text>
      <text x="105" y="102" font-size="11" font-weight="800" fill="#059669">r</text>
      <text x="148" y="102" font-size="11" font-weight="800" fill="#059669">r</text>
      <text x="130" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Eşkenar Üçgen</text>
      <text x="130" y="215" text-anchor="middle" font-size="10.5" fill="#475569">|AB| = r₁ = r₂</text>
      <!-- İkizkenar -->
      <circle cx="298" cy="128" r="52" fill="rgba(56,189,248,0.14)" stroke="#0284c7" stroke-width="2.2"/>
      <circle cx="374" cy="128" r="52" fill="rgba(245,158,11,0.14)" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="298,128 374,128 336,92" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="3"/>
      <circle cx="298" cy="128" r="4" fill="#0f172a"/><circle cx="374" cy="128" r="4" fill="#0f172a"/><circle cx="336" cy="92" r="4" fill="#e11d48"/>
      <text x="336" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">İkizkenar Üçgen</text>
      <text x="336" y="215" text-anchor="middle" font-size="10.5" fill="#475569">r₁ = r₂ ≠ |AB|</text>
      <!-- Çeşitkenar -->
      <circle cx="480" cy="128" r="44" fill="rgba(56,189,248,0.14)" stroke="#0284c7" stroke-width="2.2"/>
      <circle cx="532" cy="128" r="30" fill="rgba(225,29,72,0.12)" stroke="#e11d48" stroke-width="2.2"/>
      <polygon points="480,128 532,128 515,103" fill="rgba(225,29,72,0.22)" stroke="#e11d48" stroke-width="3"/>
      <circle cx="480" cy="128" r="4" fill="#0f172a"/><circle cx="532" cy="128" r="4" fill="#0f172a"/><circle cx="515" cy="103" r="4" fill="#059669"/>
      <text x="502" y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Çeşitkenar Üçgen</text>
      <text x="502" y="215" text-anchor="middle" font-size="10.5" fill="#475569">r₁ ≠ r₂ ≠ |AB|</text>
    `, 'Kesişen çemberlerle üçgen çeşitleri'),

    'g5-dogal-sayilar': () => wrap(580, 200, `
      <rect width="580" height="200" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">9 Basamaklı Doğal Sayılarda Bölük ve Basamak Tablosu</text>
      <rect x="20" y="38" width="174" height="28" rx="6" fill="#0284c7"/><text x="107" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">MİLYONLAR BÖLÜĞÜ</text>
      <rect x="203" y="38" width="174" height="28" rx="6" fill="#059669"/><text x="290" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">BİNLER BÖLÜĞÜ</text>
      <rect x="386" y="38" width="174" height="28" rx="6" fill="#d97706"/><text x="473" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">BİRLER BÖLÜĞÜ</text>
      ${[
        {x:20, d:'4', lbl:'Yüz Mily.', c:'#e0f2fe'}, {x:78, d:'0', lbl:'On Mily.', c:'#e0f2fe'}, {x:136, d:'7', lbl:'Milyon.', c:'#e0f2fe'},
        {x:203, d:'8', lbl:'Yüz Bin.', c:'#dcfce7'}, {x:261, d:'5', lbl:'On Bin.', c:'#dcfce7'}, {x:319, d:'2', lbl:'Binler', c:'#dcfce7'},
        {x:386, d:'1', lbl:'Yüzler', c:'#fef3c7'}, {x:444, d:'9', lbl:'Onlar', c:'#fef3c7'}, {x:502, d:'6', lbl:'Birler', c:'#fef3c7'}
      ].map(b => `
        <rect x="${b.x}" y="72" width="56" height="60" rx="6" fill="${b.c}" stroke="#94a3b8" stroke-width="1.2"/>
        <text x="${b.x+28}" y="107" text-anchor="middle" font-size="24" font-weight="900" fill="#0f172a">${b.d}</text>
        <text x="${b.x+28}" y="125" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">${b.lbl}</text>
      `).join('')}
      <rect x="20" y="144" width="540" height="42" rx="8" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5"/>
      <text x="290" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">Okunuş: Dört yüz yedi milyon sekiz yüz elli iki bin yüz doksan altı</text>
      <text x="290" y="179" text-anchor="middle" font-size="11" fill="#e11d48" font-weight="700">8 rakamının Basamak Değeri = 800 000  |  Sayı Değeri = 8</text>
    `, 'Çok basamaklı doğal sayılar bölük tablosu'),

    'g5-problemler': () => wrap(580, 195, `
      <rect width="580" height="195" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Kalanlı Bölme ve Kat-Fazla Problem Modeli</text>
      <rect x="24" y="42" width="254" height="136" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="151" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0284c7">Kalanlı Bölme Bağıntısı</text>
      <text x="64" y="96" font-size="15.5" font-weight="800" fill="#0f172a">Bölünen</text>
      <line x1="152" y1="78" x2="152" y2="128" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="152" y1="103" x2="252" y2="103" stroke="#0f172a" stroke-width="2.5"/>
      <text x="164" y="96" font-size="14" font-weight="800" fill="#059669">Bölen</text>
      <text x="164" y="122" font-size="14" font-weight="800" fill="#d97706">Bölüm</text>
      <text x="74" y="126" font-size="14" font-weight="800" fill="#e11d48">Kalan</text>
      <text x="151" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">Bölünen = (Bölen × Bölüm) + Kalan</text>
      <rect x="296" y="42" width="260" height="136" rx="10" fill="#fff" stroke="#fde68a" stroke-width="1.8"/>
      <text x="426" y="64" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">Şerit (Bar) Modelleme</text>
      <text x="310" y="94" font-size="11" font-weight="700" fill="#334155">1. Grup:</text>
      <rect x="368" y="80" width="54" height="22" rx="4" fill="#38bdf8"/>
      <text x="395" y="95" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">1 kat</text>
      <text x="310" y="126" font-size="11" font-weight="700" fill="#334155">2. Grup:</text>
      <rect x="368" y="112" width="54" height="22" rx="4" fill="#38bdf8"/>
      <rect x="425" y="112" width="54" height="22" rx="4" fill="#38bdf8"/>
      <rect x="482" y="112" width="46" height="22" rx="4" fill="#f59e0b"/>
      <text x="505" y="127" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">+12</text>
      <text x="426" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">Kalan &lt; Bölen  |  En büyük kalan = Bölen − 1</text>
    `, 'Kalanlı bölme ve şerit modeli'),

    'g5-cevre-alan': () => wrap(580, 215, `
      <rect width="580" height="215" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Birim Karelerle Dikdörtgenin Çevresi ve Alanı</text>
      <g transform="translate(36, 48)">
        ${Array.from({length:3}, (_,r) => Array.from({length:6}, (_,c) =>
          `<rect x="${c*34}" y="${r*34}" width="34" height="34" fill="${(r+c)%2===0?'#bae6fd':'#7dd3fc'}" stroke="#0284c7" stroke-width="1.5"/>`
        ).join('')).join('')}
        <rect x="0" y="0" width="204" height="102" fill="none" stroke="#0c4a6e" stroke-width="3.2"/>
        <text x="102" y="-7" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">Uzun kenar = 6 br</text>
        <text x="214" y="55" font-size="12" font-weight="800" fill="#e11d48">3 br</text>
        <text x="102" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Çevre = 2·(6 + 3) = 18 br</text>
        <text x="102" y="145" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Alan = 6 × 3 = 18 br²</text>
      </g>
      <g transform="translate(335, 44)">
        ${Array.from({length:4}, (_,r) => Array.from({length:5}, (_,c) =>
          `<rect x="${c*28}" y="${r*28}" width="28" height="28" fill="${(r+c)%2===0?'#bbf7d0':'#86efac'}" stroke="#059669" stroke-width="1.5"/>`
        ).join('')).join('')}
        <rect x="0" y="0" width="140" height="112" fill="none" stroke="#065f46" stroke-width="3.2"/>
        <text x="70" y="-6" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">5 br</text>
        <text x="150" y="60" font-size="12" font-weight="800" fill="#065f46">4 br</text>
        <text x="70" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Çevre = 2·(5 + 4) = 18 br</text>
        <text x="70" y="153" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Alan = 5 × 4 = 20 br² (Daha Büyük!)</text>
      </g>
    `, 'Dikdörtgen çevre ve alan karşılaştırması'),

    // ================= 6. SINIF =================
    'g6-ondalik-basamak': () => wrap(580, 205, `
      <rect width="580" height="205" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Ondalık Gösterim Basamak Değerleri ve Çözümleme (42,735)</text>
      ${[
        {x:24, d:'4', lbl:'Onlar', val:'40', c:'#bae6fd'},
        {x:112, d:'2', lbl:'Birler', val:'2', c:'#bae6fd'},
        {x:200, d:',', lbl:'Virgül', val:'Tam | Kesir', c:'#fef3c7', comma:true},
        {x:286, d:'7', lbl:'Onda Birler', val:'7/10 = 0,7', c:'#bbf7d0'},
        {x:380, d:'3', lbl:'Yüzde Birler', val:'3/100 = 0,03', c:'#bbf7d0'},
        {x:474, d:'5', lbl:'Binde Birler', val:'5/1000 = 0,005', c:'#bbf7d0'}
      ].map(b => `
        <rect x="${b.x}" y="42" width="${b.comma?78:84}" height="94" rx="8" fill="${b.c}" stroke="#64748b" stroke-width="1.4"/>
        <text x="${b.x+(b.comma?39:42)}" y="85" text-anchor="middle" font-size="28" font-weight="900" fill="${b.comma?'#d97706':'#0f172a'}">${b.d}</text>
        <text x="${b.x+(b.comma?39:42)}" y="108" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">${b.lbl}</text>
        <text x="${b.x+(b.comma?39:42)}" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0c4a6e">${b.val}</text>
      `).join('')}
      <rect x="24" y="150" width="534" height="38" rx="8" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5"/>
      <text x="291" y="174" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Çözümleme: (4 · 10) + (2 · 1) + (7 · 0,1) + (3 · 0,01) + (5 · 0,001)</text>
    `, 'Ondalık gösterim basamak tablosu'),

    'g6-kesir-bolme': () => wrap(580, 198, `
      <rect width="580" height="198" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Kesir ve Bölme İlişkisi: a / b = a ÷ b</text>
      <rect x="24" y="42" width="256" height="138" rx="10" fill="#fff" stroke="#7dd3fc" stroke-width="2"/>
      <text x="152" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">Sonlu Ondalık Gösterim</text>
      <text x="152" y="104" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a">3 / 4 = 3 ÷ 4 = 0,75</text>
      <text x="152" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">Genişletme: (3·25)/(4·25) = 75/100</text>
      <text x="152" y="158" text-anchor="middle" font-size="11" fill="#475569">Paydada sadece 2 ve 5 çarpanı → Sonlu!</text>
      <rect x="300" y="42" width="256" height="138" rx="10" fill="#fff" stroke="#fca5a5" stroke-width="2"/>
      <text x="428" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#e11d48">Devirli Ondalık Gösterim</text>
      <text x="428" y="104" text-anchor="middle" font-size="21" font-weight="900" fill="#0f172a">5 / 3 = 1,666... = 1,6̄</text>
      <text x="428" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">Tekrar eden rakamın üstüne çizgi konur!</text>
      <text x="428" y="158" text-anchor="middle" font-size="11" fill="#475569">1/3 = 0,3̄  |  1/6 = 0,16̄  |  1/9 = 0,1̄</text>
    `, 'Kesir ve bölme ilişkisi'),

    'g6-kesir-yuzde-prob': () => wrap(580, 198, `
      <rect width="580" height="198" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Kesir — Ondalık — Yüzde Eşdeğerlik Şeridi</text>
      <rect x="30" y="48" width="520" height="34" rx="8" fill="#e2e8f0" stroke="#94a3b8"/>
      <rect x="30" y="48" width="130" height="34" rx="8" fill="#0284c7"/>
      <rect x="160" y="48" width="130" height="34" fill="#0ea5e9"/>
      <rect x="290" y="48" width="130" height="34" fill="#38bdf8"/>
      <text x="95" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">1/4 = 0,25 = %25</text>
      <text x="225" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">2/4 = 0,50 = %50</text>
      <text x="355" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">3/4 = 0,75 = %75</text>
      <text x="485" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">4/4 = %100</text>
      <rect x="30" y="100" width="250" height="80" rx="10" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <text x="155" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">İndirim &amp; Zam Kısa Yolu</text>
      <text x="155" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">%20 indirim → %80 ödenir</text>
      <text x="155" y="166" text-anchor="middle" font-size="11.5" fill="#475569">%15 zam → %115 ödenir</text>
      <rect x="300" y="100" width="250" height="80" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
      <text x="425" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">Kesirle Bölme Kuralı</text>
      <text x="425" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1. kesir aynen × 2. kesir ters</text>
      <text x="425" y="166" text-anchor="middle" font-size="11.5" fill="#475569">(3/4) ÷ (1/8) = (3/4) × 8 = 6</text>
    `, 'Kesir ondalık yüzde ilişkisi'),

    'g6-uzunluk': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Uzunluk Ölçme Merdiveni (Her Basamak ×10 / ÷10)</text>
      ${['km','hm','dam','m','dm','cm','mm'].map((u, i) => `
        <rect x="${44 + i*70}" y="${38 + i*20}" width="68" height="24" rx="5" fill="${i===3?'#0284c7':'#38bdf8'}" stroke="#0c4a6e" stroke-width="1.4"/>
        <text x="${78 + i*70}" y="${54 + i*20}" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${u}</text>
      `).join('')}
      <path d="M 390 48 L 525 130" stroke="#059669" stroke-width="3" fill="none"/>
      <polygon points="528,132 516,131 522,121" fill="#059669"/>
      <text x="470" y="74" font-size="12" font-weight="800" fill="#059669">Aşağı inerken</text>
      <text x="470" y="90" font-size="12" font-weight="800" fill="#059669">her basamak ×10</text>
      <path d="M 218 178 L 82 98" stroke="#e11d48" stroke-width="3" fill="none"/>
      <polygon points="79,96 91,97 85,107" fill="#e11d48"/>
      <text x="38" y="156" font-size="12" font-weight="800" fill="#e11d48">Yukarı çıkarken</text>
      <text x="38" y="172" font-size="12" font-weight="800" fill="#e11d48">her basamak ÷10</text>
      <text x="290" y="206" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">1 km = 1000 m  |  1 m = 100 cm = 1000 mm  |  1 cm = 10 mm</text>
    `, 'Uzunluk ölçme birimleri merdiveni'),

    'g6-veri-olasilik': () => wrap(580, 204, `
      <rect width="580" height="204" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Sütun Grafiği, Aritmetik Ortalama ve Deneysel Olasılık</text>
      <line x1="55" y1="160" x2="265" y2="160" stroke="#334155" stroke-width="2"/>
      <line x1="55" y1="48" x2="55" y2="160" stroke="#334155" stroke-width="2"/>
      <rect x="78" y="90" width="34" height="70" rx="4" fill="#0284c7"/><text x="95" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">14</text><text x="95" y="176" text-anchor="middle" font-size="10.5" font-weight="700">Kayak</text>
      <rect x="140" y="70" width="34" height="90" rx="4" fill="#059669"/><text x="157" y="63" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">18</text><text x="157" y="176" text-anchor="middle" font-size="10.5" font-weight="700">Kızak</text>
      <rect x="202" y="110" width="34" height="50" rx="4" fill="#f59e0b"/><text x="219" y="103" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">10</text><text x="219" y="176" text-anchor="middle" font-size="10.5" font-weight="700">Paten</text>
      <rect x="292" y="46" width="264" height="138" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
      <text x="424" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">Özet İstatistik ve Tahmin</text>
      <text x="424" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Ortalama = (14 + 18 + 10) ÷ 3 = 14</text>
      <text x="424" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Açıklık = 18 − 10 = 8</text>
      <line x1="312" y1="132" x2="536" y2="132" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="424" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Gözleme Dayalı Olasılık:</text>
      <text x="424" y="171" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">P = İstenen Gözlem / Toplam Deney</text>
    `, 'Sütun grafiği ve gözleme dayalı olasılık'),

    // ================= 7. SINIF =================
    'g7-rasyonel-prob': () => wrap(580, 200, `
      <rect width="580" height="200" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Rasyonel Sayılar: Sayı Doğrusu ve İşlem Kuralları</text>
      <line x1="36" y1="78" x2="544" y2="78" stroke="#0f172a" stroke-width="2.5"/>
      ${[-2,-1,0,1,2].map((n,i) => {
        const x = 86 + i*102;
        return `<line x1="${x}" y1="68" x2="${x}" y2="88" stroke="#0f172a" stroke-width="2.5"/><text x="${x}" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${n}</text>`;
      }).join('')}
      <circle cx="137" cy="78" r="6" fill="#e11d48"/><text x="137" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">−3/2</text>
      <circle cx="366" cy="78" r="6" fill="#059669"/><text x="366" y="59" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">+3/4</text>
      <rect x="24" y="122" width="170" height="62" rx="8" fill="#fff" stroke="#bae6fd" stroke-width="1.6"/>
      <text x="109" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">İşaret Kuralı</text>
      <text x="109" y="166" text-anchor="middle" font-size="10.8" font-weight="700" fill="#334155">(−)·(−) = +  |  (−)·(+) = −</text>
      <rect x="205" y="122" width="170" height="62" rx="8" fill="#fff" stroke="#86efac" stroke-width="1.6"/>
      <text x="290" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Kuvvetler</text>
      <text x="290" y="166" text-anchor="middle" font-size="10.4" font-weight="700" fill="#334155">(−1/2)²=+1/4 | (−1/2)³=−1/8</text>
      <rect x="386" y="122" width="170" height="62" rx="8" fill="#fff" stroke="#fcd34d" stroke-width="1.6"/>
      <text x="471" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">İşlem Önceliği</text>
      <text x="471" y="166" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">Üs → Parantez → ×÷ → +−</text>
    `, 'Rasyonel sayılar sayı doğrusu ve kurallar'),

    'g7-es-kupler': () => {
      const isoCube = (gx, gy, gz, ox=108, oy=140, s=22) => {
        const x = ox + (gx - gy) * s * 0.866;
        const y = oy + (gx + gy) * s * 0.5 - gz * s;
        const dx = s * 0.866, dy = s * 0.5;
        return `
          <polygon points="${x},${y-s} ${x+dx},${y-dy} ${x},${y} ${x-dx},${y-dy}" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="1.4"/>
          <polygon points="${x-dx},${y-dy} ${x},${y} ${x},${y+s} ${x-dx},${y+dy}" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.4"/>
          <polygon points="${x+dx},${y-dy} ${x},${y} ${x},${y+s} ${x+dx},${y+dy}" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.4"/>
        `;
      };
      const cubes = [[0,0,0],[0,0,1],[0,0,2],[1,0,0],[1,0,1],[2,0,0],[0,1,0]];
      return wrap(580, 208, `
        <rect width="580" height="208" rx="14" fill="#f0f9ff"/>
        <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Eş Küplerden Oluşan Yapı ve 2B Görünümleri (7 Birim Küp)</text>
        ${cubes.map(c => isoCube(c[0], c[1], c[2], 108, 138, 22)).join('')}
        <text x="115" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">3B İzometrik Yapı</text>
        <g transform="translate(238, 62)">
          <rect x="0" y="0" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <rect x="0" y="26" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <rect x="0" y="52" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <rect x="26" y="26" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <rect x="26" y="52" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <rect x="52" y="52" width="26" height="26" fill="#0284c7" stroke="#fff" stroke-width="2"/>
          <text x="39" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Önden</text>
        </g>
        <g transform="translate(355, 76)">
          <rect x="0" y="0" width="28" height="28" fill="#059669" stroke="#fff" stroke-width="2"/><text x="14" y="19" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">3</text>
          <rect x="28" y="0" width="28" height="28" fill="#059669" stroke="#fff" stroke-width="2"/><text x="42" y="19" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">2</text>
          <rect x="56" y="0" width="28" height="28" fill="#059669" stroke="#fff" stroke-width="2"/><text x="70" y="19" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">1</text>
          <rect x="0" y="28" width="28" height="28" fill="#059669" stroke="#fff" stroke-width="2"/><text x="14" y="47" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">1</text>
          <text x="42" y="88" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Üstten (Kat Planı)</text>
          <text x="42" y="104" text-anchor="middle" font-size="10.5" fill="#059669" font-weight="700">3+2+1+1 = 7 küp</text>
        </g>
        <g transform="translate(480, 62)">
          <rect x="0" y="0" width="26" height="26" fill="#d97706" stroke="#fff" stroke-width="2"/>
          <rect x="0" y="26" width="26" height="26" fill="#d97706" stroke="#fff" stroke-width="2"/>
          <rect x="0" y="52" width="26" height="26" fill="#d97706" stroke="#fff" stroke-width="2"/>
          <rect x="26" y="52" width="26" height="26" fill="#d97706" stroke="#fff" stroke-width="2"/>
          <text x="26" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Sağdan</text>
        </g>
      `, 'Eş küpler ve görünümler');
    },

    'g7-prizma-yuzey': () => wrap(580, 212, `
      <rect width="580" height="212" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Dikdörtgenler Prizmasının Açınımı ve Yüzey Alanı</text>
      <polygon points="48,88 154,88 154,154 48,154" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="2"/>
      <polygon points="48,88 86,56 192,56 154,88" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2"/>
      <polygon points="154,88 192,56 192,122 154,154" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2"/>
      <text x="101" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">a = 6 cm</text>
      <text x="182" y="150" font-size="12" font-weight="800" fill="#059669">b = 4 cm</text>
      <text x="24" y="124" font-size="12" font-weight="800" fill="#e11d48">c=3</text>
      <g transform="translate(256, 42)">
        <rect x="44" y="0" width="70" height="36" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.8"/><text x="79" y="22" text-anchor="middle" font-size="11" font-weight="800">a·b</text>
        <rect x="0" y="36" width="44" height="44" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.8"/><text x="22" y="62" text-anchor="middle" font-size="11" font-weight="800">b·c</text>
        <rect x="44" y="36" width="70" height="44" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="1.8"/><text x="79" y="62" text-anchor="middle" font-size="11" font-weight="800">a·c</text>
        <rect x="114" y="36" width="44" height="44" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.8"/><text x="136" y="62" text-anchor="middle" font-size="11" font-weight="800">b·c</text>
        <rect x="158" y="36" width="70" height="44" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="1.8"/><text x="193" y="62" text-anchor="middle" font-size="11" font-weight="800">a·c</text>
        <rect x="44" y="80" width="70" height="36" fill="#bae6fd" stroke="#0c4a6e" stroke-width="1.8"/><text x="79" y="102" text-anchor="middle" font-size="11" font-weight="800">a·b</text>
      </g>
      <rect x="242" y="170" width="314" height="30" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
      <text x="399" y="190" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">Yüzey Alanı = 2 · (a·b + a·c + b·c) = 108 cm²</text>
    `, 'Dikdörtgenler prizması yüzey alanı'),

    'g7-prizma-hacim': () => wrap(580, 212, `
      <rect width="580" height="212" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Prizma Hacmi (V = a · b · c) ve Hacim—Sıvı Birimleri</text>
      <polygon points="36,92 158,92 158,156 36,156" fill="#6ee7b7" stroke="#065f46" stroke-width="2"/>
      <polygon points="36,92 80,58 202,58 158,92" fill="#a7f3d0" stroke="#065f46" stroke-width="2"/>
      <polygon points="158,92 202,58 202,122 158,156" fill="#10b981" stroke="#065f46" stroke-width="2"/>
      <text x="97" y="128" text-anchor="middle" font-size="13" font-weight="900" fill="#064e3b">V = a · b · c</text>
      <text x="97" y="178" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Taban Alanı × Yükseklik</text>
      ${[
        {u:'m³', y:44, x:250, extra:'1 m³ = 1000 L'},
        {u:'dm³', y:82, x:310, extra:'= 1 Litre (L)', hl:true},
        {u:'cm³', y:120, x:370, extra:'= 1 mL', hl:true},
        {u:'mm³', y:158, x:430, extra:'1 cm³ = 1000 mm³'}
      ].map(s => `
        <rect x="${s.x}" y="${s.y}" width="66" height="28" rx="6" fill="${s.hl?'#0284c7':'#38bdf8'}" stroke="#0c4a6e" stroke-width="1.5"/>
        <text x="${s.x+33}" y="${s.y+19}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#fff">${s.u}</text>
        <text x="${s.x+74}" y="${s.y+18}" font-size="11" font-weight="800" fill="#0f172a">${s.extra}</text>
      `).join('')}
      <text x="380" y="203" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Aşağı ×1000  |  Yukarı ÷1000</text>
    `, 'Prizma hacmi ve hacim birimleri'),

    'g7-istatistik': () => wrap(580, 204, `
      <rect width="580" height="204" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">İstatistiksel Yorum: Doğru Grafik vs Yanıltıcı Kesik Eksen</text>
      <rect x="24" y="40" width="256" height="150" rx="10" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <text x="152" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">✓ Eksen 0'dan Başlar (Gerçekçi)</text>
      <line x1="62" y1="156" x2="246" y2="156" stroke="#334155" stroke-width="2"/>
      <line x1="62" y1="74" x2="62" y2="156" stroke="#334155" stroke-width="2"/>
      <text x="52" y="158" text-anchor="end" font-size="10">0</text><text x="52" y="82" text-anchor="end" font-size="10">100</text>
      <rect x="94" y="85" width="42" height="71" fill="#059669"/><text x="115" y="80" text-anchor="middle" font-size="10.5" font-weight="800">90</text><text x="115" y="170" text-anchor="middle" font-size="10.5">A</text>
      <rect x="172" y="80" width="42" height="76" fill="#0284c7"/><text x="193" y="75" text-anchor="middle" font-size="10.5" font-weight="800">95</text><text x="193" y="170" text-anchor="middle" font-size="10.5">B</text>
      <rect x="300" y="40" width="256" height="150" rx="10" fill="#fff" stroke="#fda4af" stroke-width="2"/>
      <text x="428" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">✕ Eksen 88'den Başlar (Yanıltıcı!)</text>
      <line x1="338" y1="156" x2="522" y2="156" stroke="#334155" stroke-width="2"/>
      <line x1="338" y1="74" x2="338" y2="156" stroke="#334155" stroke-width="2"/>
      <text x="330" y="158" text-anchor="end" font-size="10" fill="#e11d48" font-weight="800">88</text><text x="330" y="82" text-anchor="end" font-size="10">96</text>
      <rect x="370" y="136" width="42" height="20" fill="#fb7185"/><text x="391" y="132" text-anchor="middle" font-size="10.5" font-weight="800">90</text><text x="391" y="170" text-anchor="middle" font-size="10.5">A</text>
      <rect x="448" y="84" width="42" height="72" fill="#e11d48"/><text x="469" y="80" text-anchor="middle" font-size="10.5" font-weight="800">95</text><text x="469" y="170" text-anchor="middle" font-size="10.5">B</text>
      <text x="428" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#e11d48">B sanki 3,5 kat büyükmüş gibi görünür!</text>
    `, 'Yanıltıcı grafik karşılaştırması'),

    // ================= 8. SINIF =================
    'g8-karekok-tahmin': () => wrap(580, 212, `
      <rect width="580" height="212" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Kareköklü Tahmin ve Gerçek Sayılar (ℝ = ℚ ∪ 𝕀)</text>
      <line x1="34" y1="68" x2="296" y2="68" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="70" cy="68" r="5" fill="#0284c7"/><text x="70" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">√36 = 6</text>
      <circle cx="262" cy="68" r="5" fill="#0284c7"/><text x="262" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">√49 = 7</text>
      <circle cx="206" cy="68" r="7" fill="#e11d48"/><text x="206" y="92" text-anchor="middle" font-size="13" font-weight="900" fill="#e11d48">√45</text>
      <text x="166" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">49 − 45 = 4 (7'ye daha yakın!)</text>
      <rect x="28" y="130" width="272" height="64" rx="8" fill="#fff" stroke="#bae6fd" stroke-width="1.6"/>
      <text x="164" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">Ondalık Karekök Kuralı</text>
      <text x="164" y="177" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">√1,44 = √(144/100) = 12/10 = 1,2</text>
      <rect x="320" y="40" width="236" height="154" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="438" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">Gerçek Sayılar (ℝ)</text>
      <rect x="332" y="68" width="120" height="116" rx="10" fill="#bbf7d0" stroke="#059669" stroke-width="1.8"/>
      <text x="392" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Rasyonel (ℚ)</text>
      <text x="392" y="106" text-anchor="middle" font-size="10.5" fill="#0f172a">Tam (ℤ): −3, 0, 5</text>
      <text x="392" y="124" text-anchor="middle" font-size="10.5" fill="#0f172a">Kesir: 3/4, 0,7</text>
      <text x="392" y="142" text-anchor="middle" font-size="10.5" fill="#0f172a">Devirli: 0,3̄</text>
      <text x="392" y="160" text-anchor="middle" font-size="10.5" fill="#0f172a">Tam kare: √25</text>
      <rect x="460" y="68" width="84" height="116" rx="10" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/>
      <text x="502" y="86" text-anchor="middle" font-size="11" font-weight="800" fill="#9f1239">İrrasyonel</text>
      <text x="502" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">π</text>
      <text x="502" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">√2, √3</text>
      <text x="502" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">√10</text>
    `, 'Kareköklü tahmin ve gerçek sayılar şeması'),

    'g8-karekok-islem': () => wrap(580, 202, `
      <rect width="580" height="202" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Kareköklü İfadelerde Dört İşlem Formül Panosu</text>
      <rect x="24" y="42" width="256" height="68" rx="10" fill="#fff" stroke="#38bdf8" stroke-width="2"/>
      <text x="152" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">Çarpma ve Bölme</text>
      <text x="152" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">a√b · c√d = (a·c)√(b·d)</text>
      <rect x="300" y="42" width="256" height="68" rx="10" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <text x="428" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">Toplama ve Çıkarma</text>
      <text x="428" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">a√c ± b√c = (a ± b)√c</text>
      <rect x="24" y="122" width="256" height="66" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="2"/>
      <text x="152" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#d97706">Doğal Sayı Yapan Çarpan</text>
      <text x="152" y="168" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">√18 = 3√2  →  3√2 · √2 = 6 ∈ ℕ</text>
      <rect x="300" y="122" width="256" height="66" rx="10" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>
      <text x="428" y="144" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">⚠ Yazılıda Dikkat!</text>
      <text x="428" y="168" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9f1239">√9 + √16 = 3 + 4 = 7  (≠ √25)</text>
    `, 'Kareköklü ifadelerde dört işlem'),

    'g8-veri-analizi': () => wrap(580, 208, `
      <rect width="580" height="208" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Daire Grafiği (360°) ↔ Sütun Grafiği Dönüşümü</text>
      <g transform="translate(128, 120)">
        <path d="M0,0 L0,-66 A66,66 0 0,1 57.1,33 Z" fill="#0284c7" stroke="#fff" stroke-width="2"/>
        <path d="M0,0 L57.1,33 A66,66 0 0,1 -33,57.1 Z" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
        <path d="M0,0 L-33,57.1 A66,66 0 0,1 0,-66 Z" fill="#059669" stroke="#fff" stroke-width="2"/>
        <text x="24" y="-12" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">120°</text>
        <text x="12" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">90°</text>
        <text x="-30" y="4" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">150°</text>
      </g>
      <text x="228" y="124" font-size="22" font-weight="900" fill="#0284c7">↔</text>
      <rect x="266" y="44" width="288" height="148" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="2"/>
      <text x="410" y="66" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">Toplam 72 Sporcu İçin Dağılım</text>
      <text x="410" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="#e11d48">360° ÷ 72 = 5° (Her 1 sporcu = 5°)</text>
      <rect x="286" y="104" width="248" height="22" rx="4" fill="#e0f2fe"/><text x="410" y="119" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284c7">Kayak (120°): 120 ÷ 5 = 24 sporcu</text>
      <rect x="286" y="131" width="248" height="22" rx="4" fill="#fef3c7"/><text x="410" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Kızak (90°): 90 ÷ 5 = 18 sporcu</text>
      <rect x="286" y="158" width="248" height="22" rx="4" fill="#dcfce7"/><text x="410" y="173" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Paten (150°): 150 ÷ 5 = 30 sporcu</text>
    `, 'Daire ve sütun grafiği dönüşümü'),

    'g8-olasilik': () => wrap(580, 198, `
      <rect width="580" height="198" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Olasılık Ölçeği (0 ≤ P(A) ≤ 1) ve Basit Olaylar</text>
      <line x1="54" y1="78" x2="526" y2="78" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <circle cx="54" cy="78" r="9" fill="#e11d48"/><text x="54" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">0</text><text x="54" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">İmkansız</text>
      <circle cx="290" cy="78" r="9" fill="#f59e0b"/><text x="290" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#d97706">1/2 (%50)</text><text x="290" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Eşit Şans</text>
      <circle cx="526" cy="78" r="9" fill="#059669"/><text x="526" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">1</text><text x="526" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">Kesin Olay</text>
      <rect x="36" y="122" width="508" height="60" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="290" y="146" text-anchor="middle" font-size="13" font-weight="900" fill="#0c4a6e">P(A) = İstenen Durum Sayısı / Tüm Olası Durumların Sayısı</text>
      <text x="290" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">P(A) + P(A') = 1   |   Eşit şanslı n çıktıda her biri = 1/n</text>
    `, 'Olasılık ölçeği ve formülü'),

    'g8-cebir': () => wrap(580, 198, `
      <rect width="580" height="198" rx="14" fill="#f0f9ff"/>
      <text x="290" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Cebirsel İfadenin Parçaları: 5x² − 3xy + 7</text>
      <rect x="125" y="42" width="330" height="52" rx="10" fill="#fff" stroke="#0284c7" stroke-width="2"/>
      <text x="190" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#0284c7">5x²</text>
      <text x="290" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#e11d48">− 3xy</text>
      <text x="390" y="76" text-anchor="middle" font-size="24" font-weight="900" fill="#059669">+ 7</text>
      <rect x="24" y="114" width="124" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
      <text x="86" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">Terim Sayısı</text>
      <text x="86" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">3 terimli</text>
      <rect x="158" y="114" width="128" height="66" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
      <text x="222" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">Katsayılar</text>
      <text x="222" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">5, −3, +7</text>
      <rect x="296" y="114" width="124" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
      <text x="358" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">Değişkenler</text>
      <text x="358" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">x ve y</text>
      <rect x="430" y="114" width="126" height="66" rx="8" fill="#dcfce7" stroke="#059669"/>
      <text x="493" y="136" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Sabit Terim</text>
      <text x="493" y="160" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">+7</text>
    `, 'Cebirsel ifade parçaları'),

    // ================= 9. SINIF (MAARİF MODELİ) =================
    'g9-sayi-kumeleri': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Gerçek Sayı Kümeleri (ℝ = ℚ ∪ 𝕀) ve Aralık Gösterimi</text>
      <!-- İç içe kümeler -->
      <rect x="20" y="38" width="292" height="162" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
      <text x="34" y="56" font-size="12" font-weight="900" fill="#0369a1">ℝ (Gerçek Sayılar)</text>
      <rect x="30" y="64" width="176" height="126" rx="11" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
      <text x="40" y="81" font-size="11.5" font-weight="900" fill="#047857">ℚ (Rasyonel: −3/4, 0,3̄)</text>
      <rect x="40" y="89" width="150" height="92" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="50" y="106" font-size="11" font-weight="900" fill="#b45309">ℤ (Tam: ..., −2, −1)</text>
      <rect x="52" y="114" width="124" height="58" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/>
      <text x="114" y="135" text-anchor="middle" font-size="11.5" font-weight="900" fill="#be123c">ℕ (Doğal Sayılar)</text>
      <text x="114" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">0, 1, 2, 3, ...</text>
      <rect x="214" y="64" width="88" height="126" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
      <text x="258" y="86" text-anchor="middle" font-size="12" font-weight="900" fill="#6d28d9">𝕀 (İrrasyonel)</text>
      <text x="258" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#4c1d95">√2, −√5</text>
      <text x="258" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#4c1d95">π, e</text>
      <text x="258" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">ℚ ∩ 𝕀 = ∅</text>
      <!-- Aralık gösterimi -->
      <rect x="326" y="38" width="234" height="162" rx="12" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="443" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">Gerçek Sayı Aralıkları</text>
      <line x1="344" y1="92" x2="542" y2="92" stroke="#334155" stroke-width="2"/>
      <line x1="382" y1="92" x2="504" y2="92" stroke="#0284c7" stroke-width="5"/>
      <circle cx="382" cy="92" r="5.5" fill="#0284c7"/><circle cx="504" cy="92" r="5.5" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>
      <text x="382" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">−2</text>
      <text x="504" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">5</text>
      <text x="443" y="79" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">[−2, 5)  ⇒  −2 ≤ x &lt; 5</text>
      <text x="443" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">● Köşeli [ ] : Uç nokta DAHİL</text>
      <text x="443" y="162" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">○ Yuvarlak ( ) : Uç nokta HARİÇ</text>
      <text x="443" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">İki gerçek sayı arası sonsuz sayı içerir</text>
    `, 'Gerçek sayı kümeleri ve aralıklar'),

    'g9-islem-ozellikleri': () => wrap(580, 206, `
      <rect width="580" height="206" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Gerçek Sayılarda İşlem Özellikleri ve Cebirsel Analoji</text>
      <rect x="20" y="38" width="174" height="150" rx="10" fill="#fff" stroke="#7dd3fc" stroke-width="1.8"/>
      <text x="107" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">Temel Özellikler</text>
      <text x="32" y="83" font-size="11" font-weight="700" fill="#0f172a">• Değişme: a+b = b+a</text>
      <text x="32" y="104" font-size="11" font-weight="700" fill="#0f172a">• Birleşme: (a·b)·c = a·(b·c)</text>
      <text x="32" y="125" font-size="11" font-weight="700" fill="#0f172a">• Etkisiz: a+0=a | a·1=a</text>
      <text x="32" y="146" font-size="11" font-weight="700" fill="#0f172a">• Ters: a+(−a)=0 | a·(1/a)=1</text>
      <text x="32" y="169" font-size="10.5" font-weight="800" fill="#e11d48">• 0’ın çarpmaya göre tersi YOK</text>
      <rect x="204" y="38" width="174" height="150" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="291" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">Dağılma → Alan Modeli</text>
      <rect x="224" y="72" width="76" height="58" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <rect x="300" y="72" width="54" height="58" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>
      <text x="262" y="105" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0c4a6e">a·b</text>
      <text x="327" y="105" text-anchor="middle" font-size="12.5" font-weight="900" fill="#065f46">a·c</text>
      <text x="216" y="104" text-anchor="end" font-size="11" font-weight="800" fill="#0f172a">a</text>
      <text x="262" y="145" text-anchor="middle" font-size="11" font-weight="800">b</text>
      <text x="327" y="145" text-anchor="middle" font-size="11" font-weight="800">c</text>
      <text x="291" y="172" text-anchor="middle" font-size="11.5" font-weight="900" fill="#059669">a·(b + c) = a·b + a·c</text>
      <rect x="388" y="38" width="172" height="150" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="474" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">Cebirsel Özdeşlikler</text>
      <text x="474" y="88" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">(a+b)² = a² + 2ab + b²</text>
      <text x="474" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">(a−b)² = a² − 2ab + b²</text>
      <text x="474" y="140" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">a² − b² = (a−b)(a+b)</text>
      <text x="474" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Örnek: 99² = (100−1)² = 9801</text>
    `, 'Gerçek sayıların işlem özellikleri'),

    'g9-dogrusal-fonksiyon': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Doğrusal Referans f(x) = x ve g(x) = a·f(x − r) + k Dönüşümleri</text>
      <!-- Koordinat düzlemi -->
      <rect x="24" y="36" width="248" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.6"/>
      <line x1="42" y1="126" x2="254" y2="126" stroke="#334155" stroke-width="1.8"/>
      <line x1="148" y1="46" x2="148" y2="194" stroke="#334155" stroke-width="1.8"/>
      <text x="256" y="130" font-size="11" font-weight="800" fill="#334155">x</text>
      <text x="154" y="54" font-size="11" font-weight="800" fill="#334155">y</text>
      <!-- f(x)=x -->
      <line x1="86" y1="188" x2="210" y2="64" stroke="#94a3b8" stroke-width="2.4" stroke-dasharray="6,4"/>
      <text x="214" y="70" font-size="10.5" font-weight="800" fill="#64748b">f(x)=x</text>
      <!-- g(x)=2x-2 -->
      <line x1="120" y1="194" x2="196" y2="48" stroke="#0284c7" stroke-width="3"/>
      <circle cx="172" cy="126" r="4.5" fill="#e11d48"/><text x="180" y="140" font-size="10.5" font-weight="900" fill="#e11d48">Sıfırı (1,0)</text>
      <circle cx="148" cy="164" r="4.5" fill="#059669"/><text x="104" y="168" font-size="10.5" font-weight="900" fill="#059669">(0,−2)</text>
      <text x="198" y="56" font-size="11" font-weight="900" fill="#0284c7">g(x)=2x−2</text>
      <!-- Nitel özellikler kutusu -->
      <rect x="288" y="36" width="272" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="424" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0c4a6e">Doğrusal Fonksiyonun Nitel Özellikleri</text>
      <text x="302" y="82" font-size="11.5" font-weight="800" fill="#0284c7">• Eğim (a): a &gt; 0 → Artan | a &lt; 0 → Azalan</text>
      <text x="302" y="104" font-size="11.5" font-weight="800" fill="#e11d48">• Fonksiyonun Sıfırı: ax + b = 0 ⇒ x = −b/a</text>
      <text x="302" y="126" font-size="11.5" font-weight="800" fill="#059669">• İşaret: Sıfırın bir yanında (+), diğerinde (−)</text>
      <text x="302" y="148" font-size="11.5" font-weight="800" fill="#b45309">• Öteleme: f(x−r) sağa r br | +k yukarı k br</text>
      <text x="302" y="172" font-size="11.5" font-weight="800" fill="#475569">• Tanım Kümesi: ℝ · Görüntü Kümesi: ℝ (a≠0)</text>
      <text x="302" y="192" font-size="11" font-weight="800" fill="#0f172a">• Her doğrusal fonksiyon (a≠0) bire birdir!</text>
    `, 'Doğrusal fonksiyon grafiği ve nitel özellikleri'),

    'g9-mutlak-deger': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Mutlak Değer Fonksiyonu: m(x) = ±|ax + b| + c (V Grafiği)</text>
      <rect x="24" y="36" width="248" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.6"/>
      <line x1="40" y1="154" x2="256" y2="154" stroke="#334155" stroke-width="1.8"/>
      <line x1="114" y1="46" x2="114" y2="194" stroke="#334155" stroke-width="1.8"/>
      <!-- m(x) = |x-2| - 1 -->
      <polyline points="56,64 162,174 246,86" fill="none" stroke="#e11d48" stroke-width="3.2"/>
      <line x1="162" y1="50" x2="162" y2="188" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,4"/>
      <circle cx="162" cy="174" r="5" fill="#0284c7"/>
      <text x="162" y="192" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0284c7">Kırılma (2, −1)</text>
      <circle cx="143" cy="154" r="4" fill="#059669"/><circle cx="181" cy="154" r="4" fill="#059669"/>
      <text x="210" y="76" font-size="11" font-weight="900" fill="#e11d48">|x−2|−1</text>
      <text x="162" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#64748b">Simetri x=2</text>
      <!-- Özellikler -->
      <rect x="288" y="36" width="272" height="168" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="424" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#be123c">Kritik Nokta ve Nitel Özellikler</text>
      <text x="302" y="84" font-size="11.5" font-weight="800" fill="#0f172a">• Kritik nokta: ax + b = 0 ⇒ x₀ = −b/a</text>
      <text x="302" y="108" font-size="11.5" font-weight="800" fill="#0284c7">• (+)|ax+b|+c → Kollar YUKARI · En küçük = c</text>
      <text x="302" y="132" font-size="11.5" font-weight="800" fill="#e11d48">• (−)|ax+b|+c → Kollar AŞAĞI · En büyük = c</text>
      <text x="302" y="156" font-size="11.5" font-weight="800" fill="#059669">• Görüntü: [c, ∞) veya (−∞, c]</text>
      <text x="302" y="182" font-size="11" font-weight="800" fill="#b45309">• Simetri ekseni x = x₀ doğrusudur (Bire bir DEĞİL!)</text>
    `, 'Mutlak değer fonksiyonu grafiği'),

    'g9-dogrusal-prob': () => wrap(580, 206, `
      <rect width="580" height="206" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Doğrusal Modelleme, Tarife Karşılaştırma ve Eşitsizlikler</text>
      <rect x="24" y="38" width="252" height="152" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <line x1="52" y1="164" x2="256" y2="164" stroke="#334155" stroke-width="1.8"/>
      <line x1="52" y1="52" x2="52" y2="164" stroke="#334155" stroke-width="1.8"/>
      <line x1="52" y1="142" x2="242" y2="66" stroke="#0284c7" stroke-width="2.8"/>
      <line x1="52" y1="114" x2="242" y2="86" stroke="#e11d48" stroke-width="2.8"/>
      <circle cx="156" cy="99" r="5" fill="#059669"/>
      <line x1="156" y1="99" x2="156" y2="164" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="156" y="178" text-anchor="middle" font-size="10.5" font-weight="900" fill="#059669">Eşitlenme (x₀)</text>
      <text x="218" y="64" font-size="10.5" font-weight="800" fill="#0284c7">A Paketi</text>
      <text x="218" y="102" font-size="10.5" font-weight="800" fill="#e11d48">B Paketi</text>
      <rect x="292" y="38" width="264" height="152" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="424" y="61" text-anchor="middle" font-size="12.5" font-weight="900" fill="#047857">Model Kurma &amp; Eşitsizlik Kuralı</text>
      <text x="306" y="88" font-size="11.5" font-weight="800" fill="#0f172a">1. Sabit ücret + (Birim × x) = f(x)</text>
      <text x="306" y="112" font-size="11.5" font-weight="800" fill="#0284c7">2. Kesişim: f(x) = g(x) denklemini çöz</text>
      <text x="306" y="136" font-size="11.5" font-weight="800" fill="#e11d48">3. |x − a| ≤ r  ⇔  a − r ≤ x ≤ a + r</text>
      <text x="306" y="160" font-size="11.5" font-weight="800" fill="#b45309">4. Negatif sayı ile çarp/böl → YÖN DEĞİŞİR!</text>
    `, 'Doğrusal denklem ve eşitsizlik modellemesi'),

    // ================= 10. SINIF (MAARİF MODELİ) =================
    'g10-trigonometri-alan': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Dik Üçgende Trigonometrik Oranlar ve Sinüs–Kosinüs Teoremleri</text>
      <!-- Dik üçgen -->
      <rect x="20" y="36" width="246" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <polygon points="56,166 226,166 226,64" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.8"/>
      <rect x="212" y="152" width="14" height="14" fill="none" stroke="#0c4a6e" stroke-width="2"/>
      <path d="M 88 166 A 32 32 0 0 0 83 150" fill="none" stroke="#e11d48" stroke-width="2.5"/>
      <text x="95" y="159" font-size="13" font-weight="900" fill="#e11d48">α</text>
      <text x="142" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">Komşu (b)</text>
      <text x="234" y="118" font-size="11.5" font-weight="800" fill="#e11d48">Karşı</text>
      <text x="234" y="133" font-size="11.5" font-weight="800" fill="#e11d48">(a)</text>
      <text x="122" y="106" font-size="11.5" font-weight="900" fill="#0284c7" transform="rotate(-31 122 106)">Hipotenüs (c)</text>
      <!-- Özdeşlikler ve teoremler -->
      <rect x="280" y="36" width="280" height="168" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="420" y="57" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b45309">Özdeşlikler &amp; Teoremler</text>
      <text x="294" y="80" font-size="11.5" font-weight="800" fill="#0f172a">sin α = a/c  |  cos α = b/c  |  tan α = a/b</text>
      <text x="294" y="103" font-size="11.5" font-weight="900" fill="#0284c7">sin²α + cos²α = 1   ·   tan α · cot α = 1</text>
      <text x="294" y="128" font-size="11.5" font-weight="900" fill="#e11d48">Kosinüs: a² = b² + c² − 2bc·cos A</text>
      <text x="294" y="153" font-size="11.5" font-weight="900" fill="#059669">Sinüs: a/sin A = b/sin B = c/sin C = 2R</text>
      <text x="294" y="178" font-size="11.5" font-weight="800" fill="#475569">Alan(ABC) = ½ · b · c · sin A</text>
    `, 'Dik üçgende trigonometri ve sinüs kosinüs teoremleri'),

    'g10-ucgen-yardimci-alan': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Üçgende Yardımcı Elemanlar (Açıortay, Ağırlık Merkezi) ve Alan Oranı</text>
      <!-- İç açıortay -->
      <rect x="20" y="38" width="174" height="160" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="107" y="57" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">İç Açıortay Teoremi</text>
      <polygon points="107,68 42,148 172,148" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4"/>
      <line x1="107" y1="68" x2="115" y2="148" stroke="#e11d48" stroke-width="2.4"/>
      <text x="64" y="106" font-size="11.5" font-weight="900" fill="#0c4a6e">c</text>
      <text x="148" y="106" font-size="11.5" font-weight="900" fill="#0c4a6e">b</text>
      <text x="76" y="162" font-size="11.5" font-weight="900" fill="#e11d48">m</text>
      <text x="142" y="162" font-size="11.5" font-weight="900" fill="#e11d48">n</text>
      <text x="107" y="186" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">c / m = b / n</text>
      <!-- Ağırlık Merkezi G -->
      <rect x="204" y="38" width="174" height="160" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="291" y="57" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">Kenarortay &amp; G (2:1)</text>
      <polygon points="291,68 226,150 356,150" fill="#dcfce7" stroke="#059669" stroke-width="2.4"/>
      <line x1="291" y1="68" x2="291" y2="150" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="291" cy="122" r="4.5" fill="#e11d48"/>
      <text x="302" y="126" font-size="12" font-weight="900" fill="#e11d48">G</text>
      <text x="279" y="102" font-size="11" font-weight="900" fill="#b45309">2k</text>
      <text x="282" y="142" font-size="11" font-weight="900" fill="#b45309">k</text>
      <text x="291" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">3 kenarortay 6 EŞ ALAN</text>
      <text x="291" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">(S, S, S, S, S, S)</text>
      <!-- Alan oranı -->
      <rect x="388" y="38" width="172" height="160" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="474" y="57" text-anchor="middle" font-size="12" font-weight="900" fill="#be123c">Tepe Ortak → Alan Oranı</text>
      <polygon points="462,70 406,148 542,148" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.4"/>
      <line x1="462" y1="70" x2="452" y2="148" stroke="#0284c7" stroke-width="2.4"/>
      <text x="434" y="132" font-size="12" font-weight="900" fill="#0284c7">2S</text>
      <text x="492" y="132" font-size="12" font-weight="900" fill="#be123c">3S</text>
      <text x="428" y="162" font-size="11" font-weight="800">2k</text>
      <text x="496" y="162" font-size="11" font-weight="800">3k</text>
      <text x="474" y="186" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Yükseklik eş → Alan ∝ Taban</text>
    `, 'Üçgenin yardımcı elemanları ve alan'),

    'g10-iki-kategorik-veri': () => wrap(580, 208, `
      <rect width="580" height="208" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">İki Kategorik Değişken: Çift Yönlü Tablo ve Koşullu Yüzde</text>
      <!-- Tablo -->
      <rect x="22" y="40" width="302" height="148" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <rect x="22" y="40" width="302" height="32" rx="8" fill="#0284c7"/>
      <text x="78" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Spor / Seviye</text>
      <text x="158" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Kayak</text>
      <text x="218" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">Kızak</text>
      <text x="284" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#fde047">Toplam</text>
      <line x1="22" y1="110" x2="324" y2="110" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="22" y1="148" x2="324" y2="148" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="78" y="96" text-anchor="middle" font-size="11.5" font-weight="800">9. Sınıf</text>
      <text x="158" y="96" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">36</text>
      <text x="218" y="96" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">24</text>
      <text x="284" y="96" text-anchor="middle" font-size="12" font-weight="900">60</text>
      <text x="78" y="134" text-anchor="middle" font-size="11.5" font-weight="800">10. Sınıf</text>
      <text x="158" y="134" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">16</text>
      <text x="218" y="134" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">24</text>
      <text x="284" y="134" text-anchor="middle" font-size="12" font-weight="900">40</text>
      <text x="78" y="172" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0c4a6e">Toplam</text>
      <text x="158" y="172" text-anchor="middle" font-size="12" font-weight="900">52</text>
      <text x="218" y="172" text-anchor="middle" font-size="12" font-weight="900">48</text>
      <text x="284" y="172" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">100</text>
      <!-- Koşullu yüzde yorumu -->
      <rect x="338" y="40" width="222" height="148" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="449" y="63" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">İlişkililik Kararı</text>
      <text x="350" y="90" font-size="11" font-weight="800" fill="#0284c7">9. Sınıfta Kayak: 36/60 = %60</text>
      <text x="350" y="114" font-size="11" font-weight="800" fill="#e11d48">10. Sınıfta Kayak: 16/40 = %40</text>
      <text x="350" y="142" font-size="11" font-weight="800" fill="#059669">Koşullu yüzdeler farklı (%60 ≠ %40)</text>
      <text x="350" y="164" font-size="11" font-weight="900" fill="#0f172a">⇒ İki değişken İLİŞKİLİDİR!</text>
    `, 'İki kategorik değişkenli çift yönlü tablo'),

    'g10-asal-ebob-ekok-bolme': () => wrap(580, 208, `
      <rect width="580" height="208" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Asal Çarpanlar, Pozitif Bölen Sayısı, EBOB–EKOK ve Kalan</text>
      <rect x="20" y="38" width="174" height="154" rx="10" fill="#fff" stroke="#7dd3fc" stroke-width="1.8"/>
      <text x="107" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">Pozitif Bölen (PBS)</text>
      <text x="107" y="86" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">A = pᵃ · qᵇ · rᶜ</text>
      <text x="107" y="112" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">PBS = (a+1)(b+1)(c+1)</text>
      <text x="107" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Örnek: 72 = 2³ · 3²</text>
      <text x="107" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">PBS = (3+1)(2+1) = 12</text>
      <text x="107" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Tam bölen = 2 · PBS = 24</text>
      <rect x="204" y="38" width="174" height="154" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="291" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">EBOB &amp; EKOK</text>
      <text x="291" y="88" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0c4a6e">EBOB(a,b)·EKOK(a,b) = a·b</text>
      <text x="291" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">EBOB: Ortak taban, KÜÇÜK üs</text>
      <text x="291" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">EKOK: Tüm taban, BÜYÜK üs</text>
      <text x="291" y="164" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">Aralarında asal → EBOB = 1</text>
      <rect x="388" y="38" width="172" height="154" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="474" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#b45309">Bölünebilme Kalanları</text>
      <text x="400" y="84" font-size="11" font-weight="800" fill="#0f172a">• 3 ve 9: Rakamlar toplamı</text>
      <text x="400" y="106" font-size="11" font-weight="800" fill="#0f172a">• 4: Son 2 basamak</text>
      <text x="400" y="128" font-size="11" font-weight="800" fill="#0f172a">• 8: Son 3 basamak</text>
      <text x="400" y="150" font-size="11" font-weight="800" fill="#0f172a">• 11: Sağdan (+ − + − ...)</text>
      <text x="400" y="174" font-size="10.5" font-weight="800" fill="#e11d48">• İşlemde sayılar yerine KALAN yaz!</text>
    `, 'Asal çarpanlar, EBOB EKOK ve bölünebilme'),

    'g10-fonksiyon-parabol': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Karesel Referans f(x) = x² ve g(x) = a·(x − r)² + k Parabolü</text>
      <rect x="24" y="36" width="248" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.6"/>
      <line x1="40" y1="158" x2="254" y2="158" stroke="#334155" stroke-width="1.8"/>
      <line x1="112" y1="46" x2="112" y2="194" stroke="#334155" stroke-width="1.8"/>
      <!-- f(x) = x^2 kesikli -->
      <path d="M 62 58 Q 112 258 162 58" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>
      <!-- g(x) = (x-2)^2 - 1 -->
      <path d="M 102 68 Q 162 276 222 68" fill="none" stroke="#0284c7" stroke-width="3.2"/>
      <line x1="162" y1="48" x2="162" y2="190" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="162" cy="172" r="5" fill="#e11d48"/>
      <text x="166" y="192" text-anchor="middle" font-size="10.5" font-weight="900" fill="#e11d48">Tepe T(r, k) = (2, −1)</text>
      <text x="218" y="64" font-size="10.5" font-weight="900" fill="#0284c7">g(x)</text>
      <text x="66" y="56" font-size="10" font-weight="800" fill="#64748b">y=x²</text>
      <!-- Özellik kutusu -->
      <rect x="288" y="36" width="272" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="424" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0c4a6e">Karesel Fonksiyon Analizi</text>
      <text x="302" y="84" font-size="11.5" font-weight="800" fill="#e11d48">• Tepe Noktası: T(r, k)  |  Simetri: x = r</text>
      <text x="302" y="108" font-size="11.5" font-weight="800" fill="#0284c7">• a &gt; 0 → Kollar YUKARI · En küçük = k</text>
      <text x="302" y="132" font-size="11.5" font-weight="800" fill="#059669">• a &lt; 0 → Kollar AŞAĞI · En büyük = k</text>
      <text x="302" y="156" font-size="11.5" font-weight="800" fill="#b45309">• Dikey doğru testi: 1 kez keser → Fonksiyon</text>
      <text x="302" y="182" font-size="11" font-weight="800" fill="#475569">• a &gt; 0 için (−∞, r] azalan, [r, ∞) artan!</text>
    `, 'Karesel parabol grafiği ve tepe noktası'),

    // ================= 11. SINIF (MAARİF MODELİ) =================
    'g11-iki-nicel-veri': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">İki Nicel Değişken: Saçılım Grafiği ve İlişki Yönü</text>
      <!-- Pozitif ilişki -->
      <rect x="20" y="38" width="174" height="158" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="107" y="57" text-anchor="middle" font-size="11.5" font-weight="900" fill="#059669">Pozitif Doğrusal (r &gt; 0)</text>
      <line x1="42" y1="158" x2="174" y2="158" stroke="#334155" stroke-width="1.6"/>
      <line x1="42" y1="68" x2="42" y2="158" stroke="#334155" stroke-width="1.6"/>
      <line x1="50" y1="150" x2="164" y2="76" stroke="#059669" stroke-width="2" stroke-dasharray="4,3"/>
      ${[[54,145],[70,136],[86,125],[104,118],[120,103],[138,94],[156,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.8" fill="#0284c7"/>`).join('')}
      <text x="107" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">x artarken y de artar</text>
      <!-- Negatif ilişki -->
      <rect x="204" y="38" width="174" height="158" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="291" y="57" text-anchor="middle" font-size="11.5" font-weight="900" fill="#e11d48">Negatif Doğrusal (r &lt; 0)</text>
      <line x1="226" y1="158" x2="358" y2="158" stroke="#334155" stroke-width="1.6"/>
      <line x1="226" y1="68" x2="226" y2="158" stroke="#334155" stroke-width="1.6"/>
      <line x1="234" y1="78" x2="350" y2="150" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
      ${[[238,82],[256,92],[274,104],[292,115],[310,124],[328,138],[344,146]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.8" fill="#e11d48"/>`).join('')}
      <text x="291" y="182" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">x artarken y azalır</text>
      <!-- Aykırı & Uyarı -->
      <rect x="388" y="38" width="172" height="158" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="474" y="57" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">İlişkisiz &amp; Kritik Not</text>
      <line x1="410" y1="138" x2="542" y2="138" stroke="#334155" stroke-width="1.6"/>
      <line x1="410" y1="68" x2="410" y2="138" stroke="#334155" stroke-width="1.6"/>
      ${[[425,84],[444,124],[460,78],[478,118],[496,86],[514,126],[530,95]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#64748b"/>`).join('')}
      <text x="474" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">İlişki ≠ Nedensellik!</text>
      <text x="474" y="179" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Korelasyon (r) ∈ [−1, 1]</text>
    `, 'İki nicel değişken saçılım grafikleri'),

    'g11-dortgenler-genel': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Genel Dörtgende Köşegen, Dik Kesişme ve Alan Özellikleri</text>
      <!-- Köşegenleri dik dörtgen -->
      <rect x="20" y="38" width="256" height="160" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <polygon points="148,54 236,112 148,162 60,112" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>
      <line x1="148" y1="54" x2="148" y2="162" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="60" y1="112" x2="236" y2="112" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
      <rect x="148" y="100" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="2"/>
      <text x="96" y="80" font-size="12" font-weight="900" fill="#0c4a6e">a</text>
      <text x="196" y="80" font-size="12" font-weight="900" fill="#0c4a6e">b</text>
      <text x="196" y="146" font-size="12" font-weight="900" fill="#0c4a6e">c</text>
      <text x="96" y="146" font-size="12" font-weight="900" fill="#0c4a6e">d</text>
      <text x="148" y="185" text-anchor="middle" font-size="12" font-weight="900" fill="#e11d48">AC ⊥ BD ⇒ a² + c² = b² + d²</text>
      <!-- Alan ve orta nokta -->
      <rect x="290" y="38" width="270" height="160" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="425" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">Köşegen Alan &amp; Orta Noktalar</text>
      <text x="304" y="86" font-size="11.5" font-weight="800" fill="#0f172a">• İç açılar toplamı = Dış açılar = 360°</text>
      <text x="304" y="110" font-size="11.5" font-weight="800" fill="#0284c7">• Alan = ½ · |AC| · |BD| · sin α</text>
      <text x="304" y="134" font-size="11.5" font-weight="800" fill="#e11d48">• Köşegen 4 bölge: S₁ · S₃ = S₂ · S₄</text>
      <text x="304" y="158" font-size="11.5" font-weight="800" fill="#059669">• Kenar orta noktaları → Paralelkenar</text>
      <text x="304" y="180" font-size="11" font-weight="800" fill="#b45309">• Alan(KLMN) = Alan(ABCD) / 2</text>
    `, 'Genel dörtgen özellikleri'),

    'g11-ozel-dortgenler': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Özel Dörtgenler Ailesi: Yamuk, Paralelkenar, Eşkenar Dörtgen, Kare</text>
      <!-- Yamuk -->
      <polygon points="48,66 116,66 144,126 24,126" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
      <line x1="36" y1="96" x2="130" y2="96" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="84" y="148" text-anchor="middle" font-size="11.5" font-weight="900">Yamuk</text>
      <text x="84" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">Orta Taban=(a+c)/2</text>
      <text x="84" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Alan = [(a+c)/2]·h</text>
      <!-- Paralelkenar -->
      <polygon points="184,66 276,66 254,126 162,126" fill="#bbf7d0" stroke="#059669" stroke-width="2.5"/>
      <line x1="184" y1="66" x2="254" y2="126" stroke="#065f46" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="276" y1="66" x2="162" y2="126" stroke="#065f46" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="220" y="148" text-anchor="middle" font-size="11.5" font-weight="900">Paralelkenar</text>
      <text x="220" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">Köşegenler ortalar</text>
      <text x="220" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Ardışık açılar = 180°</text>
      <!-- Eşkenar Dörtgen -->
      <polygon points="356,56 410,96 356,136 302,96" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <line x1="356" y1="56" x2="356" y2="136" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3,3"/>
      <line x1="302" y1="96" x2="410" y2="96" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3,3"/>
      <text x="356" y="156" text-anchor="middle" font-size="11.5" font-weight="900">Eşkenar Dörtgen</text>
      <text x="356" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">e ⊥ f  |  Alan = (e·f)/2</text>
      <text x="356" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Köşegenler açıortay</text>
      <!-- Kare & Deltoid -->
      <rect x="462" y="60" width="70" height="70" fill="#fecdd3" stroke="#e11d48" stroke-width="2.5"/>
      <line x1="462" y1="60" x2="532" y2="130" stroke="#9f1239" stroke-width="1.6" stroke-dasharray="3,3"/>
      <line x1="532" y1="60" x2="462" y2="130" stroke="#9f1239" stroke-width="1.6" stroke-dasharray="3,3"/>
      <text x="497" y="148" text-anchor="middle" font-size="11.5" font-weight="900">Kare (45°–45°)</text>
      <text x="497" y="166" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">Köşegen = a√2</text>
      <text x="497" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">4 simetri ekseni</text>
    `, 'Özel dörtgenler ailesi'),

    'g11-cokgenler': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Dışbükey / İçbükey Çokgenler ve Düzgün Çokgen Formülleri</text>
      <!-- Düzgün altıgen -->
      <rect x="20" y="38" width="218" height="160" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <polygon points="129,56 178,84 178,136 129,164 80,136 80,84" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>
      <line x1="129" y1="56" x2="129" y2="164" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="80" y1="84" x2="178" y2="136" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,3"/>
      <line x1="178" y1="84" x2="80" y2="136" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,3"/>
      <text x="129" y="186" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0c4a6e">Düzgün Altıgen = 6 Eşkenar Üçgen</text>
      <!-- Formül kartı -->
      <rect x="252" y="38" width="308" height="160" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.8"/>
      <text x="406" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#b45309">n Kenarlı Dışbükey Çokgen</text>
      <text x="268" y="86" font-size="11.5" font-weight="800" fill="#0f172a">• İç Açılar Toplamı = (n − 2) · 180°</text>
      <text x="268" y="110" font-size="11.5" font-weight="800" fill="#0284c7">• Dış Açılar Toplamı = 360° (Sabit!)</text>
      <text x="268" y="134" font-size="11.5" font-weight="800" fill="#059669">• Düzgün 1 Dış Açı = 360°/n  |  İç = 180° − Dış</text>
      <text x="268" y="158" font-size="11.5" font-weight="800" fill="#e11d48">• Toplam Köşegen Sayısı = n·(n − 3) / 2</text>
      <text x="268" y="182" font-size="11" font-weight="800" fill="#6d28d9">• İçbükey: En az 1 iç açısı &gt; 180° (köşegen dışarı taşar)</text>
    `, 'Çokgenler ve düzgün altıgen'),

    'g11-trigo-fonksiyonlar': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Trigonometrik Fonksiyonlar: g(x) = k · sin(mx + r) + s</text>
      <!-- Dalga grafiği -->
      <rect x="20" y="36" width="286" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <line x1="36" y1="120" x2="294" y2="120" stroke="#334155" stroke-width="1.8"/>
      <line x1="62" y1="48" x2="62" y2="192" stroke="#334155" stroke-width="1.8"/>
      <!-- sin(x) kesikli -->
      <path d="M 62 120 C 86 80, 108 80, 132 120 C 156 160, 178 160, 202 120 C 226 80, 248 80, 272 120" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
      <!-- 2sin(x) mavi -->
      <path d="M 62 120 C 86 52, 108 52, 132 120 C 156 188, 178 188, 202 120 C 226 52, 248 52, 272 120" fill="none" stroke="#0284c7" stroke-width="3"/>
      <text x="132" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">π</text>
      <text x="202" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">2π</text>
      <text x="50" y="66" text-anchor="end" font-size="10.5" font-weight="900" fill="#0284c7">+2</text>
      <text x="50" y="182" text-anchor="end" font-size="10.5" font-weight="900" fill="#0284c7">−2</text>
      <text x="234" y="60" font-size="10.5" font-weight="900" fill="#0284c7">2·sin x</text>
      <text x="108" y="196" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Periyot T = 2π / |m|</text>
      <!-- Özellikler -->
      <rect x="318" y="36" width="242" height="168" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="439" y="58" text-anchor="middle" font-size="11.5" font-weight="900" fill="#be123c">Genlik, Periyot &amp; Değer Kümesi</text>
      <text x="328" y="83" font-size="10.8" font-weight="800" fill="#0284c7">• sin x, cos x: Periyot T = 2π / |m|</text>
      <text x="328" y="105" font-size="10.8" font-weight="800" fill="#059669">• tan x, cot x: Periyot T = π / |m|</text>
      <text x="328" y="127" font-size="10.5" font-weight="800" fill="#e11d48">• Max = |k| + s  |  Min = −|k| + s</text>
      <text x="328" y="149" font-size="10.3" font-weight="800" fill="#b45309">• sin: Tek (−sin x) | cos: Çift (cos x)</text>
      <text x="328" y="173" font-size="10.3" font-weight="800" fill="#475569">• tan x tanımsız: x = π/2 + kπ</text>
      <text x="328" y="192" font-size="10.3" font-weight="800" fill="#475569">• cot x tanımsız: x = kπ (k ∈ ℤ)</text>
    `, 'Trigonometrik fonksiyonlar ve grafik dönüşümleri'),

    // ================= 12. SINIF (MEVCUT MÜFREDAT / AYT) =================
    'g12-logaritma-ozellik': () => wrap(580, 218, `
      <rect width="580" height="218" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Üstel Fonksiyon (aˣ) ile Logaritma (logₐ x) Simetrisi ve Kuralları</text>
      <rect x="20" y="36" width="228" height="168" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <line x1="36" y1="154" x2="234" y2="154" stroke="#334155" stroke-width="1.6"/>
      <line x1="88" y1="48" x2="88" y2="194" stroke="#334155" stroke-width="1.6"/>
      <!-- y = x simetri ekseni -->
      <line x1="48" y1="194" x2="206" y2="46" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
      <text x="206" y="60" font-size="10" font-weight="800" fill="#64748b">y=x</text>
      <!-- y = 2^x -->
      <path d="M 42 150 Q 88 148 110 120 T 144 50" fill="none" stroke="#0284c7" stroke-width="2.8"/>
      <circle cx="88" cy="134" r="4" fill="#0284c7"/><text x="58" y="130" font-size="10" font-weight="900" fill="#0284c7">(0,1)</text>
      <text x="150" y="58" font-size="10.5" font-weight="900" fill="#0284c7">y=2ˣ</text>
      <!-- y = log2 x -->
      <path d="M 94 190 Q 102 154 134 136 T 226 106" fill="none" stroke="#e11d48" stroke-width="2.8"/>
      <circle cx="108" cy="154" r="4" fill="#e11d48"/><text x="116" y="168" font-size="10" font-weight="900" fill="#e11d48">(1,0)</text>
      <text x="184" y="126" font-size="10.5" font-weight="900" fill="#e11d48">log₂x</text>
      <!-- Özellikler -->
      <rect x="262" y="36" width="298" height="168" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="411" y="58" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">Temel Logaritma Özellikleri</text>
      <text x="276" y="82" font-size="11.5" font-weight="900" fill="#0c4a6e">• aˣ = b  ⇔  x = logₐ b   (a&gt;0, a≠1, b&gt;0)</text>
      <text x="276" y="106" font-size="11.5" font-weight="800" fill="#0284c7">• logₐ(x·y) = logₐx + logₐy  |  logₐ(x/y) = logₐx − logₐy</text>
      <text x="276" y="130" font-size="11.5" font-weight="800" fill="#e11d48">• logₐᵐ(bⁿ) = (n/m) · logₐ b   ·   a^(logₐ b) = b</text>
      <text x="276" y="154" font-size="11.5" font-weight="800" fill="#b45309">• Taban Değiştirme: logₐ b = log_c b / log_c a</text>
      <text x="276" y="178" font-size="11.5" font-weight="800" fill="#059669">• log₁₀x = log x   |   logₑx = ln x  (ln e = 1)</text>
    `, 'Üstel ve logaritma fonksiyonu grafiği'),

    'g12-log-denklem-model': () => wrap(580, 206, `
      <rect width="580" height="206" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Logaritmik Eşitsizlikler ve Gerçek Hayat Modellemesi</text>
      <rect x="20" y="38" width="262" height="152" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="151" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#be123c">Eşitsizlikte Taban Kuralı (Kritik!)</text>
      <text x="34" y="88" font-size="11.5" font-weight="900" fill="#059669">1. Taban a &gt; 1 (Artan):</text>
      <text x="44" y="108" font-size="11.5" font-weight="800" fill="#0f172a">logₐ f(x) &lt; k  ⇔  0 &lt; f(x) &lt; aᵏ</text>
      <text x="34" y="136" font-size="11.5" font-weight="900" fill="#e11d48">2. Taban 0 &lt; a &lt; 1 (Azalan):</text>
      <text x="44" y="156" font-size="11.5" font-weight="800" fill="#0f172a">logₐ f(x) &lt; k  ⇔  f(x) &gt; aᵏ (YÖN DEĞİŞİR!)</text>
      <text x="151" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">⚠️ Her zaman f(x) &gt; 0 tanım şartını kesiştir!</text>
      <rect x="296" y="38" width="264" height="152" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="428" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">Gerçek Hayat Modelleri</text>
      <text x="310" y="86" font-size="11.5" font-weight="800" fill="#0f172a">• pH Ölçeği: pH = −log[H⁺]</text>
      <text x="310" y="110" font-size="11.5" font-weight="800" fill="#0f172a">• Deprem (Richter): M = log(I / I₀)</text>
      <text x="310" y="134" font-size="11.5" font-weight="800" fill="#0f172a">• Ses (Desibel): L = 10 · log(I / 10⁻¹²)</text>
      <text x="310" y="158" font-size="11.5" font-weight="800" fill="#059669">• Yarılanma / Büyüme: N(t) = N₀ · (1 ± r)ᵗ</text>
    `, 'Logaritmik eşitsizlikler ve gerçek hayat modelleri'),

    'g12-diziler': () => wrap(580, 212, `
      <rect width="580" height="212" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Aritmetik Dizi (Sabit Fark d) ve Geometrik Dizi (Sabit Oran r)</text>
      <rect x="20" y="38" width="262" height="158" rx="10" fill="#fff" stroke="#7dd3fc" stroke-width="2"/>
      <text x="151" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284c7">Aritmetik Dizi (+d, +d, ...)</text>
      <text x="151" y="84" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">aₙ = a₁ + (n − 1) · d</text>
      <text x="151" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">aₙ = aₖ + (n − k) · d</text>
      <text x="151" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Orta Terim: aₙ = (aₙ₋ₖ + aₙ₊ₖ) / 2</text>
      <text x="151" y="158" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">İlk n Terim: Sₙ = (n/2) · (a₁ + aₙ)</text>
      <text x="151" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Örnek: 3, 7, 11, 15, ... (d = 4)</text>
      <rect x="296" y="38" width="264" height="158" rx="10" fill="#fff" stroke="#86efac" stroke-width="2"/>
      <text x="428" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">Geometrik Dizi (×r, ×r, ...)</text>
      <text x="428" y="84" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">aₙ = a₁ · rⁿ⁻¹</text>
      <text x="428" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0284c7">aₙ = aₖ · rⁿ⁻ᵏ</text>
      <text x="428" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#e11d48">Orta Terim: aₙ² = aₙ₋ₖ · aₙ₊ₖ</text>
      <text x="428" y="158" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b45309">İlk n Terim: Sₙ = a₁ · (1 − rⁿ) / (1 − r)</text>
      <text x="428" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Örnek: 2, 6, 18, 54, ... (r = 3)</text>
    `, 'Aritmetik ve geometrik diziler'),

    'g12-trigo-toplam-iki-kat': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Toplam–Fark ve İki Kat Açı Formülleri (12. Sınıf / AYT)</text>
      <rect x="20" y="38" width="272" height="160" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="156" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284c7">Toplam ve Fark Formülleri</text>
      <text x="34" y="86" font-size="11" font-weight="800" fill="#0f172a">sin(a±b) = sin a·cos b ± cos a·sin b</text>
      <text x="34" y="112" font-size="11" font-weight="800" fill="#e11d48">cos(a±b) = cos a·cos b ∓ sin a·sin b</text>
      <text x="34" y="138" font-size="11" font-weight="800" fill="#059669">tan(a±b) = (tan a ± tan b) / (1 ∓ tan a·tan b)</text>
      <text x="34" y="168" font-size="10.5" font-weight="800" fill="#b45309">İpucu: sin işaret korur, cos işaret TERS çevirir!</text>
      <rect x="304" y="38" width="256" height="160" rx="10" fill="#fff" stroke="#fecdd3" stroke-width="1.8"/>
      <text x="432" y="60" text-anchor="middle" font-size="12.5" font-weight="900" fill="#be123c">İki Kat Açı (2x) Formülleri</text>
      <text x="318" y="86" font-size="11.5" font-weight="900" fill="#0284c7">sin 2x = 2 · sin x · cos x</text>
      <text x="318" y="112" font-size="11" font-weight="900" fill="#e11d48">cos 2x = cos²x − sin²x</text>
      <text x="342" y="132" font-size="11" font-weight="800" fill="#0f172a">= 2cos²x − 1 = 1 − 2sin²x</text>
      <text x="318" y="158" font-size="11" font-weight="900" fill="#059669">tan 2x = (2·tan x) / (1 − tan²x)</text>
      <text x="318" y="182" font-size="10.5" font-weight="700" fill="#475569">1 − cos 2x = 2sin²x | 1 + cos 2x = 2cos²x</text>
    `, 'Toplam fark ve iki kat açı formülleri'),

    'g12-trigo-denklem-donusum': () => wrap(580, 214, `
      <rect width="580" height="214" rx="14" fill="#f0f9ff"/>
      <text x="290" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Trigonometrik Denklemler ve Analitik Düzlemde Dönüşümler</text>
      <rect x="20" y="38" width="262" height="160" rx="10" fill="#fff" stroke="#bae6fd" stroke-width="1.8"/>
      <text x="151" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#0284c7">Trigonometrik Denklemler (k ∈ ℤ)</text>
      <text x="34" y="84" font-size="11" font-weight="800" fill="#0f172a">• sin x = sin α ⇒ x = α + 2kπ  v  (π−α) + 2kπ</text>
      <text x="34" y="110" font-size="11" font-weight="800" fill="#e11d48">• cos x = cos α ⇒ x = α + 2kπ  v  −α + 2kπ</text>
      <text x="34" y="136" font-size="11" font-weight="800" fill="#059669">• tan x = tan α ⇒ x = α + kπ</text>
      <text x="34" y="162" font-size="11" font-weight="800" fill="#b45309">• cot x = cot α ⇒ x = α + kπ</text>
      <text x="34" y="185" font-size="10.5" font-weight="700" fill="#475569">Not: a·sin x + b·cos x = c için |c| ≤ √(a²+b²)</text>
      <rect x="296" y="38" width="264" height="160" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.8"/>
      <text x="428" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">Nokta Dönüşümleri: P(x, y)</text>
      <text x="310" y="84" font-size="11" font-weight="800" fill="#0f172a">• Öteleme (a, b): (x + a, y + b)</text>
      <text x="310" y="106" font-size="11" font-weight="800" fill="#0284c7">• x eksenine simetri: (x, −y) | y eks.: (−x, y)</text>
      <text x="310" y="128" font-size="11" font-weight="800" fill="#e11d48">• Orijine (180°) simetri: (−x, −y)</text>
      <text x="310" y="150" font-size="11" font-weight="800" fill="#b45309">• y = x doğrusuna simetri: (y, x)</text>
      <text x="310" y="174" font-size="11" font-weight="900" fill="#6d28d9">• +90° (saat tersi): (−y, x) | −90°: (y, −x)</text>
    `, 'Trigonometrik denklemler ve analitik dönüşümler')
  };

  /**
   * Şekilli Sınav Soruları İçin Dinamik Vektörel (SVG) Diyagram Üreticisi
   */
  function renderQuestionVisual(spec) {
    if (!spec) return '';
    if (typeof spec === 'string' && library[spec]) return library[spec]();
    switch (spec.type) {
      case 'rect': {
        const { wLabel, hLabel, title, sub } = spec;
        return wrap(360, 142, `
          <rect width="360" height="142" rx="12" fill="#f0f9ff"/>
          <rect x="88" y="34" width="184" height="78" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
          <text x="180" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0c4a6e">${wLabel}</text>
          <text x="282" y="77" font-size="13.5" font-weight="800" fill="#e11d48">${hLabel}</text>
          ${title ? `<text x="180" y="71" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">${title}</text>` : ''}
          ${sub ? `<text x="180" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${sub}</text>` : ''}
        `, 'Dikdörtgen görseli');
      }
      case 'compositeRect': {
        // Büyük dikdörtgen içinden köşe kare/dikdörtgen kesilmiş (yeni nesil alan/çevre sorusu)
        const { W, H, cutW, cutH, title } = spec;
        return wrap(360, 152, `
          <rect width="360" height="152" rx="12" fill="#f0f9ff"/>
          ${title ? `<text x="180" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>` : ''}
          <path d="M84,36 L276,36 L276,78 L216,78 L216,126 L84,126 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.8"/>
          <rect x="216" y="78" width="60" height="48" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="180" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${W}</text>
          <text x="76" y="84" text-anchor="end" font-size="12" font-weight="800" fill="#0c4a6e">${H}</text>
          <text x="246" y="106" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e11d48">Kesilen</text>
          <text x="246" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">${cutW} × ${cutH}</text>
        `, 'Kesilmiş dikdörtgen');
      }
      case 'circlesTriangle': {
        const { r1, r2, ab, title } = spec;
        return wrap(360, 158, `
          <rect width="360" height="158" rx="12" fill="#f0f9ff"/>
          ${title ? `<text x="180" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>` : ''}
          <circle cx="136" cy="96" r="52" fill="rgba(56,189,248,0.16)" stroke="#0284c7" stroke-width="2.2"/>
          <circle cx="216" cy="96" r="46" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="2.2"/>
          <polygon points="136,96 216,96 180,58" fill="rgba(16,185,129,0.26)" stroke="#059669" stroke-width="2.8"/>
          <circle cx="136" cy="96" r="4" fill="#0f172a"/><text x="122" y="112" font-size="12" font-weight="900">A</text>
          <circle cx="216" cy="96" r="4" fill="#0f172a"/><text x="221" y="112" font-size="12" font-weight="900">B</text>
          <circle cx="180" cy="58" r="4" fill="#e11d48"/><text x="176" y="48" font-size="12" font-weight="900" fill="#e11d48">C</text>
          <text x="148" y="73" font-size="11.5" font-weight="800" fill="#0284c7">r₁=${r1}</text>
          <text x="202" y="73" font-size="11.5" font-weight="800" fill="#d97706">r₂=${r2}</text>
          <text x="176" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#059669">|AB|=${ab}</text>
        `, 'Kesişen çemberler üçgeni');
      }
      case 'polygon': {
        const { sides = 6, title, showDiags = true } = spec;
        const cx = 180, cy = 84, r = 48;
        const pts = [];
        for (let i = 0; i < sides; i++) {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
          pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        const diags = showDiags
          ? pts.slice(2, sides - 1).map(p => `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="#e11d48" stroke-width="2" stroke-dasharray="5,4"/>`).join('')
          : '';
        return wrap(360, 150, `
          <rect width="360" height="150" rx="12" fill="#f0f9ff"/>
          <text x="180" y="20" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || `${sides} Kenarlı Çokgen`}</text>
          <polygon points="${pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="#bae6fd" stroke="#0284c7" stroke-width="2.8"/>
          ${diags}
          ${pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${i===0?'#e11d48':'#0c4a6e'}"/>`).join('')}
        `, 'Çokgen görseli');
      }
      case 'numberLine': {
        const { ticks, markerPct, markerLabel, title } = spec;
        const x1 = 44, x2 = 316, y = 78;
        const span = x2 - x1;
        const mx = x1 + span * markerPct;
        return wrap(360, 128, `
          <rect width="360" height="128" rx="12" fill="#f0f9ff"/>
          ${title ? `<text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>` : ''}
          <line x1="26" y1="${y}" x2="334" y2="${y}" stroke="#0f172a" stroke-width="2.5"/>
          <polygon points="338,${y} 329,${y-5} 329,${y+5}" fill="#0f172a"/>
          <polygon points="22,${y} 31,${y-5} 31,${y+5}" fill="#0f172a"/>
          ${ticks.map((t, i) => {
            const tx = x1 + (span * i) / (ticks.length - 1);
            return `<line x1="${tx}" y1="${y-8}" x2="${tx}" y2="${y+8}" stroke="#0f172a" stroke-width="2.2"/>
                    <text x="${tx}" y="${y+26}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${t}</text>`;
          }).join('')}
          <circle cx="${mx}" cy="${y}" r="6.5" fill="#e11d48"/>
          <text x="${mx}" y="${y-15}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#e11d48">${markerLabel}</text>
        `, 'Sayı doğrusu');
      }
      case 'prism': {
        const { a, b, c, title } = spec;
        return wrap(360, 152, `
          <rect width="360" height="152" rx="12" fill="#f0f9ff"/>
          ${title ? `<text x="180" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>` : ''}
          <polygon points="94,62 216,62 216,122 94,122" fill="#7dd3fc" stroke="#0c4a6e" stroke-width="2.2"/>
          <polygon points="94,62 134,32 256,32 216,62" fill="#bae6fd" stroke="#0c4a6e" stroke-width="2.2"/>
          <polygon points="216,62 256,32 256,92 216,122" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.2"/>
          <text x="155" y="139" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0c4a6e">${a}</text>
          <text x="246" y="114" font-size="12.5" font-weight="800" fill="#059669">${b}</text>
          <text x="84" y="96" text-anchor="end" font-size="12.5" font-weight="800" fill="#e11d48">${c}</text>
        `, 'Dikdörtgenler prizması');
      }
      case 'bars': {
        const { items, title, yStart = 0 } = spec;
        const maxVal = Math.max(...items.map(i => i.v));
        const span = Math.max(1, maxVal - yStart);
        const step = 248 / items.length;
        const colors = ['#0284c7', '#059669', '#f59e0b', '#e11d48'];
        return wrap(360, 160, `
          <rect width="360" height="160" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || 'Sütun Grafiği'}</text>
          <line x1="46" y1="130" x2="322" y2="130" stroke="#334155" stroke-width="2"/>
          <line x1="46" y1="36" x2="46" y2="130" stroke="#334155" stroke-width="2"/>
          <text x="40" y="133" text-anchor="end" font-size="10" font-weight="800" fill="${yStart>0?'#e11d48':'#334155'}">${yStart}</text>
          ${items.map((it, idx) => {
            const bh = Math.max(12, Math.round(((it.v - yStart) / span) * 78));
            const x = 62 + idx * step;
            return `
              <rect x="${x}" y="${130 - bh}" width="36" height="${bh}" rx="4" fill="${colors[idx % colors.length]}"/>
              <text x="${x + 18}" y="${124 - bh}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">${it.v}</text>
              <text x="${x + 18}" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${it.k}</text>
            `;
          }).join('')}
        `, title || 'Sütun grafiği');
      }
      case 'lineChart': {
        const { items, title } = spec;
        const vals = items.map(i => i.v);
        const minV = Math.min(...vals, 0);
        const maxV = Math.max(...vals);
        const span = Math.max(1, maxV - minV);
        const pts = items.map((it, idx) => {
          const x = 58 + (254 * idx) / Math.max(1, items.length - 1);
          const y = 122 - ((it.v - minV) / span) * 76;
          return { x, y, ...it };
        });
        return wrap(360, 158, `
          <rect width="360" height="158" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || 'Çizgi Grafiği'}</text>
          <line x1="42" y1="128" x2="328" y2="128" stroke="#334155" stroke-width="2"/>
          <line x1="42" y1="36" x2="42" y2="128" stroke="#334155" stroke-width="2"/>
          <polyline points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="none" stroke="#0284c7" stroke-width="3"/>
          ${pts.map(p => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#e11d48"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${p.v}</text>
            <text x="${p.x.toFixed(1)}" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${p.k}</text>
          `).join('')}
        `, title || 'Çizgi grafiği');
      }
      case 'pie': {
        const { slices, title } = spec;
        let angle = -90;
        const colors = ['#0284c7', '#059669', '#f59e0b', '#e11d48'];
        const paths = slices.map((s, i) => {
          const a1 = (angle * Math.PI) / 180;
          const a2 = ((angle + s.deg) * Math.PI) / 180;
          const large = s.deg > 180 ? 1 : 0;
          const r = 49;
          const x1 = 96 + r * Math.cos(a1), y1 = 84 + r * Math.sin(a1);
          const x2 = 96 + r * Math.cos(a2), y2 = 84 + r * Math.sin(a2);
          angle += s.deg;
          return `<path d="M96,84 L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${colors[i % colors.length]}" stroke="#fff" stroke-width="1.8"/>`;
        }).join('');
        const legend = slices.map((s, i) => `
          <rect x="170" y="${42 + i*25}" width="12" height="12" rx="3" fill="${colors[i % colors.length]}"/>
          <text x="188" y="${52 + i*25}" font-size="11.5" font-weight="800" fill="#0f172a">${s.label}: ${s.text || (s.deg + '°')}</text>
        `).join('');
        return wrap(360, 150, `
          <rect width="360" height="150" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || 'Daire Grafiği'}</text>
          ${paths}${legend}
        `, title || 'Daire grafiği');
      }
      case 'cubesPlan': {
        const { grid, title } = spec;
        const size = 36;
        const cols = grid[0].length;
        const ox = (360 - cols * size) / 2;
        const oy = 42;
        let cells = '';
        grid.forEach((row, r) => row.forEach((val, c) => {
          if (val > 0) {
            cells += `<rect x="${ox + c*size}" y="${oy + r*size}" width="${size}" height="${size}" fill="#0284c7" stroke="#fff" stroke-width="2" rx="5"/>
            <text x="${ox + c*size + size/2}" y="${oy + r*size + 23}" text-anchor="middle" font-size="15.5" font-weight="900" fill="#fff">${val}</text>`;
          }
        }));
        return wrap(360, 145, `
          <rect width="360" height="145" rx="12" fill="#f0f9ff"/>
          <text x="180" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || 'Üstten Görünüm (Kat Planı)'}</text>
          ${cells}
        `, 'Eş küpler kat planı');
      }
      case 'probBag': {
        const { balls, title } = spec; // [{ color, hex, count }]
        const total = balls.reduce((a, b) => a + b.count, 0);
        return wrap(360, 134, `
          <rect width="360" height="134" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title || `Torbadaki Özdeş Toplar (Toplam: ${total})`}</text>
          ${balls.map((b, i) => {
            const cx = 74 + i * (212 / Math.max(1, balls.length - 1));
            return `
              <circle cx="${cx}" cy="72" r="24" fill="${b.hex}" stroke="#0f172a" stroke-width="1.8"/>
              <text x="${cx}" y="77" text-anchor="middle" font-size="15" font-weight="900" fill="${b.text || '#fff'}">${b.count}</text>
              <text x="${cx}" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${b.color}</text>
            `;
          }).join('')}
        `, 'Olasılık torbası');
      }
      case 'unitTable': {
        const { rows, title } = spec; // [['A','2,4 km'],['B','1850 m']]
        return wrap(360, 44 + rows.length * 28, `
          <rect width="360" height="${44 + rows.length * 28}" rx="12" fill="#f0f9ff"/>
          <text x="180" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">${title}</text>
          ${rows.map((r, i) => `
            <rect x="28" y="${32 + i*26}" width="304" height="24" rx="5" fill="${i%2===0?'#ffffff':'#e0f2fe'}" stroke="#bae6fd"/>
            <text x="44" y="${48 + i*26}" font-size="11.5" font-weight="800" fill="#0f172a">${r[0]}</text>
            <text x="316" y="${48 + i*26}" text-anchor="end" font-size="11.5" font-weight="900" fill="#0284c7">${r[1]}</text>
          `).join('')}
        `, title || 'Veri tablosu');
      }
      case 'coordGraph': {
        // Esnek analitik koordinat düzlemi: doğru, mutlak değer (V), parabol, üstel, logaritma, sinüs/kosinüs
        const {
          title = 'Fonksiyon Grafiği',
          xMin = -5, xMax = 5, yMin = -4, yMax = 5,
          curves = [], // [{ fn: 'line'|'abs'|'quad'|'sin'|'cos'|'exp'|'log', a, b, c, r, k, m, color, dashed, label }]
          points = [], // [{ x, y, label, color, dx, dy }]
          xTicks = null, yTicks = null
        } = spec;
        const W = 360, H = 196;
        const padL = 34, padR = 20, padT = 32, padB = 24;
        const pw = W - padL - padR, ph = H - padT - padB;
        const mapX = (x) => padL + ((x - xMin) / (xMax - xMin)) * pw;
        const mapY = (y) => padT + ((yMax - y) / (yMax - yMin)) * ph;

        const ox = mapX(0), oy = mapY(0);
        let grid = '';
        const xt = xTicks || Array.from({ length: Math.floor(xMax) - Math.ceil(xMin) + 1 }, (_, i) => Math.ceil(xMin) + i);
        const yt = yTicks || Array.from({ length: Math.floor(yMax) - Math.ceil(yMin) + 1 }, (_, i) => Math.ceil(yMin) + i);
        xt.forEach((v) => {
          const px = mapX(v);
          grid += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${H - padB}" stroke="#e2e8f0" stroke-width="1"/>`;
          if (v !== 0 && px > padL + 4 && px < W - padR - 4) {
            const ly = Math.min(H - padB + 13, Math.max(padT + 12, oy + 14));
            grid += `<text x="${px.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">${v}</text>`;
          }
        });
        yt.forEach((v) => {
          const py = mapY(v);
          grid += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${W - padR}" y2="${py.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`;
          if (v !== 0 && py > padT + 4 && py < H - padB - 4) {
            const lx = Math.max(padL - 5, Math.min(W - padR - 14, ox - 6));
            grid += `<text x="${lx.toFixed(1)}" y="${(py + 3).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">${v}</text>`;
          }
        });

        const evalCurve = (c, x) => {
          const a = c.a ?? 1, b = c.b ?? 0, k = c.k ?? 0, r = c.r ?? 0, m = c.m ?? 1;
          if (c.fn === 'line') return a * x + b;
          if (c.fn === 'abs') return a * Math.abs(m * x - r) + k;
          if (c.fn === 'quad') return a * (x - r) * (x - r) + k;
          if (c.fn === 'sin') return a * Math.sin(m * x + r) + k;
          if (c.fn === 'cos') return a * Math.cos(m * x + r) + k;
          if (c.fn === 'exp') return a * Math.pow(b || 2, x - r) + k;
          if (c.fn === 'log') {
            const arg = x - r;
            if (arg <= 0.05) return NaN;
            return a * (Math.log(arg) / Math.log(b || 2)) + k;
          }
          return NaN;
        };

        let paths = '';
        curves.forEach((c) => {
          const segs = [];
          let curr = [];
          const steps = 110;
          for (let i = 0; i <= steps; i++) {
            const x = xMin + ((xMax - xMin) * i) / steps;
            const y = evalCurve(c, x);
            if (!Number.isFinite(y) || y < yMin - 0.35 || y > yMax + 0.35) {
              if (curr.length > 1) segs.push(curr);
              curr = [];
            } else {
              curr.push(`${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`);
            }
          }
          if (curr.length > 1) segs.push(curr);
          segs.forEach((pts) => {
            paths += `<polyline points="${pts.join(' ')}" fill="none" stroke="${c.color || '#0284c7'}" stroke-width="${c.dashed ? 2 : 2.8}" ${c.dashed ? 'stroke-dasharray="5,4"' : ''}/>`;
          });
          if (c.label) {
            const lx = mapX(c.lx ?? (xMax - 0.9));
            const ly = mapY(c.ly ?? (yMax - 0.6));
            paths += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="900" fill="${c.color || '#0284c7'}">${c.label}</text>`;
          }
        });

        const ptsSvg = points.map((p) => {
          const px = mapX(p.x), py = mapY(p.y);
          return `
            <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.6" fill="${p.color || '#e11d48'}" stroke="#fff" stroke-width="1.4"/>
            ${p.label ? `<text x="${(px + (p.dx ?? 8)).toFixed(1)}" y="${(py + (p.dy ?? -8)).toFixed(1)}" font-size="10.5" font-weight="900" fill="${p.color || '#e11d48'}">${p.label}</text>` : ''}
          `;
        }).join('');

        return wrap(W, H, `
          <rect width="${W}" height="${H}" rx="12" fill="#f0f9ff"/>
          <text x="${W / 2}" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <rect x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
          ${grid}
          ${oy >= padT && oy <= H - padB ? `<line x1="${padL}" y1="${oy.toFixed(1)}" x2="${W - padR}" y2="${oy.toFixed(1)}" stroke="#0f172a" stroke-width="1.8"/><text x="${W - padR + 7}" y="${(oy + 4).toFixed(1)}" font-size="10.5" font-weight="900" fill="#0f172a">x</text>` : ''}
          ${ox >= padL && ox <= W - padR ? `<line x1="${ox.toFixed(1)}" y1="${padT}" x2="${ox.toFixed(1)}" y2="${H - padB}" stroke="#0f172a" stroke-width="1.8"/><text x="${(ox + 6).toFixed(1)}" y="${padT + 10}" font-size="10.5" font-weight="900" fill="#0f172a">y</text>` : ''}
          ${paths}
          ${ptsSvg}
        `, title);
      }
      case 'rightTriangle': {
        const { title = 'Dik Üçgen', opp = 'a', adj = 'b', hyp = 'c', angle = 'α', verts = ['A', 'B', 'C'] } = spec;
        return wrap(360, 166, `
          <rect width="360" height="166" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <polygon points="74,136 276,136 276,44" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.8"/>
          <rect x="262" y="122" width="14" height="14" fill="none" stroke="#0c4a6e" stroke-width="2"/>
          <path d="M 110 136 A 36 36 0 0 0 106 121" fill="none" stroke="#e11d48" stroke-width="2.4"/>
          <text x="118" y="130" font-size="12.5" font-weight="900" fill="#e11d48">${angle}</text>
          <text x="62" y="142" font-size="12" font-weight="900" fill="#0f172a">${verts[0]}</text>
          <text x="284" y="142" font-size="12" font-weight="900" fill="#0f172a">${verts[1]}</text>
          <text x="284" y="46" font-size="12" font-weight="900" fill="#0f172a">${verts[2]}</text>
          <text x="176" y="154" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">${adj}</text>
          <text x="290" y="94" font-size="12.5" font-weight="900" fill="#e11d48">${opp}</text>
          <text x="158" y="78" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284c7">${hyp}</text>
        `, title);
      }
      case 'obliqueTriangle': {
        const {
          title = 'Üçgen', left = '', right = '', base = '',
          topAngle = '', leftAngle = '', rightAngle = '',
          cevian = null // { label, baseLeft, baseRight, type: 'bisector'|'median'|'line' }
        } = spec;
        const ax = 172, ay = 40, bx = 66, by = 136, cx = 294, cy = 136;
        const dx = 166, dy = 136;
        return wrap(360, 168, `
          <rect width="360" height="168" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>
          ${cevian ? `<line x1="${ax}" y1="${ay}" x2="${dx}" y2="${dy}" stroke="#e11d48" stroke-width="2.4" ${cevian.dashed ? 'stroke-dasharray="5,3"' : ''}/>` : ''}
          <text x="${ax}" y="${ay - 7}" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">A</text>
          <text x="${bx - 12}" y="${by + 4}" font-size="12" font-weight="900" fill="#0f172a">B</text>
          <text x="${cx + 8}" y="${cy + 4}" font-size="12" font-weight="900" fill="#0f172a">C</text>
          ${cevian ? `<text x="${dx}" y="${dy + 14}" text-anchor="middle" font-size="11" font-weight="900" fill="#e11d48">D</text>` : ''}
          ${left ? `<text x="104" y="84" text-anchor="end" font-size="12" font-weight="900" fill="#0c4a6e">${left}</text>` : ''}
          ${right ? `<text x="246" y="84" font-size="12" font-weight="900" fill="#0c4a6e">${right}</text>` : ''}
          ${base && !cevian ? `<text x="180" y="155" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">${base}</text>` : ''}
          ${cevian && cevian.baseLeft ? `<text x="116" y="154" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">${cevian.baseLeft}</text>` : ''}
          ${cevian && cevian.baseRight ? `<text x="230" y="154" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">${cevian.baseRight}</text>` : ''}
          ${cevian && cevian.label ? `<text x="176" y="102" font-size="11.5" font-weight="900" fill="#e11d48">${cevian.label}</text>` : ''}
          ${topAngle ? `<text x="${ax}" y="${ay + 22}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#e11d48">${topAngle}</text>` : ''}
          ${leftAngle ? `<text x="${bx + 24}" y="${by - 8}" font-size="11.5" font-weight="900" fill="#e11d48">${leftAngle}</text>` : ''}
          ${rightAngle ? `<text x="${cx - 32}" y="${cy - 8}" font-size="11.5" font-weight="900" fill="#e11d48">${rightAngle}</text>` : ''}
        `, title);
      }
      case 'quadShape': {
        const { variant = 'trapezoid', title = 'Dörtgen', labels = {} } = spec;
        if (variant === 'trapezoid') {
          return wrap(360, 162, `
            <rect width="360" height="162" rx="12" fill="#f0f9ff"/>
            <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
            <polygon points="118,46 242,46 286,132 74,132" fill="#bae6fd" stroke="#0284c7" stroke-width="2.6"/>
            <line x1="118" y1="46" x2="118" y2="132" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="180" y="39" text-anchor="middle" font-size="12" font-weight="900" fill="#0c4a6e">${labels.top || 'c'}</text>
            <text x="180" y="150" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">${labels.bottom || 'a'}</text>
            <text x="126" y="94" font-size="12" font-weight="900" fill="#e11d48">${labels.h || 'h'}</text>
            ${labels.left ? `<text x="82" y="88" text-anchor="end" font-size="11.5" font-weight="800" fill="#334155">${labels.left}</text>` : ''}
            ${labels.right ? `<text x="276" y="88" font-size="11.5" font-weight="800" fill="#334155">${labels.right}</text>` : ''}
          `, title);
        }
        if (variant === 'rhombus') {
          return wrap(360, 162, `
            <rect width="360" height="162" rx="12" fill="#f0f9ff"/>
            <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
            <polygon points="180,38 278,92 180,146 82,92" fill="#fef3c7" stroke="#d97706" stroke-width="2.6"/>
            <line x1="180" y1="38" x2="180" y2="146" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
            <line x1="82" y1="92" x2="278" y2="92" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,3"/>
            <rect x="180" y="80" width="11" height="11" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            <text x="234" y="60" font-size="12" font-weight="900" fill="#b45309">${labels.side || ''}</text>
            <text x="136" y="86" font-size="11.5" font-weight="900" fill="#0284c7">${labels.d1 || ''}</text>
            <text x="192" y="120" font-size="11.5" font-weight="900" fill="#e11d48">${labels.d2 || ''}</text>
          `, title);
        }
        if (variant === 'orthQuad') {
          return wrap(360, 162, `
            <rect width="360" height="162" rx="12" fill="#f0f9ff"/>
            <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
            <polygon points="168,38 278,94 168,146 82,94" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.6"/>
            <line x1="168" y1="38" x2="168" y2="146" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
            <line x1="82" y1="94" x2="278" y2="94" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
            <rect x="168" y="82" width="11" height="11" fill="none" stroke="#e11d48" stroke-width="1.8"/>
            <text x="114" y="62" font-size="12.5" font-weight="900" fill="#0c4a6e">${labels.a || 'a'}</text>
            <text x="234" y="62" font-size="12.5" font-weight="900" fill="#0c4a6e">${labels.b || 'b'}</text>
            <text x="234" y="132" font-size="12.5" font-weight="900" fill="#0c4a6e">${labels.c || 'c'}</text>
            <text x="114" y="132" font-size="12.5" font-weight="900" fill="#e11d48">${labels.d || 'x'}</text>
          `, title);
        }
        // rectGrid: birim kareli ızgarada açı (12. sınıf tan(a+b) soruları için!)
        const cols = spec.cols || 4, rows = spec.rows || 3, cell = 32;
        const ox = (360 - cols * cell) / 2, oy = 38;
        let cells = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            cells += `<rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell}" height="${cell}" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>`;
          }
        }
        const segs = (spec.lines || []).map((ln) =>
          `<line x1="${ox + ln[0] * cell}" y1="${oy + ln[1] * cell}" x2="${ox + ln[2] * cell}" y2="${oy + ln[3] * cell}" stroke="${ln[4] || '#e11d48'}" stroke-width="2.8"/>`
        ).join('');
        const texts = (spec.marks || []).map((m) =>
          `<text x="${ox + m.x * cell}" y="${oy + m.y * cell}" text-anchor="middle" font-size="12.5" font-weight="900" fill="${m.color || '#0284c7'}">${m.t}</text>`
        ).join('');
        return wrap(360, oy + rows * cell + 22, `
          <rect width="360" height="${oy + rows * cell + 22}" rx="12" fill="#f0f9ff"/>
          <text x="180" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          ${cells}${segs}${texts}
        `, title);
      }
      case 'scatterPlot': {
        const { title = 'Saçılım Grafiği', xLabel = 'x', yLabel = 'y', pts = [], trend = null, outlier = null } = spec;
        const x0 = 48, x1 = 330, y0 = 136, y1 = 36;
        const sx = (v) => x0 + (v / 10) * (x1 - x0);
        const sy = (v) => y0 - (v / 10) * (y0 - y1);
        return wrap(360, 168, `
          <rect width="360" height="168" rx="12" fill="#f0f9ff"/>
          <text x="180" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <rect x="${x0}" y="${y1}" width="${x1 - x0}" height="${y0 - y1}" fill="#fff" stroke="#cbd5e1"/>
          <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>
          <line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>
          ${trend ? `<line x1="${sx(trend[0]).toFixed(1)}" y1="${sy(trend[1]).toFixed(1)}" x2="${sx(trend[2]).toFixed(1)}" y2="${sy(trend[3]).toFixed(1)}" stroke="#059669" stroke-width="2.2" stroke-dasharray="5,3"/>` : ''}
          ${pts.map(([x, y]) => `<circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="4.2" fill="#0284c7"/>`).join('')}
          ${outlier ? `<circle cx="${sx(outlier[0]).toFixed(1)}" cy="${sy(outlier[1]).toFixed(1)}" r="5.5" fill="#e11d48" stroke="#fff" stroke-width="1.5"/><text x="${(sx(outlier[0]) + 8).toFixed(1)}" y="${(sy(outlier[1]) + 4).toFixed(1)}" font-size="10.5" font-weight="900" fill="#e11d48">${outlier[2] || 'K'}</text>` : ''}
          <text x="${(x0 + x1) / 2}" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">${xLabel}</text>
          <text x="18" y="${(y0 + y1) / 2}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155" transform="rotate(-90 18 ${(y0 + y1) / 2})">${yLabel}</text>
        `, title);
      }
      case 'twoWayTable': {
        const { title = 'Çift Yönlü Tablo', headers = [], rows = [] } = spec;
        const cols = headers.length;
        const W = 360, tableW = 324, ox = 18, rowH = 27;
        const colW = tableW / cols;
        const H = 40 + (rows.length + 1) * rowH + 10;
        return wrap(W, H, `
          <rect width="${W}" height="${H}" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <rect x="${ox}" y="30" width="${tableW}" height="${rowH}" rx="5" fill="#0284c7"/>
          ${headers.map((h, i) => `<text x="${(ox + i * colW + colW / 2).toFixed(1)}" y="48" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${h}</text>`).join('')}
          ${rows.map((r, ri) => `
            <rect x="${ox}" y="${30 + (ri + 1) * rowH}" width="${tableW}" height="${rowH}" fill="${ri === rows.length - 1 ? '#e0f2fe' : (ri % 2 === 0 ? '#ffffff' : '#f8fafc')}" stroke="#cbd5e1" stroke-width="0.9"/>
            ${r.map((cell, ci) => `<text x="${(ox + ci * colW + colW / 2).toFixed(1)}" y="${48 + (ri + 1) * rowH}" text-anchor="middle" font-size="11" font-weight="${ci === 0 || ri === rows.length - 1 ? '900' : '700'}" fill="${ci === cols - 1 ? '#e11d48' : '#0f172a'}">${cell}</text>`).join('')}
          `).join('')}
        `, title);
      }
      case 'intervalLine': {
        const { title = 'Aralık Gösterimi', min = -4, max = 6, segs = [] } = spec;
        // segs: [{ from, to, leftClosed, rightClosed, color, label }]
        const x1 = 36, x2 = 324, y = 76;
        const map = (v) => x1 + ((v - min) / (max - min)) * (x2 - x1);
        return wrap(360, 126, `
          <rect width="360" height="126" rx="12" fill="#f0f9ff"/>
          <text x="180" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <line x1="22" y1="${y}" x2="338" y2="${y}" stroke="#334155" stroke-width="2.2"/>
          <polygon points="342,${y} 333,${y - 5} 333,${y + 5}" fill="#334155"/>
          <polygon points="18,${y} 27,${y - 5} 27,${y + 5}" fill="#334155"/>
          ${segs.map((s) => {
            const sx1 = s.from === -Infinity ? 26 : map(s.from);
            const sx2 = s.to === Infinity ? 334 : map(s.to);
            const col = s.color || '#0284c7';
            return `
              <line x1="${sx1.toFixed(1)}" y1="${y}" x2="${sx2.toFixed(1)}" y2="${y}" stroke="${col}" stroke-width="6"/>
              ${s.from !== -Infinity ? `<circle cx="${sx1.toFixed(1)}" cy="${y}" r="5.5" fill="${s.leftClosed ? col : '#fff'}" stroke="${col}" stroke-width="2.4"/><text x="${sx1.toFixed(1)}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">${s.from}</text>` : ''}
              ${s.to !== Infinity ? `<circle cx="${sx2.toFixed(1)}" cy="${y}" r="5.5" fill="${s.rightClosed ? col : '#fff'}" stroke="${col}" stroke-width="2.4"/><text x="${sx2.toFixed(1)}" y="${y + 24}" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">${s.to}</text>` : ''}
              ${s.label ? `<text x="${((sx1 + sx2) / 2).toFixed(1)}" y="${y - 16}" text-anchor="middle" font-size="11.5" font-weight="900" fill="${col}">${s.label}</text>` : ''}
            `;
          }).join('')}
        `, title);
      }
      case 'unitCircle': {
        const { title = 'Birim Çember', deg = 60, pointLabel = 'P(cos α, sin α)' } = spec;
        const cx = 180, cy = 96, r = 56;
        const rad = (deg * Math.PI) / 180;
        const px = cx + r * Math.cos(rad);
        const py = cy - r * Math.sin(rad);
        return wrap(360, 174, `
          <rect width="360" height="174" rx="12" fill="#f0f9ff"/>
          <text x="180" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0c4a6e">${title}</text>
          <line x1="92" y1="${cy}" x2="268" y2="${cy}" stroke="#334155" stroke-width="1.6"/>
          <line x1="${cx}" y1="30" x2="${cx}" y2="162" stroke="#334155" stroke-width="1.6"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(56,189,248,0.12)" stroke="#0284c7" stroke-width="2.4"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#e11d48" stroke-width="2.6"/>
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${px.toFixed(1)}" y2="${cy}" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/>
          <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.8" fill="#e11d48"/>
          <text x="${(px + (px >= cx ? 10 : -10)).toFixed(1)}" y="${(py - 8).toFixed(1)}" text-anchor="${px >= cx ? 'start' : 'end'}" font-size="11" font-weight="900" fill="#e11d48">${pointLabel}</text>
          <text x="244" y="${cy + 14}" font-size="10.5" font-weight="800" fill="#475569">1</text>
          <text x="${cx + 6}" y="42" font-size="10.5" font-weight="800" fill="#475569">1</text>
        `, title);
      }
      default:
        return '';
    }
  }

  return {
    getTopicSvg: (topicId) => (library[topicId] ? library[topicId]() : ''),
    renderQuestionVisual
  };
})();
