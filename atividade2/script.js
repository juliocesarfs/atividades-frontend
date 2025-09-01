document.addEventListener('DOMContentLoaded', function() {
    // Carrinho de compras
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Atualizar display do carrinho
    function updateCartDisplay() {
        const cartTotal = document.getElementById('cartTotal');
        const cartItems = document.getElementById('cartItems');
        const orderTotal = document.getElementById('orderTotal');
        const orderItems = document.getElementById('orderItems');
        
        let total = 0;
        let itemCount = 0;
        
        cart.forEach(item => {
            total += item.price * item.quantity;
            itemCount += item.quantity;
        });
        
        const formattedTotal = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
        const itemText = itemCount === 1 ? 'item' : 'itens';
        
        if (cartTotal) cartTotal.textContent = `Total: ${formattedTotal}`;
        if (cartItems) cartItems.textContent = `${itemCount} ${itemText} no carrinho`;
        if (orderTotal) orderTotal.textContent = `Total: ${formattedTotal}`;
        if (orderItems) orderItems.textContent = `${itemCount} ${itemText}`;
        
        // Atualizar página de pagamento
        updatePaymentPage(total);
    }
    
    // Atualizar página de pagamento
    function updatePaymentPage(cartTotal) {
        const subtotal = document.getElementById('subtotal');
        const finalTotal = document.getElementById('finalTotal');
        
        if (subtotal && finalTotal) {
            const shipping = 29.90;
            const discount = 0.00;
            const total = cartTotal + shipping - discount;
            
            subtotal.textContent = `R$ ${cartTotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
            finalTotal.textContent = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
        }
    }
    
    // Adicionar produto ao carrinho
    window.addToCart = function(productId, productName, price) {
        const quantityInput = document.getElementById(`qty${productId}`);
        const quantity = parseInt(quantityInput.value) || 1;
        
        // Verificar se produto já existe no carrinho
        const existingProduct = cart.find(item => item.id === productId);
        
        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: price,
                quantity: quantity
            });
        }
        
        // Salvar no localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Atualizar display
        updateCartDisplay();
        
        // Feedback visual
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = 'Adicionado!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '#667eea';
        }, 1000);
    };
    
    // Limpar carrinho
    window.clearCart = function() {
        cart = [];
        localStorage.removeItem('cart');
        updateCartDisplay();
        alert('Carrinho limpo com sucesso!');
    };
    
    // Botão Finalizar Compra
    const finalizarCompraBtn = document.getElementById('finalizarCompraBtn');
    if (finalizarCompraBtn) {
        finalizarCompraBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Adicione pelo menos um produto ao carrinho antes de finalizar a compra!');
                return;
            }
            window.location.href = 'pagamento.html';
        });
    }
    
    // Formatação do número do cartão
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            let value = this.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            
            // Limitar a 16 dígitos (19 caracteres com espaços)
            if (formattedValue.length > 19) {
                formattedValue = formattedValue.substring(0, 19);
            }
            
            this.value = formattedValue;
        });
    }
    
    // Formatação da data de expiração
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
    
    // Formatação do CVV
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
    
    // Atualizar CVV máximo baseado na bandeira
    const cardBrandSelect = document.getElementById('cardBrand');
    if (cardBrandSelect) {
        cardBrandSelect.addEventListener('change', function() {
            if (cvvInput) {
                if (this.value === 'amex') {
                    cvvInput.maxLength = 4;
                    cvvInput.placeholder = '1234';
                } else {
                    cvvInput.maxLength = 3;
                    cvvInput.placeholder = '123';
                }
            }
        });
    }
    
    // Botão Finalizar
    const finalizarBtn = document.getElementById('finalizarBtn');
    if (finalizarBtn) {
        finalizarBtn.addEventListener('click', function() {
            // Validar campos obrigatórios
            const cardBrand = document.getElementById('cardBrand')?.value;
            const cardNumber = document.getElementById('cardNumber')?.value;
            const expiryDate = document.getElementById('expiryDate')?.value;
            const cvv = document.getElementById('cvv')?.value;
            const cardholderName = document.getElementById('cardholderName')?.value;
            
            if (!cardBrand || !cardNumber || !expiryDate || !cvv || !cardholderName) {
                alert('Por favor, preencha todos os campos obrigatórios!');
                return;
            }
            
            // Redirecionar para confirmação com dados fictícios
            window.location.href = 'confirmacao.html';
        });
    }
    
    // Gerar número do pedido na página de confirmação
    const orderNumberSpan = document.getElementById('orderNumber');
    if (orderNumberSpan) {
        const savedOrderNumber = localStorage.getItem('orderNumber');
        if (savedOrderNumber) {
            orderNumberSpan.textContent = savedOrderNumber;
        } else {
            const newOrderNumber = Math.floor(Math.random() * 9999) + 1;
            orderNumberSpan.textContent = newOrderNumber.toString().padStart(4, '0');
        }
    }
    
    // Inicializar display do carrinho
    updateCartDisplay();
});