/**
 * Dynamic Result-Driven CTA Engine (2026 CRO Standard — SP10 CapGain US)
 * Personalizes inline Gumroad CTAs with live calculated numbers + "Type 0 for Free Lite"
 * + UTM tracking + GoatCounter event:true firing on click.
 */
(function () {
  "use strict";
  const UTM = "?utm_source=web&utm_medium=capgain&utm_campaign=sp10-result-cta";
  const RULES = [
    {
      slot: "stocks",
      id: "stNetProceeds",
      evSlug: "gumroad-lite-stocks",
      tpl: "Track your {val} net proceeds, 366-day lots & TLH",
      sub: "Type 0 for Free Lite ($0) or $19 Full Wealth OS · Zero subscriptions — tax-lot countdown, realized losses & net worth Google Sheet.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-personal-finance-wealth-os-2026" + UTM
    },
    {
      slot: "realestate",
      id: "reNetCash",
      evSlug: "gumroad-lite-realestate",
      tpl: "Track your {val} sale equity, Schedule E & 1031 deals",
      sub: "Type 0 for Free Lite ($0) or $24 Full Rental Property OS · Zero subscriptions — basis improvements, depreciation & 1031 log.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-rental-property-schedule-e-brrrr-os-2026" + UTM
    },
    {
      slot: "wait",
      id: "wtBreakevenDrop",
      evSlug: "gumroad-lite-wait",
      tpl: "Use your {val} cushion & track 366-day holding dates",
      sub: "Type 0 for Free Lite ($0) or $19 Full Wealth OS · Zero subscriptions — flags which stock/crypto lots cross into Long-Term rates.",
      btn: "Type 0 for Free Lite &rarr;",
      url: "https://897833387907.gumroad.com/l/us-personal-finance-wealth-os-2026" + UTM
    }
  ];

  function trackCtaClick(rule, valText) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({
          path: "click/capgain/" + rule.evSlug,
          title: "CapGain CTA " + rule.slot + " (" + valText + ")",
          event: true
        });
      }
    } catch (_) {}
  }

  function syncRule(rule) {
    const src = document.getElementById(rule.id);
    const box = document.querySelector('[data-result-cta="' + rule.slot + '"]');
    if (!src || !box) return;
    const raw = (src.textContent || "").trim();
    if (!raw) return;
    const headline = rule.tpl.replace("{val}", raw);
    if (box.dataset.lastDynamicHeadline === headline && box.querySelector('[data-sp10-cta-link="1"]')) return;
    box.dataset.lastDynamicHeadline = headline;
    box.innerHTML =
      '<div class="result-cta-copy">' +
        '<span class="result-cta-kicker">Optional Google Sheets Companion</span>' +
        '<strong>' + headline + '</strong>' +
        '<span class="result-cta-sub">' + rule.sub + '</span>' +
      '</div>' +
      '<div class="result-cta-action">' +
        '<a class="btn btn-primary btn-sm" data-sp10-cta-link="1" href="' + rule.url + '" target="_blank" rel="noopener noreferrer">' + rule.btn + '</a>' +
      '</div>';

    const link = box.querySelector('[data-sp10-cta-link="1"]');
    if (link) {
      link.addEventListener("click", function () {
        trackCtaClick(rule, raw);
      });
    }
  }

  function syncAll() {
    RULES.forEach(syncRule);
  }

  function boot() {
    syncAll();
    const obs = new MutationObserver(syncAll);
    RULES.forEach(function (r) {
      const el = document.getElementById(r.id);
      if (el) obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
    document.addEventListener("input", function () { setTimeout(syncAll, 20); });
    document.addEventListener("change", function () { setTimeout(syncAll, 20); });
    document.addEventListener("click", function () { setTimeout(syncAll, 40); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 50); });
  } else {
    setTimeout(boot, 50);
  }
})();
