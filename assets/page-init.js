// Register fallbacks before the stylesheet and page images start loading.
document.addEventListener('error', event => {
  const asset = event.target;
  if (asset instanceof HTMLLinkElement && asset.dataset.fallbackStylesheet) {
    const fallback = asset.dataset.fallbackStylesheet;
    delete asset.dataset.fallbackStylesheet;
    asset.href = fallback;
  }
  if (asset instanceof HTMLImageElement && asset.dataset.coverFallback !== undefined) {
    const source = asset.parentElement?.querySelector('source');
    if (source) source.remove();
  }
}, true);

if (document.currentScript.dataset.page === 'main') {
  (function(h){h.classList.add("js","arriving");try{var n=performance.getEntriesByType("navigation")[0],r=sessionStorage.mainPos&&(sessionStorage.mainReturn||(n&&n.type==="back_forward")),p=location.hash==="#projects";if(r)h.dataset.back="1";if(p)h.dataset.to="projects";if(r||p){h.classList.add("restoring");if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);setTimeout(function(){h.classList.remove("restoring","arriving")},2500)}}catch(e){}})(document.documentElement)
} else if (document.currentScript.dataset.page === 'project') {
  document.documentElement.classList.add('js');
}
