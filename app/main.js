// Boot: render the page for the current hash route, re-render on hash change,
// and put the footer in place. No network, no framework — just modules.

import { render, currentRoute, footer } from './views.js';

const footerEl = document.getElementById('site-footer');
if (footerEl) footerEl.innerHTML = footer();

function go() {
  render(currentRoute());
}

window.addEventListener('hashchange', go);
go();
