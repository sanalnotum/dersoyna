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
    `, 'Cebirsel ifade parçaları')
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
      default:
        return '';
    }
  }

  return {
    getTopicSvg: (topicId) => (library[topicId] ? library[topicId]() : ''),
    renderQuestionVisual
  };
})();
