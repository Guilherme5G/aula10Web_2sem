function salvarItem(){
    //obtem o item inserido pelo usuario
    const item = document.getElementById('item').value;
 
    //verifica se o ite não está vazio
    if (item !== '') {
        //Obtém a lista existente do localStorage ou cria
        let lista = JSON.parse(localStorage.getItem('lista')) || [];
        //adiciona o novo item a lista
        lista.push(item);
        //Armazena a lista atualizada no localStorage
        localStorage.setItem('lista', JSON.stringify(lista));
        //limpa o campo de entrada
        document.getElementById('item').value = '';
    }
}

function visualizarLista() {
    // obtem a lista rmazenada no localStorage
    const lista = JSON.parse(localStorage.getItem('lista')) || [];
    // Sleciona o elemento ul para exibir a lista
    const listaHtml = document.getElementById('lista');
    // limpa o conteudo da lista HTML
    listaHtml.innerHTML = '';


    // percorre cada item da lista
    lista.forEach(item => {
        // cria um elemento li para cada item
        const li = document.createElement('li');
        // define o conteudo do elemento li como o item
        li.textContent = item;
        // adiciona o elemento li a lista HTML
        listaHtml.appendChild(li);
    });
}


function limparLista() {
    // remove a lista do localstorage
    localStorage.removeItem('lista');
    // limpa a lista exibida na pagina
    document.getElementById('lista').innerHTML = '';
}