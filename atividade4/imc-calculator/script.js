document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('imcForm');
    const altura = document.getElementById('altura');
    const peso = document.getElementById('peso');
    const imcValue = document.getElementById('imcValue');
    const situacao = document.getElementById('situacao');
    const grauObesidade = document.getElementById('grauObesidade');
    const calcularBtn = document.getElementById('calcular');
    const limparBtn = document.getElementById('limpar');

    const errorElements = {
        altura: document.getElementById('errorAltura'),
        peso: document.getElementById('errorPeso')
    };

    function clearErrors() {
        Object.values(errorElements).forEach(errorElement => {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        });

        [altura, peso].forEach(input => {
            input.classList.remove('input-error');
        });
    }

    function showError(field, message) {
        const errorElement = errorElements[field];
        const inputElement = document.getElementById(field);

        errorElement.textContent = message;
        errorElement.classList.add('show');
        inputElement.classList.add('input-error');
    }

    function validateInputs() {
        clearErrors();
        let isValid = true;

        if (!altura.value.trim()) {
            showError('altura', 'Por favor, insira a altura');
            isValid = false;
        } else if (isNaN(altura.value) || parseFloat(altura.value) <= 0) {
            showError('altura', 'Digite uma altura válida');
            isValid = false;
        } else if (parseFloat(altura.value) > 3) {
            showError('altura', 'Altura deve ser em metros (ex: 1.75)');
            isValid = false;
        }

        if (!peso.value.trim()) {
            showError('peso', 'Por favor, insira o peso');
            isValid = false;
        } else if (isNaN(peso.value) || parseFloat(peso.value) <= 0) {
            showError('peso', 'Digite um peso válido');
            isValid = false;
        } else if (parseFloat(peso.value) > 500) {
            showError('peso', 'Digite um peso válido');
            isValid = false;
        }

        return isValid;
    }

    function calculateIMC() {
        const alturaValue = parseFloat(altura.value);
        const pesoValue = parseFloat(peso.value);

        const imc = pesoValue / (alturaValue * alturaValue);
        return parseFloat(imc.toFixed(2));
    }

    function getIMCClassification(imc) {
        if (imc < 16) {
            return {
                situacao: 'Magreza grave',
                grau: '0'
            };
        } else if (imc >= 16 && imc <= 16.9) {
            return {
                situacao: 'Magreza moderada',
                grau: '0'
            };
        } else if (imc >= 17 && imc <= 18.5) {
            return {
                situacao: 'Magreza leve',
                grau: '0'
            };
        } else if (imc >= 18.6 && imc <= 24.9) {
            return {
                situacao: 'Peso ideal',
                grau: '0'
            };
        } else if (imc >= 25 && imc <= 29.9) {
            return {
                situacao: 'Sobrepeso',
                grau: '0'
            };
        } else if (imc >= 30 && imc <= 34.9) {
            return {
                situacao: 'Obesidade grau I',
                grau: 'I'
            };
        } else if (imc >= 35 && imc <= 39.9) {
            return {
                situacao: 'Obesidade grau II',
                grau: 'II'
            };
        } else {
            return {
                situacao: 'Obesidade grau III',
                grau: 'III'
            };
        }
    }

    function displayResults(imc, classification) {
        imcValue.value = imc;
        situacao.value = classification.situacao;
        grauObesidade.value = classification.grau;

        document.querySelector('.result-section').classList.add('success-animation');

        setTimeout(() => {
            document.querySelector('.result-section').classList.remove('success-animation');
        }, 600);
    }

    function clearResults() {
        imcValue.value = '';
        situacao.value = '';
        grauObesidade.value = '';
    }

    [altura, peso].forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('input-error')) {
                const fieldName = this.id;
                if (this.value.trim() && !isNaN(this.value) && parseFloat(this.value) > 0) {
                    this.classList.remove('input-error');
                    errorElements[fieldName].classList.remove('show');
                    errorElements[fieldName].textContent = '';
                }
            }
        });

        input.addEventListener('keypress', function(e) {
            const char = String.fromCharCode(e.which);
            if (!/[0-9\.]/.test(char)) {
                e.preventDefault();
            }
        });

        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                form.dispatchEvent(new Event('submit'));
            }
        });
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateInputs()) {
            const imc = calculateIMC();
            const classification = getIMCClassification(imc);
            displayResults(imc, classification);
        }
    });

    limparBtn.addEventListener('click', function() {
        altura.value = '';
        peso.value = '';
        clearResults();
        clearErrors();
    });
});