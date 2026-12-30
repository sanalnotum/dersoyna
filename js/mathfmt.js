/**
 * Kar Zirvesi Matematik 3D — Profesyonel Matematik Yazım (Tipografi) Motoru
 * Kesirleri (a/b → dikey kesir), karekökleri (√(...) → üst çizgili kök),
 * devirli ondalıkları (ov(3) → üst çizgili), üs/alt indisleri çevrimdışı olarak
 * ders kitabı ve MEB sınav kâğıdı kalitesinde HTML'e dönüştürür.
 */
window.KarZirvesi = window.KarZirvesi || {};

window.KarZirvesi.MathFmt = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Özel matematik sözdizimi:
   * - \frac{pay}{payda}  → dikey kesir
   * - \sqrt{iç}          → üst çizgili karekök
   * - \ov{rakam}         → devirli ondalık üst çizgisi
   * - ^{üs}              → üst indis
   * - _{alt}             → alt indis
   * - Ayrıca düz metindeki ², ³, √12 gibi standart gösterimleri de korur/güzelleştirir.
   */
  function format(raw) {
    if (raw == null) return '';
    let s = escapeHtml(raw);

    // İç içe üs, indis, devirli, kök (kare/n. derece) ve kesir ifadelerini en içten dışa doğru çöz
    let guard = 0;
    while ((s.includes('\\frac{') || s.includes('\\sqrt{') || s.includes('\\sqrt[') || s.includes('\\ov{') || s.includes('^{') || s.includes('_{')) && guard++ < 40) {
      const prev = s;
      s = s.replace(/\^\{([^{}]*)\}/g, (_, sup) => `<sup class="m-sup">${sup}</sup>`);
      s = s.replace(/_\{([^{}]*)\}/g, (_, sub) => `<sub class="m-sub">${sub}</sub>`);
      s = s.replace(/\\ov\{([^{}]*)\}/g, (_, d) => `<span class="m-ov">${d}</span>`);
      s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]*)\}/g, (_, deg, inner) =>
        `<span class="m-sqrt"><sup class="m-rad-deg">${deg}</sup><span class="m-rad-sign">√</span><span class="m-radicand">${inner}</span></span>`
      );
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, (_, inner) =>
        `<span class="m-sqrt"><span class="m-rad-sign">√</span><span class="m-radicand">${inner}</span></span>`
      );
      s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, num, den) =>
        `<span class="m-frac"><span class="m-num">${num}</span><span class="m-den">${den}</span></span>`
      );
      if (s === prev) break;
    }

    // Düz √sayı veya √(ifade) gösterimlerini de üst çizgili köke çevir (ör. √18, √1,44)
    s = s.replace(/√(\d+(?:,\d+)?)/g, (_, num) =>
      `<span class="m-sqrt"><span class="m-rad-sign">√</span><span class="m-radicand">${num}</span></span>`
    );

    // Kalın vurgu **...**
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    return s;
  }

  return { format };
})();
