async function carregarCategorias() {
    const response = await fetch('http://localhost:8080/categorias')
    const categorias = await response.json()
    preencherTabela(categorias)
}

function preencherTabela(categorias) {
    const tbody = document.getElementById('tabelaBody')
    tbody.innerHTML = ''

    categorias.forEach(function(categoria) {
        const linha = `
            <tr>
                <td>${categoria.id}</td>
                <td>${categoria.nome}</td>
                <td>${categoria.ativo ? 'Sim' : 'Não'}</td>
                <td>
                    <button class="btn-acao" onclick="deletarCategoria(${categoria.id}, '${categoria.nome}')">Remover</button>
                </td>
            </tr>
        `
        tbody.innerHTML += linha
    })
}

async function salvarCategoria() {
    const nome = document.getElementById('inputNome').value

    if (!nome) {
        alert('Informe o nome da categoria')
        return
    }

    const response = await fetch('http://localhost:8080/categorias', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome: nome })
    })

    if (response.ok) {
        alert('Categoria criada com sucesso!')
        fecharFormulario()
        carregarCategorias()
    } else {
        const erro = await response.json()
        alert(erro.message)
    }
}

async function deletarCategoria(id, nome) {
    const confirmou = confirm(`Tem certeza que deseja remover "${nome}"?`)

    if (confirmou) {
        const response = await fetch(`http://localhost:8080/categorias/${id}`, {
            method: 'DELETE'
        })

        if (response.ok) {
            alert('Categoria removida com sucesso!')
            carregarCategorias()
        } else {
            alert('Erro ao remover categoria')
        }
    }
}

function abrirFormulario() {
    document.getElementById('inputNome').value = ''
    document.getElementById('overlay').style.display = 'flex'
}

function fecharFormulario() {
    document.getElementById('overlay').style.display = 'none'
}

carregarCategorias()