let form = document.querySelector('.cadastro');
let produtos = [], qtdTotal = 0, valorTotal = 0;

// Captura o submit do formulário
form.addEventListener("submit", function (e) {
    e.preventDefault(); // evita recarregar a página
    gerarNota();
});

function gerarNota() {
    const edi = document.querySelector('.ediGerado');

    form.classList.remove('ativa');
    edi.innerHTML = "";

    const valores = [
        `ST*850*${document.getElementById("tipoNota").value}`,
        `BG*${document.getElementById("numeroNota").value}*${date(document.getElementById("date").value)}`,
        `N1*EMPRESA SYSTEMPA*RUA VENÂNCIO AIRES 1233. BAIRRO CENTRO*SANTA MARIA - RS*5533334444*001010100-0001`,
        `N2*${document.getElementById("nomeCliente").value.toUpperCase()}*${document.getElementById("enderecoCliente").value.toUpperCase()}*${document.getElementById("cidadeCliente").value.toUpperCase()}*${document.getElementById("telefoneCliente").value}*${document.getElementById("cnpjCliente").value}`,
        ...produtos,
        `CTT*${qtdTotal}*${valorTotal}`,
        `SE*${document.getElementById("numeroNota").value}`
    ];

    valores.forEach(valor => {
        const p = document.createElement("p");
        p.textContent = valor;
        edi.appendChild(p);
    });

    const blob = new Blob([valores.join("\n")], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `nota_${document.getElementById("numeroNota").value}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);

    form.reset();
    produtos = [];
    qtdTotal = 0;
    valorTotal = 0;
    document.getElementById("preview").innerHTML = "";
}

function date(data) {
    let [ano, mes, dia] = data.split('-');
    return `${dia}${mes}${ano}`;
}

let count = 1;
function adicionarItem() {
    const qtd = document.getElementById("qtd"),
        desc = document.getElementById("desc"),
        val = document.getElementById("val");

    if (!qtd.value || !desc.value || !val.value) {
        alert("Preencha todos os campos do item!");
        return;
    }

    let valor = `PO${count}*${qtd.value}*${desc.value.toUpperCase()}*${Number(val.value).toFixed(2)}*${(qtd.value * val.value).toFixed(2)}`;
    produtos.push(valor);

    qtdTotal += Number(qtd.value);
    valorTotal += qtd.value * val.value;

    const preview = document.getElementById("preview");
    const li = document.createElement("li");
    li.textContent = valor;
    preview.appendChild(li);

    // limpa inputs do item
    qtd.value = "";
    desc.value = "";
    val.value = "";
    count++;
}