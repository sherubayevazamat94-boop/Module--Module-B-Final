const inputs = document.querySelectorAll('input');
const preview = document.getElementById('preview');
const codeDisplay = document.getElementById('code-display');
const copyBtn = document.getElementById('copy-btn');

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
}

function updateStyles() {
    const x = document.getElementById('x-offset').value;
    const y = document.getElementById('y-offset').value;
    const blur = document.getElementById('blur').value;
    const spread = document.getElementById('spread').value;
    const colorHex = document.getElementById('color').value;
    const opacity = document.getElementById('opacity').value;
    const isInset = document.getElementById('inset').checked;

    // Тексттік мәндерді жаңарту
    document.getElementById('x-val').innerText = `${x}px`;
    document.getElementById('y-val').innerText = `${y}px`;
    document.getElementById('blur-val').innerText = `${blur}px`;
    document.getElementById('spread-val').innerText = `${spread}px`;
    document.getElementById('opacity-val').innerText = opacity;

    // CSS айнымалысы
    document.documentElement.style.setProperty('--main-color', colorHex);

    // Нәтижені есептеу
    const rgbaColor = `rgba(${hexToRgb(colorHex)}, ${opacity})`;
    const insetStr = isInset ? 'inset ' : '';
    const shadowValue = `${insetStr}${x}px ${y}px ${blur}px ${spread}px ${rgbaColor}`;
    
    // Қолдану
    preview.style.boxShadow = shadowValue;
    codeDisplay.innerText = `box-shadow: ${shadowValue};`;
}

// Оқиғаларды бақылау
inputs.forEach(input => {
    input.addEventListener('input', updateStyles);
});

copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(codeDisplay.innerText);
    const originalText = copyBtn.innerText;
    copyBtn.innerText = "Copied!";
    setTimeout(() => copyBtn.innerText = originalText, 1500);
});

updateStyles();