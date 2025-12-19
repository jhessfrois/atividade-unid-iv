<p align="center">
  <img alt="Logo Faculdade Unyleya" src="https://i.imgur.com/u4qrscz.png" width="200px" />
</p> 

<p align="center">
Atividade referente à Unidade IV de Modern Web.
</p>

<p align="center">
  <a href="#-linguagens">Linguagens</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-atividade">Atividade</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-github-pages">Github Pages</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-licença">Licença</a>
</p>

<p align="center">
  <img alt="License" src="https://camo.githubusercontent.com/cd878d57e2b361acc4718461dd7a9c2828f3c132dcfb18d363883883a7df60a3/68747470733a2f2f696d672e736869656c64732e696f2f6769746875622f6c6963656e73652f496c65726961796f2f6d61726b646f776e2d6261646765733f7374796c653d666f722d7468652d6261646765">
</p>

<br>

<p align="center">
  <img alt="Preview do projeto desenvolvido." src="https://i.imgur.com/3msEEdR.png" width="80%">
  <img alt="Preview do projeto desenvolvido." src="https://i.imgur.com/gIzFPdX.png" width="80%">
</p>

> Atividade realizada no dia 19 de Dezembro de 2025

## 🚀 Linguagens

Essa atividade foi realizada com as seguintes linguagens:

- ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
- ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)


## 📖 Atividades

### 🛒 TechStore - E-commerce de Eletrônicos

> Atividade Final: Projeto de Front-end com Consumo de API e Clean Code.

### ✨ Funcionalidades

* **Consumo de API:** Carregamento dinâmico de produtos via [Fake Store API](https://fakestoreapi.com/).
* **Carrinho de Compras:** Adição de itens, cálculo automático do total e visualização via modal.
* **Dark Mode:** Alternância de tema (Claro/Escuro) com persistência visual utilizando variáveis CSS.
* **Layout Responsivo:** Adaptação para dispositivos móveis e desktops (Mobile First/Grid Layout).
* **Feedback Visual:** Indicadores de carregamento e confirmação ao adicionar produtos.

---

## 🛠 Tecnologias Utilizadas

* **HTML5:** Estrutura semântica (`header`, `main`, `article`, `footer`).
* **CSS3:**
    * Flexbox e CSS Grid para layout.
    * Variáveis (`:root`) para gerenciamento de cores e temas.
    * Media Queries para responsividade.
* **JavaScript (ES6+):**
    * **Fetch API:** Para requisições assíncronas.
    * **Async/Await:** Para tratamento de promessas de forma limpa.
    * **DOM Manipulation:** Para renderização dinâmica dos cards.

---

## 🧼 Aplicação de Clean Code

Conforme solicitado na atividade, o código JavaScript foi refatorado seguindo boas práticas:

1.  **Nomes Significativos:** Variáveis e funções possuem nomes que descrevem exatamente o que fazem (ex: `buscarProdutosAPI` em vez de apenas `buscar`).
2.  **Responsabilidade Única (SRP):** Cada função realiza apenas uma tarefa:
    * `buscarProdutosAPI()`: Apenas busca os dados.
    * `renderizarProdutos()`: Apenas cria o HTML.
    * `adicionarAoCarrinho()`: Apenas gerencia a lógica de dados do carrinho.
3.  **DRY (Don't Repeat Yourself):** A lógica de feedback visual dos botões foi centralizada para evitar repetição de código.
4.  **Tratamento de Erros:** Uso de blocos `try/catch` para garantir que falhas na API não quebrem a aplicação silenciosamente.

---

## 🔌 API Utilizada

Os dados são provenientes da **Fake Store API**.
* **Endpoint:** `https://fakestoreapi.com/products/category/electronics`
* **Método:** GET
* **Resposta:** JSON contendo lista de objetos (título, preço, descrição, imagem).

---
## ✒️ Autor

Desenvolvido por **Jhéssica Elaine Frois Santos** <br>
*Curso de Análise e Desenvolvimento de Sistemas*

## 💻 GitHub Pages

[🔗 Clique aqui para acessar](https://jhessfrois.github.io/atividade-unid-iv/)

## **🤍 Contato**

[<img src='https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white' alt='Instagram' height='30'>](https://www.instagram.com/jhessfrois.tech)
[<img src='https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white' alt='Linkedin' height='30'>](https://www.linkedin.com/in/jhessfrois/)
[<img src='https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white' alt='Gmail' height='30'>](jhessfsantos@gmail.com)

## 📝 Licença

Esse projeto está sob a licença MIT.
