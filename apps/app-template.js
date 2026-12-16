(function () {
  "use strict";

  function el(tag, className, text) {
    var item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function link(label, href, className) {
    var a = el("a", className, label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function render() {
    var mount = document.getElementById("app-root");
    var apps = window.PROPLAZA_APPS || [];
    var app = apps.find(function (item) { return item.id === mount?.dataset.appId; });
    if (!mount || !app) {
      if (mount) mount.textContent = "No encontramos la ficha solicitada.";
      return;
    }

    var lang = document.documentElement.lang === "en" ? "en" : "es";
    var english = lang === "en";
    var features = english && app.featuresEn ? app.featuresEn : app.features;
    var main = el("main", "max-w-4xl mx-auto px-5 py-8 md:py-12");
    var header = el("header", "flex items-center justify-between gap-4 mb-10");
    var brand = el("a", "font-bold text-lg tracking-tight text-slate-700", "ProPlaza");
    brand.href = "../../index.html";
    brand.target = "_self";
    header.appendChild(brand);
    header.appendChild(link(english ? "Visit website" : "Visitar sitio web", app.url, "text-sm font-semibold text-teal-700"));
    var languageButton = el("button", "rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700", english ? "🇬🇧 EN" : "🇪🇸 ES");
    languageButton.type = "button";
    languageButton.addEventListener("click", function () {
      document.documentElement.lang = english ? "es" : "en";
      render();
    });
    header.appendChild(languageButton);
    main.appendChild(header);

    var intro = el("section", "rounded-3xl bg-white border border-slate-200 p-6 md:p-9 shadow-sm");
    intro.appendChild(el("p", "text-xs font-bold uppercase tracking-[.2em] text-teal-700 mb-3", english ? "MicroApp profile" : "Ficha de MicroApp"));
    intro.appendChild(el("span", "inline-flex rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 text-xs font-semibold mb-4", english ? app.nicheLabelEn : app.nicheLabel));
    intro.appendChild(el("h1", "text-3xl md:text-4xl font-bold tracking-tight text-slate-800", app.name));
    if (app.logo) {
      var logo = el("img", "mt-5 max-h-28 max-w-56 object-contain object-left");
      logo.src = app.logo;
      logo.alt = (english ? "Logo of " : "Logotipo de ") + app.name;
      logo.loading = "lazy";
      intro.appendChild(logo);
    }
    if (app.slogan) intro.appendChild(el("p", "mt-2 text-sm font-semibold text-teal-700", app.slogan));
    intro.appendChild(el("p", "mt-4 text-base md:text-lg leading-relaxed text-slate-600", english ? (app.descriptionEn || app.description) : app.description));
    var actions = el("div", "mt-7 flex flex-wrap gap-3");
    actions.appendChild(link(english ? "Discover the app" : "Conocer aplicación", app.url, "inline-flex rounded-full bg-teal-700 text-white font-semibold px-6 py-3 hover:bg-teal-800 transition"));
    if (app.demoUrl) actions.appendChild(link(english ? "Try the demo" : "Probar demo", app.demoUrl, "inline-flex rounded-full border border-slate-300 text-slate-700 font-semibold px-6 py-3 hover:border-teal-600 transition"));
    intro.appendChild(actions);
    main.appendChild(intro);

    if (app.screenshots && app.screenshots.length) {
      var gallery = el("section", "mt-8 rounded-3xl bg-white border border-slate-200 p-6");
      gallery.appendChild(el("h2", "text-xl font-bold text-slate-800 mb-4", english ? "Screenshots" : "Capturas de la aplicación"));
      var galleryGrid = el("div", "grid sm:grid-cols-2 gap-4");
      app.screenshots.forEach(function (src) {
        var image = el("img", "w-full rounded-2xl border border-slate-200");
        image.src = src;
        image.alt = (english ? "Screenshot of " : "Captura de ") + app.name;
        image.loading = "lazy";
        galleryGrid.appendChild(image);
      });
      gallery.appendChild(galleryGrid);
      main.appendChild(gallery);
    }

    var featureSection = el("section", "mt-8 rounded-3xl bg-white border border-slate-200 p-6 md:p-8");
    featureSection.appendChild(el("h2", "text-xl font-bold text-slate-800 mb-4", english ? "What it includes" : "Qué incluye"));
    var featureList = el("ul", "grid sm:grid-cols-2 gap-3");
    (features || []).forEach(function (feature) {
      featureList.appendChild(el("li", "rounded-xl bg-slate-50 border border-slate-100 p-3 text-sm text-slate-700", "✓  " + feature));
    });
    featureSection.appendChild(featureList);
    main.appendChild(featureSection);

    if (app.pricing && app.pricing.length) {
      var pricing = el("section", "mt-8 rounded-3xl bg-white border border-slate-200 p-6 md:p-8");
      pricing.appendChild(el("h2", "text-xl font-bold text-slate-800 mb-4", english ? "Plans and prices" : "Planes y tarifas"));
      var table = el("div", "grid grid-cols-2 md:grid-cols-4 gap-3");
      app.pricing.forEach(function (plan) {
        var cell = el("div", "rounded-2xl bg-slate-50 border border-slate-100 p-4");
        cell.appendChild(el("p", "text-xs text-slate-500", english ? plan.periodEn : plan.period));
        cell.appendChild(el("p", "mt-1 text-lg font-bold text-slate-800", plan.price));
        table.appendChild(cell);
      });
      pricing.appendChild(table);
      pricing.appendChild(el("p", "mt-4 text-xs text-slate-500", english ? "Prices are provided by the app developer. ProPlaza does not collect these payments." : "Tarifas informadas por el desarrollador. ProPlaza no gestiona ni cobra estos planes."));
      main.appendChild(pricing);
    }

    if (app.demoUrl) {
      var demo = el("section", "mt-8 rounded-3xl bg-slate-800 text-white p-6 md:p-8");
      demo.appendChild(el("h2", "text-xl font-bold mb-2", english ? "Try the demo" : "Prueba la aplicación"));
      demo.appendChild(el("p", "text-sm text-slate-300", english ? "Open the demo store using the link above." : "Abre la tienda de prueba desde el botón anterior."));
      if (app.demoAccessCode) {
        var access = el("p", "mt-4 text-sm text-slate-200");
        access.appendChild(document.createTextNode((english ? "Buyer access code: " : "Clave de acceso para compradores: ")));
        access.appendChild(el("code", "rounded bg-white/10 px-2 py-1 font-bold text-white", app.demoAccessCode));
        demo.appendChild(access);
      }
      main.appendChild(demo);
    }

    if (app.whatsappUrl) {
      var contact = el("section", "mt-8 rounded-3xl bg-white border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4");
      var contactCopy = el("div", "");
      contactCopy.appendChild(el("h2", "font-bold text-slate-800", english ? "Contact the developer" : "Contacto del desarrollador"));
      contactCopy.appendChild(el("p", "text-sm text-slate-500 mt-1", app.whatsappNumber || ""));
      contact.append(contactCopy, link(english ? "WhatsApp" : "Contactar por WhatsApp", app.whatsappUrl, "inline-flex rounded-full bg-green-600 text-white font-semibold px-5 py-3 hover:bg-green-700 transition"));
      main.appendChild(contact);
    }

    var disclaimer = el("p", "mt-8 text-xs leading-relaxed text-slate-500");
    disclaimer.textContent = english
      ? "ProPlaza is an independent showcase. The app is operated and supported by its developer, who is responsible for its features, availability, data, prices, payments and customer support. ProPlaza presents information supplied by the developer and does not guarantee third-party services."
      : "ProPlaza es una vitrina independiente. La aplicación es operada y atendida por su desarrollador, quien responde por sus funciones, disponibilidad, datos, tarifas, cobros y soporte. ProPlaza presenta información suministrada por el desarrollador y no garantiza servicios de terceros.";
    main.appendChild(disclaimer);

    var footer = el("footer", "mt-8 border-t border-slate-200 pt-5 text-xs text-slate-400", "© 2026 ProPlaza · PromptMagnate Lab");
    main.appendChild(footer);
    mount.replaceChildren(main);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
