const produtos = [];
class Produto{
    constructor(id, nome, marca, preco, peso, imagem){
        this.id = id;
        this.nome = nome;
        this.marca = marca;
        this.preco = preco;
        this.peso = peso;
        this.imagem = imagem;
    }
    comoCard(){
        const card = document.createElement("article");
        card.setAttribute("class", "card");
        card.innerHTML = `
            <a href="detalhes.html?id=${this.id}">
                <img src="${this.imagem}" alt="${this.nome}">
                <h3>${this.nome}</h3>
            </a>
            <p>${this.peso}</p>
            <p class="preco">${this.preco.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})}</p>
            <button class="adicionar">Adicionar ao carrinho</button>
        `;
        card.querySelector(".adicionar").addEventListener("click", function(){
            alert("Produto adicionado ao carrinho!");
        });
        return card;
    }
    comoDetalhe(){
        return `
            <div class="detail-photo">
                <img src="${this.imagem}" alt="${this.nome}">
            </div>
            <div class="detail-info">
                <h1>${this.nome}</h1>
                <p>Marca: ${this.marca}</p>
                <p>Peso: ${this.peso}</p>
                <p class="preco">${this.preco.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})}</p>
                <p>Alimento selecionado para ajudar no cuidado e bem-estar do seu pet.</p>
                <button id="adicionar-detalhe">Adicionar ao carrinho</button>
            </div>
        `;
    }
}
window.addEventListener("load", function(){
    const p1 = new Produto(1, "Ração Whiskas Carne", "Whiskas", 39.90, "2,7 kg", "imagens/whiskas.webp");
    const p2 = new Produto(2, "Ração Royal Canin Medium", "Royal Canin", 169.90, "15 kg", "imagens/royal-canin.webp");
    const p3 = new Produto(3, "Ração Pedigree Filhote", "Pedigree", 29.90, "900 g", "imagens/pedigree.webp");
    const p4 = new Produto(4, "Ração Premier Ambientes Internos", "Premier", 149.90, "2,5 kg", "imagens/premier.webp");

    produtos.push(p1, p2, p3, p4);

    mostrarProdutos(produtos, "destaques");
    mostrarProdutos(produtos, "lista-produtos");
    buscarProdutos();
    mostrarDetalhes();
});
function mostrarProdutos(lista, local){
    const area = document.getElementById(local);
    if(area){
        area.innerHTML = "";
        for(let i = 0; i < lista.length; i++){
            area.append(lista[i].comoCard());
        }
    }
}
function buscarProdutos(){
    const campo = document.getElementById("busca");
    if(campo){
        campo.addEventListener("input", function(){
            const palavra = campo.value.toLowerCase();
            const resultado = produtos.filter(function(item){
                return item.nome.toLowerCase().includes(palavra) || item.marca.toLowerCase().includes(palavra);
            });
            mostrarProdutos(resultado, "lista-produtos");
        });
    }
}
function mostrarDetalhes(){
    const area = document.getElementById("detalhe-produto");
    if(area){
        const parametros = new URLSearchParams(window.location.search);
        const id = Number(parametros.get("id"));
        let produto = produtos[0];

        for(let i = 0; i < produtos.length; i++){
            if(produtos[i].id === id){
                produto = produtos[i];
            }
        }

        area.innerHTML = produto.comoDetalhe();
        document.getElementById("adicionar-detalhe").addEventListener("click", function(){
            alert("Produto adicionado ao carrinho!");
        });
    }
}
