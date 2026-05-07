let produtoEditandoId = null


async function carregarProdutos() {
    const response = await fetch('http://localhost:8080/produtos')
    const produtos = await response.json()
    preencherTabela(produtos)
}

function preencherTabela(produtos) {
    const tbody = document.getElementById('tabelaBody')
    tbody.innerHTML = ''

    produtos.forEach(function(produto) {
        const linha = `
            <tr>
                <td>${produto.id}</td>
                <td>${produto.nome}</td>
                <td>${produto.categoria.nome}</td>
                <td>R$${produto.preco}</td>
                <td>${produto.quantidadeEmEstoque}</td>
                <td>${produto.ativo ? 'Sim' : 'Não'}</td>
                <td>
                    <button class="btn-acao" onclick="abrirEdicao(${produto.id}, '${produto.nome}', ${produto.preco}, ${produto.quantidadeEmEstoque}, ${produto.categoria.id})">Editar</button>
                    <button class="btn-acao" onclick="deletarProduto(${produto.id})">Remover</button>
                    <button class="btn-acao" onclick="abrirVenda(${produto.id})">Vender</button>
                </td>
            </tr>
        `
        tbody.innerHTML += linha
    })
}

async function carregarCategorias(){
    const response = await fetch('http://localhost:8080/categorias')
    const categorias = await response.json()
    const select = document.getElementById('inputCategoria')

    categorias.forEach(function(categoria){
        const option = document.createElement('option')
        option.value = categoria.id
        option.text = categoria.nome
        select.appendChild(option)
    })
}

async function salvarProduto(){
    const nome = document.getElementById('inputNome').value
    const preco = document.getElementById('inputPreco').value
    const quantidade = document.getElementById('inputQtd').value
    const categoriaId = document.getElementById('inputCategoria').value

    const produto = {
        nome: nome,
        preco: preco,
        quantidadeEmEstoque: quantidade,
        categoriaId: categoriaId
    }

    let url = 'http://localhost:8080/produtos'
    let method = 'POST'

    if (produtoEditandoId !== null) {
        url = `http://localhost:8080/produtos/${produtoEditandoId}`
        method = 'PUT'
    }

    const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(produto)
    })

    if (response.ok) {
        alert(produtoEditandoId ? 'Produto atualizado!' : 'Produto cadastrado!')
        produtoEditandoId = null
        fecharFormulario()
        carregarProdutos()
    } else {
        alert('Erro ao salvar produto')
    }
}


async function abrirFormulario(){
    const formulario = document.getElementById('overlay')
    formulario.style.display = 'flex'
}

function fecharFormulario() {
    produtoEditandoId = null
    document.getElementById('inputNome').value = ''
    document.getElementById('inputPreco').value = ''
    document.getElementById('inputQtd').value = ''
    document.getElementById('inputCategoria').value = ''
    document.getElementById('overlay').style.display = 'none'
}

async function deletarProduto(id){
    const confirmou = confirm('Tem certeza que deseja remover este produto?')
    
    if (confirmou) {
        const response = await fetch(`http://localhost:8080/produtos/${id}`,{
            method: 'DELETE',
        })

        if (response.ok) {
            alert('Produto removido com sucesso!')
            carregarProdutos()
        } else {
            alert('Erro ao remover produto')
        }
    }
}

function abrirEdicao(id, nome, preco, quantidade, categoriaId) {
    produtoEditandoId = id

    document.getElementById('inputNome').value = nome
    document.getElementById('inputPreco').value = preco
    document.getElementById('inputQtd').value = quantidade
    document.getElementById('inputCategoria').value = categoriaId

    document.getElementById('overlay').style.display = 'flex'
}

let todosProdutos = []  // adiciona no topo do arquivo

async function carregarProdutos() {
    const response = await fetch('http://localhost:8080/produtos')
    todosProdutos = await response.json()  // guarda na variável global
    preencherTabela(todosProdutos)
}

function filtrarProdutos() {
    const busca = document.getElementById('inputBusca').value.toLowerCase()

    const filtrados = todosProdutos.filter(function(produto) {
        return produto.nome.toLowerCase().includes(busca)
    })

    preencherTabela(filtrados)
}

let produtoVendendoId = null

function abrirVenda(id) {
    produtoVendendoId = id
    document.getElementById('inputVendaQtd').value = ''
    document.getElementById('overlayVenda').style.display = 'flex'
}

function fecharVenda() {
    produtoVendendoId = null
    document.getElementById('overlayVenda').style.display = 'none'
}

async function confirmarVenda() {
    const quantidade = document.getElementById('inputVendaQtd').value

    const response = await fetch(`http://localhost:8080/produtos/${produtoVendendoId}/vender`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantidade: quantidade })
    })

    if (response.ok) {
        alert('Venda registrada com sucesso!')
        fecharVenda()
        carregarProdutos()
    } else {
        const erro = await response.json()
        alert(erro.message)
    }
}
carregarProdutos()
carregarCategorias()