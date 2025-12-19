// =========================================================
// VARIÁVEIS GLOBAIS E SELETORES
// =========================================================
const containerProdutos = document.getElementById("lista-produtos")
const contadorCarrinho = document.getElementById("contador-carrinho")
const modalCarrinho = document.getElementById("modal-carrinho")
const listaItensCarrinho = document.getElementById("itens-carrinho")
const spanTotal = document.getElementById("total-carrinho")
const btnCarrinho = document.getElementById("btn-carrinho")
const btnFechar = document.getElementById("fechar-carrinho")
const btnTema = document.getElementById("btn-tema")

let carrinho = []

// =========================================================
// 1. CONSUMO DA API (FETCH)
// =========================================================

/**
 * Busca produtos de eletrônicos na Fake Store API
 */
async function buscarProdutosAPI() {
  try {
    // Feedback visual de carregamento (opcional, mas boa prática)
    containerProdutos.innerHTML = "<p>Carregando produtos...</p>"

    const resposta = await fetch(
      "https://fakestoreapi.com/products/category/electronics"
    )
    const produtos = await resposta.json()

    renderizarProdutos(produtos)
  } catch (erro) {
    console.error("Erro ao buscar produtos:", erro)
    containerProdutos.innerHTML =
      "<p>Erro ao carregar produtos. Tente novamente.</p>"
  }
}

// =========================================================
// 2. RENDERIZAÇÃO NA TELA
// =========================================================

/**
 * Recebe a lista de produtos e cria o HTML dinamicamente
 */
function renderizarProdutos(listaDeProdutos) {
  containerProdutos.innerHTML = "" // Limpa o "Carregando..."

  listaDeProdutos.forEach((produto) => {
    // Cria o elemento article
    const card = document.createElement("article")
    card.classList.add("card-produto")

    // Monta o HTML interno usando Template String
    card.innerHTML = `
      <img src="${produto.image}" alt="${produto.title}">
      <div class="info-produto">
        <h3>${produto.title}</h3>
        <p>${produto.description.substring(0, 100)}...</p>
        <span class="preco">R$ ${produto.price.toFixed(2)}</span>
        <button class="btn-comprar" data-id="${produto.id}" data-nome="${
      produto.title
    }" data-preco="${produto.price}">
          Comprar
        </button>
      </div>
    `

    containerProdutos.appendChild(card)
  })

  // Após criar os botões no DOM, adicionamos os eventos
  adicionarEventosBotoes()
}

// =========================================================
// 3. LÓGICA DO CARRINHO
// =========================================================

function adicionarEventosBotoes() {
  const botoes = document.querySelectorAll(".btn-comprar")

  botoes.forEach((botao) => {
    botao.addEventListener("click", (event) => {
      const { nome, preco } = event.target.dataset // Desestruturação (Clean Code)

      adicionarAoCarrinho(nome, parseFloat(preco))
      feedbackVisualBotao(event.target)
    })
  })
}

function adicionarAoCarrinho(nome, preco) {
  carrinho.push({ nome, preco })
  atualizarContador()
}

function atualizarContador() {
  contadorCarrinho.innerText = carrinho.length
}

function feedbackVisualBotao(botao) {
  const textoOriginal = botao.innerText
  botao.innerText = "Adicionado! ✓"
  botao.style.backgroundColor = "#27ae60"

  setTimeout(() => {
    botao.innerText = textoOriginal
    botao.style.backgroundColor = ""
  }, 1500)
}

// =========================================================
// 4. MODAL E INTERFACE
// =========================================================

function atualizarModal() {
  listaItensCarrinho.innerHTML = ""
  let total = 0

  if (carrinho.length === 0) {
    listaItensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>"
    spanTotal.innerText = "R$ 0,00"
    return
  }

  carrinho.forEach((item) => {
    const div = document.createElement("div")
    div.classList.add("item-carrinho")
    div.innerHTML = `
      <span>${item.nome}</span>
      <span>R$ ${item.preco.toFixed(2)}</span>
    `
    listaItensCarrinho.appendChild(div)
    total += item.preco
  })

  spanTotal.innerText = `R$ ${total.toFixed(2)}`
}

// Event Listeners do Modal
btnCarrinho.addEventListener("click", () => {
  modalCarrinho.classList.remove("hidden")
  atualizarModal()
})

btnFechar.addEventListener("click", () => {
  modalCarrinho.classList.add("hidden")
})

// =========================================================
// 5. TEMA E DATA
// =========================================================

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode")
  const isDark = document.body.classList.contains("dark-mode")
  btnTema.innerText = isDark ? "☀️" : "🌙"
})

document.getElementById("data-atual").innerText = new Date().getFullYear()

// =========================================================
// INICIALIZAÇÃO
// =========================================================
// Inicia a busca assim que o script carrega
buscarProdutosAPI()

/*
REFLEXÃO SOBRE CLEAN CODE (Requisito da Atividade):

Neste projeto, apliquei os princípios de Clean Code da seguinte forma:

1. Nomes Significativos: Substituí variáveis genéricas por nomes descritivos (ex: 'buscarProdutosAPI' em vez de 'carregar', 'listaDeProdutos' em vez de 'arr').
2. Princípio da Responsabilidade Única (SRP): Separei a lógica em funções pequenas. Uma função busca os dados (Fetch), outra cria o HTML (Render), e outra gerencia o carrinho.
3. Evitar Repetição (DRY): A lógica de feedback visual do botão foi centralizada em uma função própria, evitando código duplicado nos event listeners.
4. Comentários Úteis: Usei comentários apenas para explicar o "porquê" ou dividir seções, deixando o código autoexplicativo na maior parte.
5. Async/Await: Utilizei a sintaxe moderna para lidar com a API, tornando o fluxo de dados assíncrono mais legível do que o uso excessivo de .then().
*/