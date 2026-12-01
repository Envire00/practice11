const holderInput = document.querySelector('.holder-input');
const themeSelect = document.querySelector('.theme-select');
const bankCard = document.querySelector('.bank-card');
const cardHolder = document.querySelector('.bank-card__holder');

const DEFAULT_HOLDER = 'Имя держателя';

holderInput.addEventListener('input', () => {
    const cleanText = holderInput.value.trim();
    cardHolder.textContent = cleanText || DEFAULT_HOLDER;
});

holderInput.addEventListener('focus', () => {
    holderInput.classList.add('is-focused');
});

holderInput.addEventListener('blur', () => {
    holderInput.classList.remove('is-focused');
});

themeSelect.addEventListener('change', () => {
    bankCard.style.backgroundColor = themeSelect.value;
});
