/* ==========================================================
   Seletor de modelos no rodapé · Botazzo.Net
   Mostra "Modelo 1 / Modelo 2" para o cliente comparar.
   Liga/desliga no config.js: mostrarModelos: true / false
   ========================================================== */
(function () {
  const S = window.SITE || {};
  const M = window.MODELO;
  if (!M || S.mostrarModelos === false) return;

  const links = M.atual === 1 ? ['index.html', 'modelo-2/index.html'] : ['../index.html', 'index.html'];
  const nomes = M.nomes || ['Modelo 1', 'Modelo 2'];

  const css = document.createElement('style');
  css.textContent = `
    .bz-modelos { padding: 2rem 1.5rem; display: flex; flex-direction: column; align-items: center; gap: .9rem; font-family: inherit; border-top: 1px solid rgba(128,128,128,.25); }
    .bz-modelos small { font-size: .72rem; letter-spacing: .22em; text-transform: uppercase; opacity: .65; }
    .bz-modelos nav { display: flex; gap: .5rem; flex-wrap: wrap; justify-content: center; background: rgba(128,128,128,.12); padding: .35rem; border-radius: 999px; }
    .bz-modelos a { display: inline-flex; align-items: center; gap: .55rem; padding: .7rem 1.3rem; border-radius: 999px; font-size: .9rem; font-weight: 600; text-decoration: none; color: inherit; opacity: .75; transition: background .2s, opacity .2s; }
    .bz-modelos a:hover { opacity: 1; background: rgba(128,128,128,.15); }
    .bz-modelos a.atual { opacity: 1; background: rgba(128,128,128,.22); box-shadow: inset 0 0 0 1.5px currentColor; }
    .bz-modelos a.atual b { border-width: 2px; font-weight: 800; }
    .bz-modelos a b { width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; font-size: .72rem; border: 1.5px solid currentColor; }
  `;
  document.head.appendChild(css);

  const barra = document.createElement('div');
  barra.className = 'bz-modelos';
  barra.innerHTML = `
    <small>Escolha o modelo do seu site</small>
    <nav>${nomes.map((n, i) => `<a href="${links[i]}" class="${M.atual === i + 1 ? 'atual' : ''}"><span style="display:inline-flex;align-items:center;gap:.55rem"><b><i style="font-style:normal;color:inherit">${i + 1}</i></b>${n}</span></a>`).join('')}</nav>`;

  const rodape = document.querySelector('footer');
  if (rodape) rodape.appendChild(barra); else document.body.appendChild(barra);
})();
