// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.tiboartistepeintre.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.tiboartistepeintre.com/","title_tag":"Artiste peintre Terrebonne | TIBO","meta_description":"TIBO, artiste peintre à Terrebonne. Portfolio artistique d'œuvres d'art contemporaines et peinture abstraite. Découvrez galeries d'art Terrebonne et expositions."},{"page_url":"https://www.tiboartistepeintre.com/copie-de-artiste","title_tag":"Démarche artistique Tibo | TIBO","meta_description":"Démarche artistique de TIBO: composition picturale, techniques de peinture et expérimentations. Peinture abstraite et semi-abstraite guidant le processus créatif."},{"page_url":"https://www.tiboartistepeintre.com/copie-de-demarche-artistique","title_tag":"CV & Expositions d'art Terrebonne | TIBO","meta_description":"CV de TIBO: publications, prix et expositions d'art Terrebonne. Œuvres d'art contemporaines en collections publiques et privées; galeries d'art et symposiums."},{"page_url":"https://www.tiboartistepeintre.com/shop-1","title_tag":"Boutique Œuvres d'art contemporaines | TIBO","meta_description":"Boutique de TIBO: œuvres d'art contemporaines à vendre. Découvrez peinture abstraite, portfolio artistique et techniques de peinture. Achat et demandes d'expositions."},{"page_url":"https://www.tiboartistepeintre.com/contact","title_tag":"Contact - Artiste peintre Terrebonne | TIBO","meta_description":"Contactez TIBO, artiste peintre à Terrebonne. Pour expositions d'art Terrebonne, achats d'œuvres d'art contemporaines, collaborations ou renseignements sur techniques de peinture."},{"page_url":"https://www.tiboartistepeintre.com/membres","title_tag":"Membres - Portfolio artistique | TIBO","meta_description":"Espace membres: accès au portfolio artistique de TIBO. Parcourez compositions picturales, peintures abstraites et découvrez expositions et galeries d'art Terrebonne."},{"page_url":"https://www.tiboartistepeintre.com/plans-pricing","title_tag":"Formules et tarifs - Artiste peintre Terrebonne | TIBO","meta_description":"Formules et tarifs pour acquisitions d'œuvres, expositions et commandes. Services de l'artiste peintre TIBO: composition picturale, techniques de peinture et consultations."}],"keywords":["artiste peintre terrebonne","démarche artistique tibo","peinture abstraite","galeries d'art terrebonne","œuvres d'art contemporaines","expositions d'art terrebonne","composition picturale","art visuel québec","techniques de peinture","portfolio artistique"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "TIBO, artiste peintre",
  "url": "https://www.tiboartistepeintre.com/",
  "description": "Je suis en quête permanente de nouvelles façons d'innover et d'ajouter de la profondeur à mon travail. Explorez mon portfolio mis à jour pour découvrir les influences et l'inspiration derrière certaines de mes réalisations et contactez-moi si vous souhaitez collaborer avec moi.",
  "logo": "https://static.wixstatic.com/media/a119a2_04be316cdff74da9a11d71f6f89a97c9%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/a119a2_04be316cdff74da9a11d71f6f89a97c9%7Emv2.jpg",
  "image": "https://static.wixstatic.com/media/a119a2_04be316cdff74da9a11d71f6f89a97c9%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/a119a2_04be316cdff74da9a11d71f6f89a97c9%7Emv2.jpg",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+15147070422",
      "contactType": "customer service",
      "email": "annethibo@hotmail.com",
      "areaServed": "CA",
      "availableLanguage": "fr"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Boutique - Œuvres disponibles",
    "itemListElement": [
      {
        "@type": "Product",
        "name": "Encore et encore...",
        "offers": {
          "@type": "Offer",
          "price": "475.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "C'est pas chaud ce matin",
        "offers": {
          "@type": "Offer",
          "price": "95.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Bienvenue chez-nous",
        "offers": {
          "@type": "Offer",
          "price": "95.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Un petit matin tranquille",
        "offers": {
          "@type": "Offer",
          "price": "95.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "C'est toute une rambarde",
        "offers": {
          "@type": "Offer",
          "price": "200.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "J'aime ça quand ça bouge",
        "offers": {
          "@type": "Offer",
          "price": "200.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Les filles",
        "offers": {
          "@type": "Offer",
          "price": "350.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Tu t'en vas ou mon Pierro",
        "offers": {
          "@type": "Offer",
          "price": "350.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Un petit lundi d'automne",
        "offers": {
          "@type": "Offer",
          "price": "775.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Voyez-vous ce que je vois?",
        "offers": {
          "@type": "Offer",
          "price": "300.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Un peu de fraicheur",
        "offers": {
          "@type": "Offer",
          "price": "775.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Que voyez-vous Odile",
        "offers": {
          "@type": "Offer",
          "price": "1400.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Donnez-vous la peine d'entrer",
        "offers": {
          "@type": "Offer",
          "price": "95.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Je suis toute à l'envers",
        "offers": {
          "@type": "Offer",
          "price": "95.00",
          "priceCurrency": "CAD"
        }
      },
      {
        "@type": "Product",
        "name": "Voyez-vous ce que je vois?",
        "offers": {
          "@type": "Offer",
          "price": "300.00",
          "priceCurrency": "CAD"
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
