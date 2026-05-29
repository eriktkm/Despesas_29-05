function carregarDespesas(filtro = ""){

    let area = document.getElementById("despesas")

    area.innerHTML = ""

    let id = localStorage.getItem('id')

    for(let i = 1; i <= id; i++){

        let dados = localStorage.getItem(i)

        if(dados == null){
            continue
        }

        let d = JSON.parse(dados)

        let texto = `
            ${d.tipo}
            ${d.descricao}
        `.toLowerCase()

        if(!texto.includes(filtro.toLowerCase())){
            continue
        }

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

/* ===== PESQUISA ===== */

document.getElementById("pesquisa").addEventListener("input", function(){

    carregarDespesas(this.value)

})

document.getElementById("pesquisa").addEventListener("input", function(){

    let valor = this.value.trim()

    if(valor == ""){

        document.getElementById("despesas").innerHTML = ""

        return
    }

    carregarDespesas(valor)

})