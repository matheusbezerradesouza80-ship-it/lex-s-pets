// ========================================
// 🐾 LEX'S PETS WHATSAPP E-COMMERCE - 100% COMPLETO COM SUAS FOTOS
// ========================================

let cart = JSON.parse(localStorage.getItem('lex-pets-cart')) || [];
let usuario = JSON.parse(localStorage.getItem('lex-pets-usuario')) || null;
let temaAtual = localStorage.getItem('lex-pets-theme') || 'light';

const catalogoLexPets = {
    caes: [
        {id:1, marca:"Nutrive Select", linha:"Frango", categoria:"filhotes-pequeno", peso:"1 kg*", preco:"R$ 22,90", img:"nutrive filhote.jpeg"},
        {id:2, marca:"Performa Natural", linha:"Arroz, Frango, Vegetais, Mirtilo e Maçã", categoria:"adultos-pequeno", peso:"1 kg*", preco:"R$ 35,90", img:"performe caes adultos.jpeg"},
        {id:3, marca:"Unic", linha:"Carne & Barbecue", categoria:"adultos-pequeno-mini", peso:"15 kg", preco:"R$ 115,00", img:"unic caes adultos1.jpeg"},
        {id:4, marca:"Unic", linha:"Carne & Barbecue", categoria:"adultos-medio-grande", peso:"15 kg", preco:"R$ 115,00", img:"unic caes adultos.jpeg"}
    ],
    gatos: [
        {id:5, marca:"Nutrive Select", linha:"Frango", categoria:"gatos-adultos", peso:"1 kg*", preco:"R$ 25,90", img:"Nutrive gato adulto.jpeg"},
        {id:6, marca:"Nutrive Select", linha:"Salmão e Arroz", categoria:"gatos-castrados", peso:"1 kg", preco:"R$ 26,90", img:"nutrive castrado.jpeg"},
        {id:7, marca:"Performa Natural", linha:"Salmão e Goiaba", categoria:"gatos-castrados", peso:"1 kg", preco:"R$ 40,00", img:"performes gatos castrados.jpeg"}
    ],
    ofertas: [
        {id:8, marca:"Nutrive Select", linha:"Frango", categoria:"gatos-adultos", peso:"1 kg*", preco:"R$ 25,90", img:"Nutrive gato adulto.jpeg"},
        {id:9, marca:"Unic", linha:"Carne BBQ", categoria:"adultos-medio-grande", peso:"15 kg", preco:"R$ 115,00", img:"unic caes adultos.jpeg"}
    ]
};

// ========================================
// 🚀 INICIALIZAÇÃO TOTAL
document.addEventListener('DOMContentLoaded', function() {
    initTudo();
    console.log('✅ LEX\'S PETS - 100% FUNCIONAL COM SUAS FOTOS!');
});

function initTudo() {
    initTema();
    initCarrinho();
    initUsuario();
    initTimer();
    carregarProdutos('gatos');
    initEventos();
    initFiltrosMarcas();
}

// ========================================
// 1. 🌙 TEMA
function initTema() {
    document.body.setAttribute('data-theme', temaAtual);
    const btnTema = document.getElementById('themeToggle');
    if (btnTema) {
        btnTema.textContent = temaAtual === 'dark' ? '☀️ LIGHT' : '🌙 DARK';
        btnTema.onclick = toggleTema;
    }
}

function toggleTema() {
    temaAtual = temaAtual === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', temaAtual);
    localStorage.setItem('lex-pets-theme', temaAtual);
    document.getElementById('themeToggle').textContent = temaAtual === 'dark' ? '☀️ LIGHT' : '🌙 DARK';
    showToast('Tema alterado! ✨');
}

// ========================================
// 2. 🛒 CARRINHO
function addToCart(nome, preco) {
    const itemExistente = cart.find(item => item.nome === nome);
    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        cart.push({ nome, preco, quantidade: 1 });
    }
    localStorage.setItem('lex-pets-cart', JSON.stringify(cart));
    updateCarrinhoUI();
    showToast(`${nome.split(' ')[0]} adicionado! 🛒`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('lex-pets-cart', JSON.stringify(cart));
    updateCarrinhoUI();
    showToast('Item removido! 🗑️');
}

function updateCarrinhoUI() {
    const lista = document.getElementById('cart-list');
    const contador = document.getElementById('cartCounter');
    const cartCount = document.getElementById('cartCount');
    
    if (lista) {
        lista.innerHTML = cart.length ? cart.map((item, i) => `
            <div class="cart-item">
                <div>
                    <strong>${item.nome}</strong>
                    <small>Qtd: ${item.quantidade} | ${item.preco}</small>
                </div>
                <button onclick="removeFromCart(${i})" class="remove-btn">🗑️</button>
            </div>
        `).join('') : '<p style="text-align: center; color: #666;">Carrinho vazio 🐾</p>';
    }
    
    const totalItens = cart.reduce((sum, item) => sum + item.quantidade, 0);
    if (contador) contador.textContent = totalItens || 0;
    if (cartCount) cartCount.textContent = totalItens || 0;
}

// ========================================
// 3. 📦 PRODUTOS
function carregarProdutos(categoria = 'gatos') {
    const grid = document.getElementById('productGrid');
    const produtos = catalogoLexPets[categoria] || [];
    const title = document.getElementById('categoryTitle');
    
    title.innerHTML = `${categoria.toUpperCase()} <span id="resultsCount">(${produtos.length} produtos)</span>`;
    
    grid.innerHTML = produtos.map(produto => `
        <div class="card" data-marca="${produto.marca.toLowerCase()}">
            <div class="badges">
                ${produto.peso.includes('*') ? '<span class="badge novo">NOVO</span>' : ''}
            </div>
            <img src="${produto.img}" alt="${produto.marca} ${produto.linha}" class="zoom-img" loading="lazy">
            <i class="far fa-heart fav-heart" onclick="toggleFavorito(event)" title="Favoritar"></i>
            
            <div class="brand">${produto.marca}</div>
            <div class="product-name">${produto.linha}</div>
            
            <div style="font-size: 28px; font-weight: 900; color: #25D366; margin: 20px 0;">
                ${produto.preco}
            </div>
            
            <button class="buy-btn add-cart-btn" data-nome="${produto.marca} ${produto.linha}" data-preco="${produto.preco}">
                🛒 ADICIONAR AO CARRINHO
            </button>
            <button class="buy-btn whatsapp-btn-card" data-marca="${produto.marca}" data-linha="${produto.linha}" data-peso="${produto.peso}" data-preco="${produto.preco}">
                💬 WHATSAPP
            </button>
            <small style="color: #666; font-size: 12px; display: block; margin-top: 10px;">${produto.peso}</small>
        </div>
    `).join('');
    
    initBotoesProdutos();
}

function initBotoesProdutos() {
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.onclick = function(e) {
            e.stopPropagation();
            addToCart(this.dataset.nome, this.dataset.preco);
        };
    });
    
    document.querySelectorAll('.whatsapp-btn-card').forEach(btn => {
        btn.onclick = function(e) {
            e.stopPropagation();
            comprarNoWhatsApp(this.dataset.marca, this.dataset.linha, this.dataset.peso, this.dataset.preco);
        };
    });
}

// ========================================
// 4. 📱 WHATSAPP
function comprarNoWhatsApp(marca, linha, peso, preco) {
    const mensagem = `Olá! 🐾 Vi a Lex's Pets!\n\n` +
        `🏷️ Marca: ${marca}\n` +
        `🍖 Sabor: ${linha}\n` +
        `📦 Peso: ${peso}\n` +
        `💰 Preço: ${preco}\n\n` +
        `Qual o prazo de entrega? 📦😺`;
    
    window.open(`https://wa.me/5511965026406?text=${encodeURIComponent(mensagem)}`, '_blank');
    showToast('Redirecionando pro WhatsApp! 📱✨');
}

// ========================================
// 5. 🛒 FINALIZAR
function finalizarCompra() {
    if (cart.length === 0) {
        showToast('Carrinho vazio! 🛒');
        return;
    }
    
    let mensagem = '🛒 *PEDIDO LEX\'S PETS*\n\n';
    cart.forEach(item => {
        mensagem += `• ${item.nome} x${item.quantidade} - ${item.preco}\n`;
    });
    
    mensagem += `\n📱 WhatsApp: ${usuario?.telefone || 'Não informado'}\n` +
                `⏰ Qual o prazo de entrega? 📦`;
    
    window.open(`https://wa.me/5511965026406?text=${encodeURIComponent(mensagem)}`, '_blank');
    showToast('Carrinho enviado pro WhatsApp! 📦✨');
    toggleCart();
}

// ========================================
// 6. 👤 USUÁRIO
function initUsuario() {
    const userBtn = document.querySelector('.user-login');
    if (userBtn) {
        if (usuario) {
            userBtn.innerHTML = `<i class="far fa-user"></i><span>Olá, <strong>${usuario.nome.split(' ')[0]}!</strong></span>`;
            userBtn.onclick = logout;
        } else {
            userBtn.innerHTML = `<i class="far fa-user"></i><span>👤 <strong>Cadastrar</strong><br>via WhatsApp</span>`;
            userBtn.onclick = cadastrarCliente;
        }
    }
}

function cadastrarCliente() {
    let nome = prompt('👤 Qual seu nome completo?');
    let telefone = prompt('📱 Seu WhatsApp (ex: 11965026406):');
    
    if (nome && telefone) {
        usuario = { nome, telefone };
        localStorage.setItem('lex-pets-usuario', JSON.stringify(usuario));
        initUsuario();
        showToast('Cadastro enviado! Bem-vindo(a)! 🎉');
    }
}

function logout() {
    usuario = null;
    localStorage.removeItem('lex-pets-usuario');
    initUsuario();
    showToast('Até logo! 👋');
}

// ========================================
// 7. 🔍 FILTROS + NAV
function initFiltrosMarcas() {
    document.querySelectorAll('.filter-list input[type="checkbox"]').forEach(cb => {
        cb.onchange = function() {
            const marcasSelecionadas = Array.from(document.querySelectorAll('.filter-list input:checked')).map(cb => cb.value);
            filtrarPorMarcas(marcasSelecionadas);
        };
    });
}

function filtrarPorMarcas(marcas) {
    document.querySelectorAll('.card').forEach(card => {
        const marcaCard = card.dataset.marca;
        card.style.display = (marcas.length === 0 || marcas.includes(marcaCard)) ? 'block' : 'none';
    });
}

function limparFiltros() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('.card').forEach(card => card.style.display = 'block');
    showToast('Filtros limpos! ✨');
}

// Nav categorias
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-cats li').forEach(li => {
        li.onclick = function() {
            document.querySelectorAll('.nav-cats li').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            carregarProdutos(this.dataset.category);
        };
    });
});

// ========================================
// 8. ⏰ TIMER
function initTimer() {
    let tempo = 13422;
    setInterval(() => {
        tempo--;
        const horas = Math.floor(tempo / 3600);
        const mins = Math.floor((tempo % 3600) / 60);
        const segs = tempo % 60;
        const timerEl = document.getElementById('promoTimer');
        if (timerEl) {
            timerEl.textContent = `${horas.toString().padStart(2,'0')}:${mins.toString().padStart(2,'0')}:${segs.toString().padStart(2,'0')}`;
        }
    }, 1000);
}

// ========================================
// 9. EVENTOS GLOBAIS
function initEventos() {
    document.getElementById('searchInput').oninput = performSearch;
    document.querySelector('.search-btn').onclick = performSearch;
    
    document.getElementById('cartBtn').onclick = toggleCart;
    document.querySelector('.close-cart').onclick = toggleCart;
    document.querySelector('.checkout-btn').onclick = finalizarCompra;
    
    window.openWhatsApp = function() {
        window.open('https://wa.me/5511965026406?text=Oi! Vi a Lex\'s Pets!', '_blank');
    };
}

function toggleCart() {
    document.getElementById('cartOverlay').classList.toggle('active');
}

function performSearch() {
    const termo = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('.card').forEach(card => {
        const nome = card.querySelector('.product-name')?.textContent.toLowerCase() || '';
        const marca = card.querySelector('.brand')?.textContent.toLowerCase() || '';
        card.style.display = (nome.includes(termo) || marca.includes(termo)) ? 'block' : 'none';
    });
}

function toggleFavorito(event) {
    event.stopPropagation();
    const heart = event.target;
    heart.classList.toggle('fas');
    heart.classList.toggle('far');
    heart.style.color = heart.classList.contains('fas') ? '#FF4444' : '#666';
}

function showToast(msg) {
    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function initCarrinho() {
    updateCarrinhoUI();
    initUsuario();
}

// CSS dinâmico para botões
const style = document.createElement('style');
style.textContent = `
    .remove-btn {
        background: #FF4444 !important;
        color: white !important;
        border: none !important;
        padding: 8px 16px !important;
        border-radius: 25px !important;
        font-weight: 700 !important;
        cursor: pointer !important;
        min-width: 80px;
    }
    .remove-btn:hover { background: #CC3333 !important; }
`;
document.head.appendChild(style);

// Torna funções globais
window.toggleCart = toggleCart;
window.finalizarCompra = finalizarCompra;
window.limparFiltros = limparFiltros;
window.openWhatsApp = openWhatsApp;
window.removeFromCart = removeFromCart;

console.log('🐾 LEX\'S PETS - 100% COMPLETO E FUNCIONAL!');
