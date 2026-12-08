if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  let mostrarAbertura = true;
  try {
    mostrarAbertura = sessionStorage.getItem("vortexcore-abertura") !== "vista";
    if (mostrarAbertura) sessionStorage.setItem("vortexcore-abertura", "vista");
  } catch {
    // A abertura também funciona se o navegador bloquear o armazenamento.
  }
  if (mostrarAbertura) {
    const abertura = document.createElement("div");
    abertura.className = "abertura-vortex";
    abertura.setAttribute("aria-hidden", "true");
    abertura.innerHTML = '<img alt="" width="288" height="288"><strong>Vortex<span>Core</span></strong>';
    abertura.querySelector('img').src = document.querySelector('.marca img').src;
    const removerAbertura = () => abertura.remove();
    abertura.addEventListener("animationend", (evento) => {
      if (evento.target === abertura) removerAbertura();
    });
    document.body.prepend(abertura);
    setTimeout(removerAbertura, 2000);
  }
}

const canvas = document.querySelector('#calor');
const ctx = canvas.getContext('2d');
const liberado = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
let ponteiro, quadro, largura, altura, ultimaRolagem = scrollY;
const pontos = [];
function ajustar() {
  largura = innerWidth; altura = innerHeight;
  const escala = Math.min(devicePixelRatio || 1, 2);
  canvas.width = largura * escala; canvas.height = altura * escala;
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
}
function pintar(agora) {
  ctx.clearRect(0, 0, largura, altura);
  while (pontos.length && agora - pontos[0].hora > 720) pontos.shift();
  for (const ponto of pontos) {
    const vida = Math.max(0, 1 - (agora - ponto.hora) / 720);
    const raio = ponto.raio * (1.1 - vida * .25);
    const brilho = ctx.createRadialGradient(ponto.x, ponto.y, 0, ponto.x, ponto.y, raio);
    brilho.addColorStop(0, 'rgba(255,175,64,' + vida * .27 + ')');
    brilho.addColorStop(.42, 'rgba(255,65,58,' + vida * .13 + ')');
    brilho.addColorStop(1, 'rgba(135,40,170,0)');
    ctx.fillStyle = brilho;
    ctx.fillRect(ponto.x-raio,ponto.y-raio,raio*2,raio*2);
  }
  quadro = pontos.length ? requestAnimationFrame(pintar) : undefined;
}
function calor(x,y,raio) {
  pontos.push({x,y,raio,hora:performance.now()});
  if(pontos.length>18) pontos.shift();
  if(!quadro) quadro=requestAnimationFrame(pintar);
}
if (ctx) {
  ajustar();
  addEventListener('resize', ajustar);
  addEventListener('pointermove', ({clientX:x,clientY:y,pointerType}) => {
    if (!liberado.matches || pointerType === 'touch') return;
    if (!ponteiro || Math.hypot(x-ponteiro.x,y-ponteiro.y)>9) {ponteiro={x,y};calor(x,y,92);}
  }, {passive:true});
  addEventListener('scroll', () => {
    if (liberado.matches && ponteiro && Math.abs(scrollY-ultimaRolagem)>12) {
      calor(ponteiro.x,ponteiro.y,142);
      ultimaRolagem=scrollY;
    }
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => {ponteiro=undefined;});
}

const faixa = document.querySelector('.tecnologias-faixa');
const movimento = matchMedia('(prefers-reduced-motion: no-preference)');
if (faixa) {
  const copia = faixa.firstElementChild.cloneNode(true);
  copia.setAttribute('aria-hidden', 'true');
  function configurarFaixa() {
    faixa.toggleAttribute('data-animada', movimento.matches);
    if (movimento.matches) faixa.append(copia);
    else copia.remove();
  }
  movimento.addEventListener('change', configurarFaixa);
  configurarFaixa();
}


const topo = document.querySelector('.topo');
if (topo) {
  const sincronizarAltura = () => {
    document.documentElement.style.setProperty('--altura-topo', topo.offsetHeight + 'px');
  };
  sincronizarAltura();
  new ResizeObserver(sincronizarAltura).observe(topo);
}

const formulario = document.getElementById('contato-formulario');
const botaoEmail = document.querySelector('[aria-controls="contato-formulario"]');
if (formulario && botaoEmail) {
  botaoEmail.addEventListener('click', () => {
    formulario.hidden = !formulario.hidden;
    botaoEmail.setAttribute('aria-expanded', String(!formulario.hidden));
  });
}
