/* ==========================================================
   Motor do Template Barbearia v2 · Botazzo.Net
   Lê window.SITE (config.js) e monta a página.
   ========================================================== */
(function () {
  const S = window.SITE;
  if (!S) { document.body.textContent = 'config.js não encontrado.'; return; }

  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const zap = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || '')}`;
  const foto = (url, alt = '', classe = '') => `<div class="foto ${classe}">${url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
  const svgZap = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.6C3.5 7.3 7.3 3.6 12 3.6s8.5 3.8 8.5 8.4-3.8 8.2-8.5 8.2z"/></svg>';

  // ---------- Página ----------
  document.title = `${S.nomeCompleto || S.nome} | ${S.slogan || ''}`;
  document.querySelector('meta[name="description"]').content = S.descricao || '';
  if (S.corDestaque) document.documentElement.style.setProperty('--cor', S.corDestaque);
  if (S.preview) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m); }

  // ---------- Horários ----------
  const chaves = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const nomesDia = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const curtos = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const F = S.funcionamento || {};
  const minutos = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const agora = new Date();
  const hojeF = F[chaves[agora.getDay()]];
  const minAgora = agora.getHours() * 60 + agora.getMinutes();
  const abertoAgora = hojeF && minAgora >= minutos(hojeF[0]) && minAgora < minutos(hojeF[1]);

  const todos = (S.servicos || []).flatMap((c) => c.itens);
  const msgPadrao = `Olá! Vim pelo site e quero agendar um horário na ${S.nomeCompleto || S.nome}.`;
  const iniciais = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();

  const h = S.hero || {};
  const sb = S.sobre || {};
  const html = [];

  if (S.preview) html.push(`<div class="faixa-previa">Prévia exclusiva para ${esc(S.nomeCompleto || S.nome)} · feita por Botazzo.Net</div>`);

  html.push(`
  <nav class="nav" id="nav"><div class="container">
    <a href="#topo" class="logo">${S.logo ? `<img src="${esc(S.logo)}" alt="">` : ''}${esc(S.nome)}<span>.</span></a>
    <div class="links" id="links">
      <a href="#sobre">Sobre</a><a href="#servicos">Serviços</a><a href="#cortes">Cortes</a><a href="#equipe">Equipe</a><a href="#contato">Contato</a>
    </div>
    <a href="#agendar" class="botao">Agendar</a>
    <button class="hamburguer" id="hamburguer" aria-label="Menu"><span></span><span></span><span></span></button>
  </div></nav>

  <header class="hero" id="topo">
    ${foto(h.foto, S.nome)}
    <div class="container">
      <div class="revelar">
        <span class="rotulo">${esc(S.slogan)}</span>
        <h1 class="display">${esc(h.linha1)}<br><em>${esc(h.linha2)}</em> <b>${esc(h.linha3)}</b></h1>
        <p>${esc(h.texto)}</p>
        <div class="hero-acoes">
          <a href="#agendar" class="botao">Agendar horário →</a>
          <a href="#servicos" class="botao fantasma">Ver preços</a>
        </div>
      </div>
      <aside class="cartao-hero revelar">
        <div class="nota">${esc(S.notaGoogle || '5,0')}</div>
        <div class="estrelas">★★★★★</div>
        <small>${esc(S.avaliacoesGoogle || '')}</small>
        <hr>
        <div class="aberto-agora"><span class="ponto ${abertoAgora ? '' : 'fechado'}"></span>${abertoAgora ? `Aberto agora · até ${hojeF[1]}` : 'Fechado agora · agende online'}</div>
      </aside>
    </div>
    <span class="rolar">ROLE ↓</span>
  </header>

  <div class="letreiro"><div class="letreiro-trilho">${[...S.letreiro, ...S.letreiro, ...S.letreiro, ...S.letreiro].map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>

  <section id="sobre"><div class="container sobre">
    <div class="colagem revelar">
      ${foto(sb.fotos?.[0], 'Ambiente')}
      ${foto(sb.fotos?.[1], 'Ferramentas')}
      ${sb.desde ? `<div class="desde"><div>Desde<strong>${esc(sb.desde)}</strong></div></div>` : ''}
    </div>
    <div class="revelar">
      <span class="rotulo">Sobre nós</span>
      <h2 class="display">${esc(sb.titulo)}</h2>
      ${(sb.texto || []).map((p) => `<p>${esc(p)}</p>`).join('')}
      ${sb.diferenciais?.length ? `<div class="diferenciais">${sb.diferenciais.map((d) => `<span>${esc(d)}</span>`).join('')}</div>` : ''}
      ${S.numeros?.length ? `<div class="numeros">${S.numeros.map((n) => `<div><strong>${esc(n.valor)}</strong><span>${esc(n.rotulo)}</span></div>`).join('')}</div>` : ''}
    </div>
  </div></section>

  <section id="servicos" style="background:var(--preto-2)"><div class="container">
    <div class="servicos-topo revelar">
      <div><span class="rotulo">Tabela</span><h2 class="display">Serviços</h2></div>
      <div class="abas">${S.servicos.map((c, i) => `<button class="aba ${i ? '' : 'ativa'}" data-aba="${i}">${esc(c.categoria)}</button>`).join('')}</div>
    </div>
    ${S.servicos.map((c, i) => `
      <div class="lista" data-lista="${i}" ${i ? 'hidden' : ''}>
        ${c.itens.map((s, n) => `
          <div class="item-servico" data-foto="${esc(c.foto || '')}" data-servico="${esc(s.nome)}">
            <span class="num">${String(n + 1).padStart(2, '0')}</span>
            <div><h3>${esc(s.nome)}</h3>${s.descricao || s.duracao ? `<small>${esc([s.descricao, s.duracao].filter(Boolean).join(' · '))}</small>` : ''}</div>
            <span class="valor">${esc(s.preco)}</span>
            <span class="seta">→</span>
          </div>`).join('')}
      </div>`).join('')}
  </div></section>
  <div class="flutuante foto" id="flutuante"><img alt=""></div>`);

  if (S.promo) {
    const p = S.promo;
    html.push(`
    <section class="promo">
      ${foto(p.foto, p.titulo)}
      <div class="container">
        <div class="revelar">
          <span class="rotulo">${esc(p.rotulo)}</span>
          <h2 class="display">${esc(p.titulo)}</h2>
          <p>${esc(p.texto)}</p>
          <a href="#agendar" class="botao" data-promo="${esc(p.servico || '')}">Quero esse combo →</a>
        </div>
        <div class="etiqueta-preco revelar">
          ${p.de ? `<s>de ${esc(p.de)}</s>` : ''}
          <strong>${esc(p.por)}</strong>
          <small>Por tempo limitado</small>
        </div>
      </div>
    </section>`);
  }

  if (S.lookbook?.length) {
    html.push(`
    <section id="cortes">
      <div class="container look-topo revelar">
        <div><span class="rotulo">Lookbook</span><h2 class="display">Cortes da casa</h2></div>
        <div class="controles"><button id="ant" aria-label="Anterior">←</button><button id="prox" aria-label="Próximo">→</button></div>
      </div>
      <div class="trilho" id="trilho">
        ${S.lookbook.map((l) => `<article class="look">${foto(l.foto, l.titulo)}<div class="legenda"><h3>${esc(l.titulo)}</h3><span>${esc(l.detalhe)}</span></div></article>`).join('')}
      </div>
    </section>`);
  }

  if (S.equipe?.length) {
    html.push(`
    <section id="equipe" style="background:var(--preto-2)"><div class="container">
      <div class="revelar"><span class="rotulo">Equipe</span><h2 class="display titulo-secao">Os caras da navalha</h2></div>
      <div class="equipe">${S.equipe.map((m) => `<div class="barbeiro revelar">${foto(m.foto, m.nome)}<div class="info"><h3>${esc(m.nome)}</h3><p>${esc(m.funcao)}</p></div></div>`).join('')}</div>
    </div></section>`);
  }

  if (S.depoimentos?.length) {
    html.push(`
    <section><div class="container">
      <div class="revelar"><span class="rotulo">${esc(S.notaGoogle || '5,0')} ★ no Google</span><h2 class="display titulo-secao">Quem senta, volta</h2></div>
      <div class="depo-grade">${S.depoimentos.map((d) => `
        <div class="depo revelar">
          <div class="aspas">“</div>
          <p>${esc(d.texto)}</p>
          <div class="autor"><span class="avatar">${esc(iniciais(d.nome))}</span><div><strong>${esc(d.nome)}</strong><small>★★★★★ ${esc(d.quando || '')}</small></div></div>
        </div>`).join('')}</div>
    </div></section>`);
  }

  html.push(`
  <section class="agenda" id="agendar"><div class="container agenda-grade">
    <div class="revelar">
      <span class="rotulo">Agendamento</span>
      <h2 class="display">Reserve sua cadeira</h2>
      <p class="texto">Escolha o serviço, o dia e o horário. A mensagem chega pronta no nosso WhatsApp e a gente confirma rapidinho.</p>
      <ul class="horarios">${chaves.map((k, i) => { const f = F[k]; return `<li class="${i === agora.getDay() ? 'hoje' : ''}"><span>${nomesDia[i]}</span><span>${f ? `${f[0]} às ${f[1]}` : 'Fechado'}</span></li>`; }).join('')}</ul>
    </div>
    <div class="passos revelar" id="passos">
      <div class="passo"><h4><b>01</b>Serviço</h4><div class="opcoes" id="opServico">${todos.map((s) => `<button class="opcao" data-v="${esc(s.nome)}">${esc(s.nome)}<small>${esc(s.preco)}</small></button>`).join('')}</div></div>
      ${S.equipe?.length ? `<div class="passo"><h4><b>02</b>Profissional</h4><div class="opcoes" id="opProf"><button class="opcao sel" data-v="Sem preferência">Sem preferência</button>${S.equipe.map((m) => `<button class="opcao" data-v="${esc(m.nome)}">${esc(m.nome)}</button>`).join('')}</div></div>` : ''}
      <div class="passo"><h4><b>03</b>Dia</h4><div class="opcoes dias" id="opDia"></div></div>
      <div class="passo"><h4><b>04</b>Horário</h4><div class="opcoes horas" id="opHora"><small style="color:var(--cinza);grid-column:1/-1">Escolha um dia primeiro.</small></div></div>
      <div class="passo"><h4><b>05</b>Seu nome</h4><input id="nome" placeholder="Como podemos te chamar?" autocomplete="name"></div>
      <div class="resumo"><p id="resumo">Escolha o serviço para começar.</p><button class="botao" id="enviar" disabled>Enviar no WhatsApp</button></div>
    </div>
  </div></section>`);

  const mapa = S.mapsQuery || `${S.nomeCompleto || S.nome} ${S.endereco} ${S.cidade}`;
  html.push(`
  <section id="contato"><div class="container">
    <div class="contato-grade revelar">
      <div class="contato-info">
        <h2 class="display">Cola aqui</h2>
        <dl><dt>Endereço</dt><dd>${esc(S.endereco)}<br>${esc(S.cidade)}</dd></dl>
        <dl><dt>WhatsApp</dt><dd><a href="${zap(msgPadrao)}" target="_blank" rel="noopener">${esc(S.telefoneExibicao)}</a></dd></dl>
        ${S.instagram ? `<dl><dt>Instagram</dt><dd><a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a></dd></dl>` : ''}
        <a class="botao" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapa)}" target="_blank" rel="noopener" style="justify-self:start">Como chegar →</a>
      </div>
      <div class="mapa"><iframe loading="lazy" title="Mapa" src="https://maps.google.com/maps?q=${encodeURIComponent(mapa)}&z=16&output=embed"></iframe></div>
    </div>
  </div></section>

  <footer class="rodape"><div class="container">
    <div class="marca-gigante">${esc(S.nome)}</div>
    <div class="rodape-base"><span>© ${agora.getFullYear()} ${esc(S.nomeCompleto || S.nome)}</span><span>Site feito por <a href="https://botazzo.net" target="_blank" rel="noopener">Botazzo.Net</a></span></div>
  </div></footer>
  <a class="zap" href="${zap(msgPadrao)}" target="_blank" rel="noopener" aria-label="WhatsApp">${svgZap}</a>`);

  document.getElementById('app').innerHTML = html.join('');

  // ---------- Navegação ----------
  const nav = document.getElementById('nav');
  const links = document.getElementById('links');
  const aoRolar = () => nav.classList.toggle('solida', scrollY > 60);
  addEventListener('scroll', aoRolar, { passive: true }); aoRolar();
  document.getElementById('hamburguer').onclick = () => links.classList.toggle('aberto');
  links.querySelectorAll('a').forEach((a) => (a.onclick = () => links.classList.remove('aberto')));
  if (S.preview) nav.style.top = document.querySelector('.faixa-previa').offsetHeight + 'px';
  addEventListener('scroll', () => { if (S.preview) nav.style.top = Math.max(0, document.querySelector('.faixa-previa').offsetHeight - scrollY) + 'px'; }, { passive: true });

  // ---------- Abas de serviços + foto flutuante ----------
  document.querySelectorAll('.aba').forEach((b) => (b.onclick = () => {
    document.querySelectorAll('.aba').forEach((x) => x.classList.toggle('ativa', x === b));
    document.querySelectorAll('[data-lista]').forEach((l) => (l.hidden = l.dataset.lista !== b.dataset.aba));
  }));
  const flut = document.getElementById('flutuante');
  const flutImg = flut.querySelector('img');
  document.querySelectorAll('.item-servico').forEach((it) => {
    it.onmouseenter = () => { if (it.dataset.foto) { flutImg.src = it.dataset.foto; flut.classList.add('visivel'); } };
    it.onmouseleave = () => flut.classList.remove('visivel');
    it.onmousemove = (e) => { flut.style.left = e.clientX + 150 + 'px'; flut.style.top = e.clientY + 'px'; };
    it.onclick = () => { escolherServico(it.dataset.servico); document.getElementById('agendar').scrollIntoView(); };
  });

  // ---------- Lookbook ----------
  const trilho = document.getElementById('trilho');
  if (trilho) {
    const passo = () => trilho.querySelector('.look').offsetWidth + 20;
    document.getElementById('ant').onclick = () => trilho.scrollBy({ left: -passo(), behavior: 'smooth' });
    document.getElementById('prox').onclick = () => trilho.scrollBy({ left: passo(), behavior: 'smooth' });
    let arrastando = false, x0 = 0, s0 = 0;
    trilho.onpointerdown = (e) => { if (e.pointerType !== 'mouse') return; arrastando = true; x0 = e.clientX; s0 = trilho.scrollLeft; trilho.style.scrollSnapType = 'none'; };
    addEventListener('pointerup', () => { arrastando = false; trilho.style.scrollSnapType = ''; });
    addEventListener('pointermove', (e) => { if (arrastando) trilho.scrollLeft = s0 - (e.clientX - x0); });
  }

  // ---------- Agendamento em passos ----------
  const escolha = { servico: '', prof: 'Sem preferência', dia: null, hora: '' };
  const opDia = document.getElementById('opDia');
  const opHora = document.getElementById('opHora');
  const enviar = document.getElementById('enviar');
  const resumo = document.getElementById('resumo');
  const nomeInput = document.getElementById('nome');

  const marcar = (grupo, btn) => grupo.querySelectorAll('.opcao').forEach((b) => b.classList.toggle('sel', b === btn));

  function escolherServico(nome) {
    const btn = [...document.querySelectorAll('#opServico .opcao')].find((b) => b.dataset.v === nome);
    if (btn) { marcar(document.getElementById('opServico'), btn); escolha.servico = nome; atualizar(); }
  }
  document.querySelectorAll('#opServico .opcao').forEach((b) => (b.onclick = () => escolherServico(b.dataset.v)));
  document.querySelectorAll('#opProf .opcao').forEach((b) => (b.onclick = () => { marcar(document.getElementById('opProf'), b); escolha.prof = b.dataset.v; atualizar(); }));
  document.querySelectorAll('[data-promo]').forEach((a) => a.addEventListener('click', () => escolherServico(a.dataset.promo)));

  // Próximos 14 dias, só os que abrem
  const dias = [];
  for (let i = 0; dias.length < 7 && i < 21; i++) {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i);
    const f = F[chaves[d.getDay()]];
    if (!f) continue;
    if (i === 0 && minAgora > minutos(f[1]) - 60) continue; // hoje já está acabando
    dias.push(d);
  }
  opDia.innerHTML = dias.map((d, i) => `<button class="opcao dia" data-i="${i}"><small>${i === 0 && d.toDateString() === new Date().toDateString() ? 'Hoje' : curtos[d.getDay()]}</small><strong>${d.getDate()}</strong><small>${d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small></button>`).join('');
  opDia.querySelectorAll('.opcao').forEach((b) => (b.onclick = () => {
    marcar(opDia, b);
    escolha.dia = dias[+b.dataset.i]; escolha.hora = '';
    const f = F[chaves[escolha.dia.getDay()]];
    const ehHoje = escolha.dia.toDateString() === new Date().toDateString();
    const slots = [];
    for (let m = minutos(f[0]); m <= minutos(f[1]) - (S.intervaloMinutos || 30); m += (S.intervaloMinutos || 30)) slots.push(m);
    opHora.innerHTML = slots.map((m) => `<button class="opcao" data-v="${hhmm(m)}" ${ehHoje && m < minAgora + 30 ? 'disabled' : ''}>${hhmm(m)}</button>`).join('');
    opHora.querySelectorAll('.opcao').forEach((x) => (x.onclick = () => { marcar(opHora, x); escolha.hora = x.dataset.v; atualizar(); }));
    atualizar();
  }));
  nomeInput.oninput = atualizar;

  function atualizar() {
    const partes = [];
    if (escolha.servico) partes.push(`<strong>${esc(escolha.servico)}</strong>`);
    if (escolha.dia) partes.push(escolha.dia.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }));
    if (escolha.hora) partes.push(`às <strong>${escolha.hora}</strong>`);
    resumo.innerHTML = partes.length ? partes.join(' · ') : 'Escolha o serviço para começar.';
    enviar.disabled = !(escolha.servico && escolha.dia && escolha.hora && nomeInput.value.trim());
  }
  enviar.onclick = () => {
    const data = escolha.dia.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' });
    const msg = [
      `Olá! Quero agendar na ${S.nomeCompleto || S.nome}:`,
      `👤 ${nomeInput.value.trim()}`,
      `✂️ ${escolha.servico}`,
      S.equipe?.length ? `💈 Profissional: ${escolha.prof}` : '',
      `📅 ${data} às ${escolha.hora}`
    ].filter(Boolean).join('\n');
    window.open(zap(msg), '_blank');
  };

  // ---------- Animações ----------
  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); } }), { threshold: .12 });
  document.querySelectorAll('.revelar').forEach((el) => obs.observe(el));
})();
