class despesas{

    constructor(ano, mes, dia, tipo, descricao, valor){

        this.ano = ano
        this.mes = mes
        this.dia = dia
        this.tipo = tipo
        this.descricao = descricao
        this.valor = valor
    }
}

class Bd{

    constructor(){

        let id = localStorage.getItem('id')

        if(id == null){

            localStorage.setItem('id', 0)

        }
    }

    getProximo(){

        let proximoId = localStorage.getItem('id')

        return parseInt(proximoId) + 1
    }

    gravar(d){

        let id = this.getProximo()

        localStorage.setItem(id, JSON.stringify(d))

        localStorage.setItem('id', id)
    }
}

let bd = new Bd()

function cadastrar(){

    let ano = document.getElementById("ano").value
    let mes = document.getElementById("mes").value
    let dia = document.getElementById("dia").value
    let tipo = document.getElementById("tipo").value
    let descricao = document.getElementById("descricao").value
    let valor = document.getElementById("valor").value

    let d = new despesas(ano, mes, dia, tipo, descricao, valor)

    bd.gravar(d)

    carregarDespesas()

    limparCampos()
}

function limparCampos(){

    document.getElementById("dia").value = ""
    document.getElementById("descricao").value = ""
    document.getElementById("valor").value = ""

}

function carregarDespesas(){

    let area = document.getElementById("despesas")

    area.innerHTML = ""

    let id = localStorage.getItem('id')

    for(let i = 1; i <= id; i++){

        let dados = localStorage.getItem(i)

        if(dados == null){
            continue
        }

        let d = JSON.parse(dados)

        area.innerHTML += `

        <div class="card-despesa">

            <div class="info">

                <p><strong>Data:</strong> ${d.dia}/${d.mes}/${d.ano}</p>

                <p><strong>Tipo:</strong> ${d.tipo}</p>

                <p><strong>Descrição:</strong> ${d.descricao}</p>

                <p><strong>Valor:</strong> R$ ${d.valor}</p>

            </div>

        </div>

        `
    }
}

window.onload = function(){

    carregarDespesas()

}