(function () {
  "use strict";

  function node(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderCard(app, lang) {
    var english = lang === "en";
    var article = node("article", "card rounded-3xl bg-white border border-slate-200/70 p-6 flex flex-col");
    article.dataset.niche = app.niche;

    var top = node("div", "flex items-start justify-between gap-2 mb-4");
    var icon = node("div", "w-11 h-11 rounded-2xl bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center shadow-md shadow-brand/25");
    icon.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>';
    var badge = node("span", "text-[10px] font-bold uppercase tracking-wider rounded-full px-2.5 py-1 bg-miel/15 text-amber-700 border border-miel/30", english ? app.nicheLabelEn : app.nicheLabel);
    top.append(icon, badge);
    article.appendChild(top);

    var heading = node("h3", "font-display font-bold text-lg text-navy");
    heading.appendChild(document.createTextNode(app.name));
    if (app.brandSuffix) heading.appendChild(node("span", "text-brand", app.brandSuffix));
    article.appendChild(heading);

    article.appendChild(node("p", "text-sm text-slate-600 mt-1.5 leading-relaxed flex-1", english ? (app.shortDescriptionEn || app.shortDescription) : app.shortDescription));

    var list = node("ul", "mt-4 space-y-1.5 text-[13px] text-slate-600");
    var features = english && app.featuresEn ? app.featuresEn : app.features;
    (features || []).slice(0, 3).forEach(function (feature) {
      var item = node("li", "flex gap-2");
      item.appendChild(node("span", "text-brand font-bold", "—"));
      item.appendChild(node("span", "", feature));
      list.appendChild(item);
    });
    article.appendChild(list);

    var footer = node("div", "mt-5 flex items-center justify-between gap-2 pt-4 border-t border-slate-100");
    footer.appendChild(node("span", "text-xs text-slate-500", english ? (app.creatorEn || app.creator || "") : (app.creator || "")));
    var link = node("a", "text-sm font-semibold text-brand hover:text-brand-dark transition", english ? "View app →" : (app.detailPath ? "Ver ficha →" : "Ver app →"));
    link.href = app.detailPath || app.url;
    link.target = app.detailPath ? "_self" : "_blank";
    if (!app.detailPath) link.rel = "noopener noreferrer";
    footer.appendChild(link);
    article.appendChild(footer);
    return article;
  }

  window.renderAppCatalog = function (lang) {
    var grid = document.getElementById("appGrid");
    if (!grid || !Array.isArray(window.PROPLAZA_APPS)) return;
    grid.replaceChildren();
    window.PROPLAZA_APPS.forEach(function (app) {
      grid.appendChild(renderCard(app, lang || "es"));
    });
  };
})();
