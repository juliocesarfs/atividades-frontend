document.addEventListener('DOMContentLoaded', function() {
    const confirmarBtn = document.getElementById('confirmarBtn');
    const cadastrarBtn = document.getElementById('cadastrarBtn');
    
    // Botão Confirmar - redireciona para a página de produtos (conforme PDF)
    if (confirmarBtn) {
        confirmarBtn.addEventListener('click', function() {
            window.location.href = 'produtos.html';
        });
    }
    
    // Botão Cadastrar Novo Usuário
    if (cadastrarBtn) {
        cadastrarBtn.addEventListener('click', function() {
            window.location.href = 'cadastro.html';
        });
    }
});