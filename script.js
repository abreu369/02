/* ============================================
   BASE DE DADOS - 120 IMÓVEIS COM 10 FOTOS + VÍDEO
   ============================================ */

const bairros = {
    apartamento: [
        { bairro: 'Jardins', cidade: 'São Paulo/SP', rua: 'Rua Oscar Freire' },
        { bairro: 'Vila Nova Conceição', cidade: 'São Paulo/SP', rua: 'Rua Haddock Lobo' },
        { bairro: 'Itaim Bibi', cidade: 'São Paulo/SP', rua: 'Av. Faria Lima' },
        { bairro: 'Pinheiros', cidade: 'São Paulo/SP', rua: 'Rua dos Pinheiros' },
        { bairro: 'Moema', cidade: 'São Paulo/SP', rua: 'Av. Moema' },
        { bairro: 'Copacabana', cidade: 'Rio de Janeiro/RJ', rua: 'Av. Atlântica' },
        { bairro: 'Ipanema', cidade: 'Rio de Janeiro/RJ', rua: 'Rua Visconde de Pirajá' },
        { bairro: 'Leblon', cidade: 'Rio de Janeiro/RJ', rua: 'Av. Delfim Moreira' },
        { bairro: 'Savassi', cidade: 'Belo Horizonte/MG', rua: 'Av. do Contorno' },
        { bairro: 'Funcionários', cidade: 'Belo Horizonte/MG', rua: 'Rua da Bahia' },
        { bairro: 'Boa Viagem', cidade: 'Recife/PE', rua: 'Av. Boa Viagem' },
        { bairro: 'Aldeota', cidade: 'Fortaleza/CE', rua: 'Av. Santos Dumont' },
        { bairro: 'Batel', cidade: 'Curitiba/PR', rua: 'Rua do Batel' },
        { bairro: 'Centro', cidade: 'Porto Alegre/RS', rua: 'Rua dos Andradas' }
    ],
    casa: [
        { bairro: 'Alphaville', cidade: 'Barueri/SP', rua: 'Alameda das Flores' },
        { bairro: 'Condomínio Portal do Sol', cidade: 'Cotia/SP', rua: 'Estrada do Sol' },
        { bairro: 'Tamboré', cidade: 'Santana de Parnaíba/SP', rua: 'Rua dos Ipês' },
        { bairro: 'Granja Viana', cidade: 'Cotia/SP', rua: 'Estrada da Granja' },
        { bairro: 'Jardim Europa', cidade: 'São Paulo/SP', rua: 'Rua Europa' },
        { bairro: 'Barra da Tijuca', cidade: 'Rio de Janeiro/RJ', rua: 'Av. das Américas' },
        { bairro: 'Recreio', cidade: 'Rio de Janeiro/RJ', rua: 'Av. das Américas' },
        { bairro: 'Lagoa', cidade: 'Belo Horizonte/MG', rua: 'Av. do Contorno' },
        { bairro: 'Atalaia', cidade: 'Aracaju/SE', rua: 'Av. Beira Mar' },
        { bairro: 'Ponta Negra', cidade: 'Natal/RN', rua: 'Av. Engenheiro Roberto Freire' }
    ],
    terreno: [
        { bairro: 'Condomínio Reserva', cidade: 'Cotia/SP', rua: 'Estrada Municipal' },
        { bairro: 'Fazenda Boa Vista', cidade: 'Itu/SP', rua: 'Rodovia SP-075' },
        { bairro: 'Chácara dos Sonhos', cidade: 'Atibaia/SP', rua: 'Estrada Rural' },
        { bairro: 'Condomínio Vale Verde', cidade: 'Jundiaí/SP', rua: 'Rua das Palmeiras' },
        { bairro: 'Sítio Recreio', cidade: 'Mairiporã/SP', rua: 'Estrada do Mairiporã' },
        { bairro: 'Condomínio Lago Azul', cidade: 'Sorocaba/SP', rua: 'Av. dos Lagos' }
    ],
    comercial: [
        { bairro: 'Faria Lima', cidade: 'São Paulo/SP', rua: 'Av. Faria Lima' },
        { bairro: 'Berrini', cidade: 'São Paulo/SP', rua: 'Av. das Nações Unidas' },
        { bairro: 'Centro', cidade: 'São Paulo/SP', rua: 'Av. Paulista' },
        { bairro: 'Centro', cidade: 'Rio de Janeiro/RJ', rua: 'Av. Rio Branco' },
        { bairro: 'Savassi', cidade: 'Belo Horizonte/MG', rua: 'Av. do Contorno' },
        { bairro: 'Centro', cidade: 'Curitiba/PR', rua: 'Rua XV de Novembro' }
    ]
};

const poolImagens = {
    apartamento: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
        'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
        'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80'
    ],
    casa: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
        'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80',
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80'
    ],
    terreno: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
        'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800&q=80',
        'https://images.unsplash.com/photo-1472224371017-08207f84aaae?w=800&q=80',
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
        'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80',
        'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
        'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&q=80',
        'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800&q=80',
        'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80'
    ],
    comercial: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
        'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80',
        'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80',
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
        'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=800&q=80',
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80',
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80',
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80'
    ]
};

const videosYouTube = [
    'dQw4w9WgXcQ', '9bZkp7q19f0', 'kJQP7kiw5Fk',
    'L_jWHffIx5E', 'RgKAFK5djSk', 'fJ9rUzIMcZQ',
    'OPf0YbXqDm0', 'JGwWNGJdvx8', 'CevxZvSJLk8', 'hT_nvWreIhg'
];

function gerarGaleria(tipo, seed) {
    const pool = [...poolImagens[tipo]];
    for (let i = pool.length - 1; i > 0; i--) {
        const j = (seed * (i + 7)) % (i + 1);
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 10);
}

function gerarImoveis() {
    const lista = [];
    let id = 1;
    const tipos = ['apartamento', 'casa', 'terreno', 'comercial'];
    const distribuicao = { apartamento: 50, casa: 35, terreno: 20, comercial: 15 };
    
    tipos.forEach(tipo => {
        const bairrosTipo = bairros[tipo];
        const qtd = distribuicao[tipo];
        for (let i = 0; i < qtd; i++) {
            const bairro = bairrosTipo[i % bairrosTipo.length];
            const video = videosYouTube[(id - 1) % videosYouTube.length];
            const imagens = gerarGaleria(tipo, id);
            
            let quartos, banheiros, vagas, area, preco, titulo, descricao;
            switch (tipo) {
                case 'apartamento':
                    quartos = 1 + Math.floor(Math.random() * 4);
                    banheiros = 1 + Math.floor(Math.random() * 3);
                    vagas = Math.floor(Math.random() * 3);
                    area = 40 + Math.floor(Math.random() * 260);
                    preco = 280000 + Math.floor(Math.random() * 3700000);
                    titulo = `Apartamento ${quartos} dormitórios - ${bairro.bairro}`;
                    descricao = `Excelente apartamento no coração do ${bairro.bairro}, com ${area}m² de área privativa, acabamento de alto padrão, ${quartos} dormitórios sendo ${quartos > 1 ? '1 suíte' : 'suíte master'}, ${banheiros} banheiros e ${vagas} vaga(s) de garagem. Condomínio com lazer completo.`;
                    break;
                case 'casa':
                    quartos = 3 + Math.floor(Math.random() * 4);
                    banheiros = 2 + Math.floor(Math.random() * 4);
                    vagas = 2 + Math.floor(Math.random() * 4);
                    area = 180 + Math.floor(Math.random() * 620);
                    preco = 850000 + Math.floor(Math.random() * 4150000);
                    titulo = `Casa ${quartos} dormitórios - ${bairro.bairro}`;
                    descricao = `Linda residência no ${bairro.bairro}, com ${area}m² de área construída em terreno de ${area + 200}m². São ${quartos} dormitórios, ${banheiros} banheiros, piscina, churrasqueira e ${vagas} vagas. Condomínio fechado com segurança 24h.`;
                    break;
                case 'terreno':
                    quartos = 0; banheiros = 0; vagas = 0;
                    area = 300 + Math.floor(Math.random() * 1700);
                    preco = 180000 + Math.floor(Math.random() * 820000);
                    titulo = `Terreno ${area}m² - ${bairro.bairro}`;
                    descricao = `Terreno plano e regular no ${bairro.bairro}, com ${area}m² de área total. Documentação em ordem, pronto para construir. Condomínio com infraestrutura completa: asfalto, água, luz, esgoto e segurança.`;
                    break;
                case 'comercial':
                    quartos = 0;
                    banheiros = 1 + Math.floor(Math.random() * 3);
                    vagas = 1 + Math.floor(Math.random() * 4);
                    area = 50 + Math.floor(Math.random() * 250);
                    preco = 350000 + Math.floor(Math.random() * 2650000);
                    titulo = `Sala Comercial ${area}m² - ${bairro.bairro}`;
                    descricao = `Sala comercial premium na região da ${bairro.bairro}, com ${area}m², ${banheiros} banheiros e ${vagas} vagas. Prédio corporativo de alto padrão com recepção, auditório, restaurante e fácil acesso.`;
                    break;
            }
            
            lista.push({
                id: id++, titulo, endereco: `${bairro.rua}, ${100 + Math.floor(Math.random() * 900)} - ${bairro.bairro}, ${bairro.cidade}`,
                bairro: bairro.bairro, cidade: bairro.cidade, preco, tipo, quartos, banheiros, vagas, area,
                imagens, video: `https://www.youtube.com/embed/${video}`, videoId: video, descricao,
                dataCadastro: new Date(2025, Math.floor(Math.random() * 12), 1 + Math.floor(Math.random() * 28))
            });
        }
    });
    return lista;
}

const imoveis = gerarImoveis();

/* ============================================
   ESTADO DA APLICAÇÃO
   ============================================ */
const estado = {
    filtroTipo: 'todos', filtroCidade: '', filtroPreco: '', ordenacao: 'relevancia',
    itensPorPagina: 24, paginaAtual: 1, imoveisFiltrados: []
};

/* ============================================
   UTILITÁRIOS
   ============================================ */
function formatarPreco(preco) {
  // return value.toLocaleString('pt-AO', {
  //   style: 'currency',
  //   currency: 'AOA',
  //   maximumFractionDigits: 0,
  // });
  const number = value.toLocaleString('pt-AO', { maximumFractionDigits: 0 });
  return `${number} Kz`;
}

function extrairFaixaPreco(faixa) {
    if (!faixa) return [0, Infinity];
    if (faixa.endsWith('+')) return [parseInt(faixa), Infinity];
    const [min, max] = faixa.split('-').map(Number);
    return [min, max];
}

/* ============================================
   CARROSSEL REUTILIZÁVEL
   ============================================ */
function criarCarrossel(imovel, { grande = false } = {}) {
    const total = imovel.imagens.length;
    const classeBase = grande ? 'detalhes-carousel' : 'imovel-carousel';
    
    const slides = imovel.imagens.map((img, idx) => `
        <div class="imovel-carousel-slide">
            <img src="${img}" alt="${imovel.titulo} - Foto ${idx + 1}" loading="${idx === 0 ? 'eager' : 'lazy'}">
        </div>
    `).join('');
    
    const dots = imovel.imagens.map((_, idx) => 
        `<button class="carousel-dot ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="Ir para foto ${idx + 1}"></button>`
    ).join('');
    
    return `
        <div class="${classeBase}" data-carousel data-total="${total}">
            <div class="carousel-counter"><span class="counter-current">1</span>/${total}</div>
            <button class="carousel-video-btn" data-video="${imovel.video}" aria-label="Ver tour em vídeo">
                <i class="fas fa-play"></i>
            </button>
            <div class="imovel-carousel-track">${slides}</div>
            <button class="carousel-nav-btn prev" data-direction="-1" aria-label="Foto anterior"><i class="fas fa-chevron-left"></i></button>
            <button class="carousel-nav-btn next" data-direction="1" aria-label="Próxima foto"><i class="fas fa-chevron-right"></i></button>
            <div class="carousel-dots">${dots}</div>
        </div>
    `;
}

function inicializarCarrosseis() {
    document.querySelectorAll('[data-carousel]').forEach(carrossel => {
        if (carrossel.dataset.inicializado) return;
        carrossel.dataset.inicializado = 'true';
        
        const track = carrossel.querySelector('.imovel-carousel-track');
        const slides = track.querySelectorAll('.imovel-carousel-slide');
        const btnPrev = carrossel.querySelector('.prev');
        const btnNext = carrossel.querySelector('.next');
        const dots = carrossel.querySelectorAll('.carousel-dot');
        const counter = carrossel.querySelector('.counter-current');
        const btnVideo = carrossel.querySelector('[data-video]');
        const total = slides.length;
        let atual = 0;
        
        let startX = 0, isDragging = false, currentTranslate = 0, prevTranslate = 0;
        
        function irParaSlide(index) {
            if (index < 0) index = 0;
            if (index >= total) index = total - 1;
            atual = index;
            track.style.transform = `translateX(${-atual * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === atual));
            if (counter) counter.textContent = atual + 1;
            if (btnPrev) btnPrev.disabled = atual === 0;
            if (btnNext) btnNext.disabled = atual === total - 1;
        }
        
        btnPrev?.addEventListener('click', () => irParaSlide(atual - 1));
        btnNext?.addEventListener('click', () => irParaSlide(atual + 1));
        dots.forEach(dot => dot.addEventListener('click', () => irParaSlide(parseInt(dot.dataset.slide))));
        btnVideo?.addEventListener('click', (e) => { e.stopPropagation(); abrirModalVideo(btnVideo.dataset.video); });
        
        // Touch
        carrossel.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; isDragging = true; track.style.transition = 'none'; }, { passive: true });
        carrossel.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const diff = e.touches[0].clientX - startX;
            currentTranslate = -atual * 100 + (diff / carrossel.offsetWidth) * 100;
            track.style.transform = `translateX(${currentTranslate}%)`;
        }, { passive: true });
        carrossel.addEventListener('touchend', () => {
            isDragging = false;
            track.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)';
            const diff = currentTranslate - (-atual * 100);
            if (diff < -15) irParaSlide(atual + 1);
            else if (diff > 15) irParaSlide(atual - 1);
            else irParaSlide(atual);
            currentTranslate = -atual * 100;
        });
        
        // Mouse drag
        carrossel.addEventListener('mousedown', (e) => {
            if (e.target.closest('button')) return;
            isDragging = true; startX = e.clientX; prevTranslate = -atual * 100;
            currentTranslate = prevTranslate; track.style.transition = 'none';
            carrossel.style.cursor = 'grabbing'; e.preventDefault();
        });
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            currentTranslate = prevTranslate + ((e.clientX - startX) / carrossel.offsetWidth) * 100;
            track.style.transform = `translateX(${currentTranslate}%)`;
        });
        window.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            track.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)';
            carrossel.style.cursor = '';
            const diff = currentTranslate - prevTranslate;
            if (diff < -10) irParaSlide(atual + 1);
            else if (diff > 10) irParaSlide(atual - 1);
            else irParaSlide(atual);
        });
        
        irParaSlide(0);
    });
}

/* ============================================
   MODAL DE VÍDEO
   ============================================ */
function abrirModalVideo(url) {
    const modal = document.getElementById('videoModal');
    const body = document.getElementById('videoModalBody');
    if (!modal || !body) return;
    const urlAutoplay = url.includes('?') ? `${url}&autoplay=1` : `${url}?autoplay=1`;
    body.innerHTML = `<iframe src="${urlAutoplay}" title="Tour virtual" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}
function fecharModalVideo() {
    const modal = document.getElementById('videoModal');
    const body = document.getElementById('videoModalBody');
    if (!modal) return;
    modal.classList.remove('active'); modal.setAttribute('aria-hidden', 'true');
    body.innerHTML = ''; document.body.style.overflow = '';
}
document.getElementById('videoModalClose')?.addEventListener('click', fecharModalVideo);
document.getElementById('videoModal')?.addEventListener('click', (e) => { if (e.target.id === 'videoModal') fecharModalVideo(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharModalVideo(); });

/* ============================================
   RENDERIZAÇÃO DOS CARDS
   ============================================ */
function criarCardImovel(imovel) {
    return `
        <article class="imovel-card" data-tipo="${imovel.tipo}" data-id="${imovel.id}">
            ${criarCarrossel(imovel)}
            <div class="imovel-body">
                <h3 class="imovel-titulo">${imovel.titulo}</h3>
                <p class="imovel-endereco"><i class="fas fa-map-marker-alt"></i> ${imovel.endereco}</p>
                <p class="imovel-preco">${formatarPreco(imovel.preco)}</p>
                <div class="imovel-features">
                    ${imovel.quartos ? `<span class="feature"><i class="fas fa-bed"></i> ${imovel.quartos} quartos</span>` : ''}
                    ${imovel.banheiros ? `<span class="feature"><i class="fas fa-bath"></i> ${imovel.banheiros} banheiros</span>` : ''}
                    ${imovel.vagas ? `<span class="feature"><i class="fas fa-car"></i> ${imovel.vagas} vagas</span>` : ''}
                    <span class="feature"><i class="fas fa-ruler-combined"></i> ${imovel.area}m²</span>
                </div>
                <a href="detalhes.html?id=${imovel.id}" class="btn btn-outline"><i class="fas fa-eye"></i> Ver detalhes</a>
            </div>
        </article>
    `;
}

function renderizarPagina() {
    const grid = document.getElementById('imoveisGrid');
    if (!grid) return;
    const total = estado.imoveisFiltrados.length;
    const totalPaginas = Math.ceil(total / estado.itensPorPagina);
    if (estado.paginaAtual > totalPaginas) estado.paginaAtual = Math.max(1, totalPaginas);
    if (totalPaginas === 0) estado.paginaAtual = 1;
    const inicio = (estado.paginaAtual - 1) * estado.itensPorPagina;
    const fim = inicio + estado.itensPorPagina;
    const pagina = estado.imoveisFiltrados.slice(inicio, fim);
    
    grid.innerHTML = pagina.length === 0
        ? `<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;"><i class="fas fa-search" style="font-size: 3rem; color: var(--dourado); margin-bottom: 20px;"></i><h3 style="margin-bottom: 10px;">Nenhum imóvel encontrado</h3><p style="color: var(--texto-claro);">Tente ajustar os filtros de busca.</p></div>`
        : pagina.map(criarCardImovel).join('');
    
    const info = document.getElementById('resultsInfo');
    if (info) info.innerHTML = total === 0 ? 'Nenhum imóvel encontrado' : `Mostrando <strong>${inicio + 1}-${Math.min(fim, total)}</strong> de <strong>${total}</strong> imóveis`;
    
    renderizarPaginacao(totalPaginas);
    inicializarCarrosseis();
}

/* ============================================
   PAGINAÇÃO
   ============================================ */
function renderizarPaginacao(totalPaginas) {
    const container = document.getElementById('pagination');
    const wrapper = document.getElementById('paginationWrapper');
    if (!container) return;
    if (totalPaginas <= 1) { wrapper.style.display = 'none'; container.innerHTML = ''; return; }
    wrapper.style.display = 'flex';
    
    const atual = estado.paginaAtual;
    let html = `<button class="page-btn nav-btn" ${atual === 1 ? 'disabled' : ''} data-page="${atual - 1}" aria-label="Página anterior"><i class="fas fa-chevron-left"></i> <span>Anterior</span></button>`;
    
    const paginas = new Set([1, totalPaginas]);
    for (let i = Math.max(1, atual - 2); i <= Math.min(totalPaginas, atual + 2); i++) paginas.add(i);
    const paginasOrdenadas = Array.from(paginas).sort((a, b) => a - b);
    let anterior = 0;
    paginasOrdenadas.forEach(p => {
        if (p - anterior > 1) html += `<span class="page-ellipsis">...</span>`;
        html += `<button class="page-btn ${p === atual ? 'active' : ''}" data-page="${p}" ${p === atual ? 'aria-current="page"' : ''} aria-label="Página ${p}">${p}</button>`;
        anterior = p;
    });
    html += `<button class="page-btn nav-btn" ${atual === totalPaginas ? 'disabled' : ''} data-page="${atual + 1}" aria-label="Próxima página"><span>Próxima</span> <i class="fas fa-chevron-right"></i></button>`;
    
    container.innerHTML = html;
    container.querySelectorAll('.page-btn:not(:disabled)').forEach(btn => {
        btn.addEventListener('click', () => {
            estado.paginaAtual = parseInt(btn.dataset.page);
            renderizarPagina();
            document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

/* ============================================
   FILTROS, BUSCA, CONTROLES
   ============================================ */
function aplicarFiltros() {
    let resultado = [...imoveis];
    if (estado.filtroTipo !== 'todos') resultado = resultado.filter(i => i.tipo === estado.filtroTipo);
    if (estado.filtroCidade) {
        const c = estado.filtroCidade.toLowerCase();
        resultado = resultado.filter(i => i.cidade.toLowerCase().includes(c) || i.bairro.toLowerCase().includes(c));
    }
    if (estado.filtroPreco) {
        const [min, max] = extrairFaixaPreco(estado.filtroPreco);
        resultado = resultado.filter(i => i.preco >= min && i.preco <= max);
    }
    switch (estado.ordenacao) {
        case 'preco-menor': resultado.sort((a, b) => a.preco - b.preco); break;
        case 'preco-maior': resultado.sort((a, b) => b.preco - a.preco); break;
        case 'area-maior': resultado.sort((a, b) => b.area - a.area); break;
        case 'mais-recentes': resultado.sort((a, b) => b.dataCadastro - a.dataCadastro); break;
        default: resultado.sort((a, b) => a.id - b.id);
    }
    estado.imoveisFiltrados = resultado;
    return resultado;
}

function atualizarContadores() {
    const contadores = {
        todos: imoveis.length, apartamento: imoveis.filter(i => i.tipo === 'apartamento').length,
        casa: imoveis.filter(i => i.tipo === 'casa').length, terreno: imoveis.filter(i => i.tipo === 'terreno').length,
        comercial: imoveis.filter(i => i.tipo === 'comercial').length
    };
    document.querySelectorAll('.filter-count').forEach(el => { el.textContent = contadores[el.dataset.count]; });
}

function popularCidades() {
    const cidades = [...new Set(imoveis.map(i => i.cidade))].sort();
    const datalist = document.getElementById('cidadesList');
    if (datalist) datalist.innerHTML = cidades.map(c => `<option value="${c}">`).join('');
}

function initFiltros() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
            btn.classList.add('active'); btn.setAttribute('aria-selected', 'true');
            estado.filtroTipo = btn.dataset.filter; estado.paginaAtual = 1;
            aplicarFiltros(); renderizarPagina();
        });
    });
}

function initBusca() {
    const form = document.getElementById('searchBar');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        estado.filtroTipo = document.getElementById('tipoImovel').value || 'todos';
        estado.filtroCidade = document.getElementById('cidade').value.trim();
        estado.filtroPreco = document.getElementById('preco').value;
        estado.paginaAtual = 1;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            const isActive = btn.dataset.filter === estado.filtroTipo;
            btn.classList.toggle('active', isActive); btn.setAttribute('aria-selected', isActive);
        });
        aplicarFiltros(); renderizarPagina();
        document.getElementById('imoveis')?.scrollIntoView({ behavior: 'smooth' });
    });
}

function initControlesResultados() {
    document.getElementById('itensPorPagina')?.addEventListener('change', (e) => {
        estado.itensPorPagina = parseInt(e.target.value); estado.paginaAtual = 1; renderizarPagina();
    });
    document.getElementById('ordenacao')?.addEventListener('change', (e) => {
        estado.ordenacao = e.target.value; aplicarFiltros(); renderizarPagina();
    });
}

/* ============================================
   MENU MOBILE, CARROSSEL DEPOIMENTOS, FORM
   ============================================ */
function initMenuMobile() {
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
        const isActive = nav.classList.toggle('active');
        toggle.classList.toggle('active'); toggle.setAttribute('aria-expanded', isActive);
    });
    nav.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active'); toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function initCarouselDepoimentos() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (!track) return;
    let index = 0; const total = track.children.length;
    function goToSlide(i) {
        if (i < 0) i = total - 1; if (i >= total) i = 0;
        index = i; track.style.transform = `translateX(-${index * 100}%)`;
    }
    prevBtn?.addEventListener('click', () => goToSlide(index - 1));
    nextBtn?.addEventListener('click', () => goToSlide(index + 1));
    setInterval(() => goToSlide(index + 1), 6000);
}

function initFormulario() {
    const form = document.getElementById('contatoForm');
    if (!form) return;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTel = /^\(\d{2}\)\s?\d{4,5}-?\d{4}$/;
    const telInput = document.getElementById('telefone');
    telInput?.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        if (v.length > 11) v = v.slice(0, 11);
        if (v.length > 7) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
        else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
        else if (v.length > 0) v = `(${v}`;
        e.target.value = v;
    });
    form.addEventListener('submit', (e) => {
        e.preventDefault(); let valido = true;
        const campos = [
            { id: 'nome', erro: 'nomeError', msg: 'Nome é obrigatório' },
            { id: 'email', erro: 'emailError', msg: 'E-mail inválido', valida: v => regexEmail.test(v) },
            { id: 'telefone', erro: 'telefoneError', msg: 'Telefone inválido', valida: v => regexTel.test(v) },
            { id: 'mensagem', erro: 'mensagemError', msg: 'Mensagem é obrigatória' }
        ];
        campos.forEach(c => {
            const input = document.getElementById(c.id);
            const erro = document.getElementById(c.erro);
            const valor = input.value.trim();
            if (!valor || (c.valida && !c.valida(valor))) {
                input.classList.add('error'); erro.textContent = c.msg; valido = false;
            } else { input.classList.remove('error'); erro.textContent = ''; }
        });
        if (valido) { alert('Mensagem enviada com sucesso! Entraremos em contato em breve.'); form.reset(); }
    });
}

function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 50 ? '0 5px 25px rgba(0,0,0,0.1)' : '0 2px 20px rgba(0,0,0,0.05)';
    });
}

/* ============================================
   PÁGINA DE DETALHES
   ============================================ */
function renderizarDetalhes(id) {
    const imovel = imoveis.find(i => i.id === id);
    const container = document.getElementById('detalhesContent');
    const recomendados = document.getElementById('recomendadosGrid');
    if (!imovel || !container) return;
    
    const breadcrumbTitle = document.getElementById('breadcrumbTitle');
    if (breadcrumbTitle) breadcrumbTitle.textContent = imovel.titulo;
    document.title = `${imovel.titulo} | Os Investidores`;
    
    const galeriaHTML = criarCarrossel(imovel, { grande: true });
    const thumbsHTML = imovel.imagens.map((img, idx) => 
        `<div class="thumbnail ${idx === 0 ? 'active' : ''}" data-thumb="${idx}"><img src="${img}" alt="Miniatura ${idx + 1}" loading="lazy"></div>`
    ).join('') + `<div class="thumbnail video-thumb" data-video="${imovel.video}" title="Ver vídeo"></div>`;
    
    container.innerHTML = `
        <div class="detalhes-grid">
            <div>
                <div class="detalhes-galeria-wrapper">
                    ${galeriaHTML}
                    <div class="thumbnails-strip" id="thumbnailsStrip">${thumbsHTML}</div>
                </div>
                <div>
                    <h3 style="margin-bottom: 15px;">Descrição</h3>
                    <p class="descricao">${imovel.descricao}</p>
                    <h3 style="margin: 25px 0 15px;">Características</h3>
                    <div class="detalhes-features">
                        ${imovel.quartos ? `<div class="feature"><i class="fas fa-bed"></i> ${imovel.quartos} quartos</div>` : ''}
                        ${imovel.banheiros ? `<div class="feature"><i class="fas fa-bath"></i> ${imovel.banheiros} banheiros</div>` : ''}
                        ${imovel.vagas ? `<div class="feature"><i class="fas fa-car"></i> ${imovel.vagas} vagas</div>` : ''}
                        <div class="feature"><i class="fas fa-ruler-combined"></i> ${imovel.area}m²</div>
                        <div class="feature"><i class="fas fa-images"></i> ${imovel.imagens.length} fotos</div>
                        <div class="feature"><i class="fas fa-video"></i> Tour em vídeo</div>
                    </div>
                </div>
            </div>
            <aside class="card-contato-detalhe">
                <h3>Interessado?</h3>
                <p style="margin-bottom: 20px; opacity: 0.8;">Entre em contato com nossos corretores.</p>
                <p style="font-size: 2rem; color: var(--dourado); font-weight: 700; margin-bottom: 20px;">${formatarPreco(imovel.preco)}</p>
                <a href="https://wa.me/5511999999999?text=Olá! Tenho interesse no imóvel: ${encodeURIComponent(imovel.titulo)}" class="btn btn-primary" target="_blank"><i class="fab fa-whatsapp"></i> Chamar no WhatsApp</a>
                <a href="index.html#contato" class="btn btn-outline" style="color: var(--branco); border-color: var(--branco);"><i class="fas fa-envelope"></i> Enviar e-mail</a>
            </aside>
        </div>
    `;
    
    inicializarCarrosseis();
    
    // Sincroniza thumbnails com carrossel
    const strip = document.getElementById('thumbnailsStrip');
    const carrossel = container.querySelector('[data-carousel]');
    if (strip && carrossel) {
        const dots = carrossel.querySelectorAll('.carousel-dot');
        strip.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', () => {
                if (thumb.dataset.video) { abrirModalVideo(thumb.dataset.video); return; }
                const idx = parseInt(thumb.dataset.thumb);
                dots[idx]?.click();
                strip.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            });
        });
        
        const observer = new MutationObserver(() => {
            const activeDot = carrossel.querySelector('.carousel-dot.active');
            if (activeDot) {
                const idx = activeDot.dataset.slide;
                strip.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
                const thumbAtivo = strip.querySelector(`.thumbnail[data-thumb="${idx}"]`);
                if (thumbAtivo) {
                    thumbAtivo.classList.add('active');
                    thumbAtivo.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }
            }
        });
        observer.observe(carrossel, { subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    
    if (recomendados) {
        const similares = imoveis.filter(i => i.id !== id && i.tipo === imovel.tipo)
            .sort((a, b) => Math.abs(a.preco - imovel.preco) - Math.abs(b.preco - imovel.preco)).slice(0, 6);
        recomendados.innerHTML = similares.map(criarCardImovel).join('');
        inicializarCarrosseis();
    }
}

/* ============================================
   INICIALIZAÇÃO GERAL
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    atualizarContadores();
    popularCidades();
    aplicarFiltros();
    renderizarPagina();
    initFiltros();
    initBusca();
    initControlesResultados();
    initMenuMobile();
    initCarouselDepoimentos();
    initFormulario();
    initHeaderScroll();
    
    if (window.location.pathname.includes('detalhes.html')) {
        const params = new URLSearchParams(window.location.search);
        const id = parseInt(params.get('id')) || 1;
        renderizarDetalhes(id);
    }
});
