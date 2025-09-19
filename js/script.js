function somar() {
    n1 = prompt('Digite o primeiro valor: ')
    n2 = prompt('Agora, Digite o segundo valor:')
    let res = parseFloat(n1) + parseFloat(n2)
    document.getElementById('n1').textContent = n1;
    document.getElementById('n2').textContent = n2;
    document.getElementById('res').textContent = res;
}