document.addEventListener('DOMContentLoaded', function() {
    // Elementos da página de login
    const confirmarBtn = document.getElementById('confirmarBtn');
    const cadastrarBtn = document.getElementById('cadastrarBtn');
    const salvarBtn = document.getElementById('salvarBtn');
    
    // Botão Confirmar - redireciona para a página de boas-vindas
    if (confirmarBtn) {
        confirmarBtn.addEventListener('click', function() {
            window.location.href = 'welcome.html';
        });
    }
    
    // Botão Cadastrar Novo Usuário - redireciona para a página de cadastro
    if (cadastrarBtn) {
        cadastrarBtn.addEventListener('click', function() {
            window.location.href = 'cadastro.html';
        });
    }
    
    // Botão Salvar - redireciona de volta para a página de login
    if (salvarBtn) {
        salvarBtn.addEventListener('click', function() {
            alert('Cadastro salvo com sucesso! Redirecionando para o login...');
            window.location.href = 'index.html';
        });
    }
    
    // Formatação automática do CPF
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                this.value = value;
            }
        });
    }
    
    // Formatação automática do CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 8) {
                value = value.replace(/(\d{5})(\d{3})/, '$1-$2');
                this.value = value;
            }
        });
    }
});