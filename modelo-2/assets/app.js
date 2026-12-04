/* ==========================================================
   Motor da Barbearia · Modelo 2 (Clássico) · Botazzo.Net
   Lê o mesmo window.SITE do Modelo 1.
   ========================================================== */
(function () {
  const S = window.SITE;
  if (!S) { document.body.textContent = 'config.js não encontrado.'; return; }

  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zap = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || '')}`;
  const foto = (url, alt = '') => `<div class="foto">${url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
  const svgZap = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.6C3.5 7.3 7.3 3.6 12 3.6s8.5 3.8 8.5 8.4-3.8 8.2-8.5 8.2z"/></svg>';

  const nomeCompleto = S.nomeCompleto || S.nome;
  document.title = `${nomeCompleto} | ${S.slogan || ''}`;
  document.querySelector('meta[name="description"]').content = S.descricao || '';
  if (S.corDestaque) document.documentElement.style.setProperty('--latao', S.corDestaque);
  if (S.preview) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m); }

  const chaves = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const nomesDia = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const F = S.funcionamento || {};
  const agora = new Date();
  const hoje = F[chaves[agora.getDay()]];
  const minutos = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const msgPadrao = `Olá! Vim pelo site e quero agendar um horário na ${nomeCompleto}.`;
  const h = S.hero || {};
  const sb = S.sobre || {};
  const desde = sb.desde ? `DESDE ${sb.desde}` : 'BARBEARIA';
  const anel = `${esc(nomeCompleto.toUpperCase())} · ${desde} · `;

  const html = [];
  if (S.preview) html.push(`<div class="faixa-previa">Prévia exclusiva para ${esc(nomeCompleto)} · feita por Botazzo.Net</div>`);

  html.push(`
  <div class="info-topo"><div class="container">
    <span>📍 ${esc(S.endereco)} · ${esc(S.cidade)}</span>
    <span>Hoje: <b>${hoje ? `${hoje[0]} às ${hoje[1]}` : 'fechado'}</b></span>
    <span>☎ ${esc(S.telefoneExibicao)}</span>
  </div></div>

  <nav class="nav" id="nav"><div class="container">
    <div class="nav-links esq" id="navLinks"><a href="#sobre">A casa</a><a href="#precos">Preços</a><a href="#cortes">Cortes</a><a href="#equipe">Barbeiros</a><a href="#contato" class="so-celular">Contato</a></div>
    <a href="#topo" class="emblema" aria-label="${esc(nomeCompleto)}">
      <svg viewBox="0 0 100 100"><defs><path id="circ" d="M50,50 m-39,0 a39,39 0 1,1 78,0 a39,39 0 1,1 -78,0"/></defs><text font-family="Oswald" font-size="9.5" letter-spacing="2.2" fill="#b5873a"><textPath href="#circ">${anel}${anel}</textPath></text></svg>
      ${S.logo ? `<img src="${esc(S.logo)}" alt="">` : `<strong>${esc(S.nome)}</strong>`}
    </a>
    <div class="nav-links dir"><a href="#contato">Contato</a><a href="#agendar" class="botao pequeno">Agendar</a></div>
    <button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
  </div></nav>

  <header class="hero" id="topo">
    ${foto(h.fotoModelo2 || h.foto, nomeCompleto)}
    <div class="container revelar">
      <div class="ornamento">${esc(S.slogan)}</div>
      <h1>${esc(nomeCompleto)}<em>${esc([h.linha1, h.linha2, h.linha3].filter(Boolean).join(' ').toLowerCase())}</em></h1>
      <p>${esc(h.texto)}</p>
      <div class="hero-botoes"><a href="#agendar" class="botao">Reservar horário</a><a href="#precos" class="botao claro">Tabela de preços</a></div>
      ${S.numeros?.length ? `<div class="hero-selos">${S.numeros.map((n) => `<div><strong>${esc(n.valor)}</strong>${esc(n.rotulo)}</div>`).join('')}</div>` : ''}
    </div>
  </header>

  <section id="sobre"><div class="container sobre">
    <div class="moldura revelar">${foto(sb.fotos?.[0], 'Nossa barbearia')}</div>
    <div class="revelar">
      <div class="ornamento esq">A casa</div>
      <h2>${esc(sb.titulo)}</h2>
      ${(sb.texto || []).map((p) => `<p>${esc(p)}</p>`).join('')}
      ${sb.diferenciais?.length ? `<ul class="lista-dif">${sb.diferenciais.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
      <div class="assinatura">${esc(S.equipe?.[0]?.nome ? `${S.equipe[0].nome} & equipe` : nomeCompleto)}</div>
    </div>
  </div></section>

  <section class="lousa-secao" id="precos"><div class="container">
    <div class="titulo-secao revelar"><div class="ornamento">Tabela</div><h2>Serviços & preços</h2><p>Trabalho feito com calma, do jeito antigo.</p></div>
    <div class="lousa revelar">${S.servicos.map((c) => `
      <div><h3>${esc(c.categoria)}</h3>
        ${c.itens.map((s) => `<div class="linha-preco"><span class="nome">${esc(s.nome)}${s.descricao || s.duracao ? `<small>${esc([s.descricao, s.duracao].filter(Boolean).join(' · '))}</small>` : ''}</span><span class="pontos"></span><span class="valor">${esc(s.preco)}</span></div>`).join('')}
      </div>`).join('')}
    </div>
  </div></section>`);

  if (S.promo) {
    const p = S.promo;
    html.push(`
    <section><div class="container">
      <div class="cupom revelar">
        <span class="tesoura">✂</span>
        <div class="cupom-texto">
          <div class="ornamento esq">${esc(p.rotulo)}</div>
          <h2>${esc(p.titulo)}</h2>
          <p>${esc(p.texto)}</p>
          <div class="cupom-preco">${p.de ? `<s>${esc(p.de)}</s>` : ''}<strong>${esc(p.por)}</strong></div>
          <a href="#agendar" class="botao verde" data-promo="${esc(p.servico || '')}">Usar este cupom</a>
        </div>
        ${foto(p.foto, p.titulo)}
      </div>
    </div></section>`);
  }

  if (S.lookbook?.length) {
    html.push(`
    <section id="cortes" style="padding-top:2rem"><div class="container">
      <div class="titulo-secao revelar"><div class="ornamento">Mural</div><h2>Cortes da casa</h2>${S.instagram ? `<p>Mais no Instagram <a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener" style="color:var(--latao)">@${esc(S.instagram)}</a></p>` : ''}</div>
      <div class="polaroids">${S.lookbook.map((l) => `<figure class="polaroid revelar">${foto(l.foto, l.titulo)}<h4>${esc(l.titulo)}</h4><p>${esc(l.detalhe)}</p></figure>`).join('')}</div>
    </div></section>`);
  }

  if (S.equipe?.length) {
    html.push(`
    <section class="equipe-secao" id="equipe"><div class="container">
      <div class="titulo-secao revelar"><div class="ornamento">Barbeiros</div><h2>Mestres da navalha</h2></div>
      <div class="equipe">${S.equipe.map((m) => `<div class="barbeiro revelar"><div class="oval">${foto(m.foto, m.nome)}</div><h3>${esc(m.nome)}</h3><p>${esc(m.funcao)}</p></div>`).join('')}</div>
    </div></section>`);
  }

  if (S.depoimentos?.length) {
    html.push(`
    <section class="depo-secao"><div class="container">
      <div class="ornamento">${esc(S.notaGoogle || '5,0')} no Google</div>
      <div class="depo-trilho">${S.depoimentos.map((d, i) => `<div class="depo-item ${i ? '' : 'ativo'}"><blockquote>“${esc(d.texto)}”</blockquote><div class="depo-estrelas">★★★★★</div><cite>${esc(d.nome)}</cite></div>`).join('')}</div>
      ${S.depoimentos.length > 1 ? '<div class="depo-setas"><button id="depoAnt" aria-label="Anterior">←</button><button id="depoProx" aria-label="Próximo">→</button></div>' : ''}
    </div></section>`);
  }

  html.push(`
  <section class="agenda-secao" id="agendar"><div class="container agenda">
    <div class="revelar">
      <div class="ornamento esq">Reservas</div>
      <h2>Garanta sua cadeira</h2>
      <p>Preencha a ficha e a mensagem chega pronta no nosso WhatsApp. Confirmamos em instantes.</p>
      <div class="tabela-horario">${chaves.map((k, i) => `<div class="${i === agora.getDay() ? 'hoje' : ''}"><span>${nomesDia[i]}</span><span>${F[k] ? `${F[k][0]} – ${F[k][1]}` : 'Fechado'}</span></div>`).join('')}</div>
    </div>
    <form class="ficha-agenda revelar" id="form">
      <h3>Ficha de reserva</h3>
      <label>Seu nome<input name="nome" required placeholder="Como te chamamos?"></label>
      <label>Serviço<select name="servico" required><option value="">Escolha</option>${S.servicos.map((c) => `<optgroup label="${esc(c.categoria)}">${c.itens.map((s) => `<option value="${esc(s.nome)}">${esc(s.nome)} · ${esc(s.preco)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      ${S.equipe?.length ? `<label>Barbeiro<select name="prof"><option>Sem preferência</option>${S.equipe.map((m) => `<option>${esc(m.nome)}</option>`).join('')}</select></label>` : ''}
      <div class="duas">
        <label>Dia<input type="date" name="data" required></label>
        <label>Horário<select name="hora" required><option value="">Escolha o dia</option></select></label>
      </div>
      <button class="botao" type="submit">Enviar pelo WhatsApp</button>
      <small id="aviso">Respondemos rapidinho.</small>
    </form>
  </div></section>`);

  const mapa = S.mapsQuery || `${nomeCompleto} ${S.endereco} ${S.cidade}`;
  html.push(`
  <section id="contato"><div class="container contato">
    <div class="revelar">
      <div class="ornamento esq">Endereço</div>
      <h2>Passe na casa</h2>
      <dl><dt>Onde</dt><dd>${esc(S.endereco)}<br>${esc(S.cidade)}</dd></dl>
      <dl><dt>WhatsApp</dt><dd><a href="${zap(msgPadrao)}" target="_blank" rel="noopener">${esc(S.telefoneExibicao)}</a></dd></dl>
      ${S.instagram ? `<dl><dt>Instagram</dt><dd><a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a></dd></dl>` : ''}
      <a class="botao verde" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapa)}" target="_blank" rel="noopener">Como chegar</a>
    </div>
    <div class="mapa revelar"><iframe loading="lazy" title="Mapa" src="https://maps.google.com/maps?q=${encodeURIComponent(mapa)}&z=16&output=embed"></iframe></div>
  </div></section>

  <footer class="rodape"><div class="container">
    <h3>${esc(nomeCompleto)}</h3>
    <div class="ornamento">${esc(desde)}</div>
    <p>© ${agora.getFullYear()} ${esc(nomeCompleto)} · Site feito por <a href="https://botazzo.net" target="_blank" rel="noopener">Botazzo.Net</a></p>
  </div></footer>
  <a class="zap" href="${zap(msgPadrao)}" target="_blank" rel="noopener" aria-label="WhatsApp">${svgZap}</a>`);

  document.getElementById('app').innerHTML = html.join('');

  // Menu
  const nav = document.getElementById('nav');
  document.getElementById('menuBtn').onclick = () => nav.classList.toggle('aberto');
  document.querySelectorAll('#navLinks a').forEach((a) => (a.onclick = () => nav.classList.remove('aberto')));

  // Depoimentos
  const itens = document.querySelectorAll('.depo-item');
  let atual = 0;
  const ir = (n) => { atual = (n + itens.length) % itens.length; itens.forEach((it, i) => it.classList.toggle('ativo', i === atual)); };
  document.getElementById('depoAnt')?.addEventListener('click', () => ir(atual - 1));
  document.getElementById('depoProx')?.addEventListener('click', () => ir(atual + 1));
  if (itens.length > 1) setInterval(() => ir(atual + 1), 7000);

  // Agendamento: horários conforme o dia escolhido
  const form = document.getElementById('form');
  const aviso = document.getElementById('aviso');
  form.data.min = new Date().toISOString().slice(0, 10);
  form.data.onchange = () => {
    const d = new Date(form.data.value + 'T12:00');
    const f = F[chaves[d.getDay()]];
    if (!f) {
      form.hora.innerHTML = '<option value="">Fechado neste dia</option>';
      aviso.textContent = `Não abrimos às ${nomesDia[d.getDay()].toLowerCase()}s. Escolha outro dia.`;
      return;
    }
    const passo = S.intervaloMinutos || 30;
    const ehHoje = d.toDateString() === new Date().toDateString();
    const minAgora = new Date().getHours() * 60 + new Date().getMinutes();
    const opcoes = [];
    for (let m = minutos(f[0]); m <= minutos(f[1]) - passo; m += passo) if (!ehHoje || m > minAgora + 30) opcoes.push(hhmm(m));
    form.hora.innerHTML = opcoes.length ? '<option value="">Escolha</option>' + opcoes.map((o) => `<option>${o}</option>`).join('') : '<option value="">Sem horários hoje</option>';
    aviso.textContent = `${nomesDia[d.getDay()]}: das ${f[0]} às ${f[1]}.`;
  };
  document.querySelectorAll('[data-promo]').forEach((a) => a.addEventListener('click', () => { if (a.dataset.promo) form.servico.value = a.dataset.promo; }));
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form));
    const d = new Date(v.data + 'T12:00');
    const msg = [
      `Olá! Quero reservar na ${nomeCompleto}:`,
      `👤 ${v.nome}`,
      `✂️ ${v.servico}`,
      v.prof ? `💈 Barbeiro: ${v.prof}` : '',
      `📅 ${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })} às ${v.hora}`
    ].filter(Boolean).join('\n');
    window.open(zap(msg), '_blank');
  };

  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); } }), { threshold: .1 });
  document.querySelectorAll('.revelar').forEach((el) => obs.observe(el));
})();
