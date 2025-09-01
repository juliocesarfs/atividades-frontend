document.addEventListener('DOMContentLoaded', function () {
    const confirmarBtn = document.getElementById('confirmarBtn');
    const cadastrarBtn = document.getElementById('cadastrarBtn');
    const salvarBtn = document.getElementById('salvarBtn');

    if (confirmarBtn) {
        confirmarBtn.addEventListener('click', function () {
            window.location.href = 'welcome.html';
        });
    }

    if (cadastrarBtn) {
        cadastrarBtn.addEventListener('click', function () {
            window.location.href = 'cadastro.html';
        });
    }

    if (salvarBtn) {
        salvarBtn.addEventListener('click', function () {
            alert('Cadastro salvo com sucesso! Redirecionando para o login...');
            window.location.href = 'index.html';
        });
    }

    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 11) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
                this.value = value;
            }
        });
    }

    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function () {
            let value = this.value.replace(/\D/g, '');
            if (value.length <= 8) {
                value = value.replace(/(\d{5})(\d{3})/, '$1-$2');
                this.value = value;
            }
        });
    }
});