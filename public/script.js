document.getElementById('analyze-btn').addEventListener('click', analyzePassword);
document.getElementById('random-btn').addEventListener('click', generateRandomSuggestions);
document.getElementById('reset-btn').addEventListener('click', reset);
document.addEventListener('click', e => {
    if (e.target.classList.contains('copy-btn')) {
        navigator.clipboard.writeText(e.target.getAttribute('data-password'));
        alert('Copied!');
    }
});

function reset() {
    document.getElementById('password').value = '';
    document.getElementById('results').style.display = 'none';
    document.getElementById('score-section').style.display = 'none';
}

function analyzePassword() {
    const pwd = document.getElementById('password').value;
    if (!pwd) return alert('Enter a password');
    
    const score = calcScore(pwd);
    document.getElementById('score-text').textContent = score + '/100';
    document.getElementById('score-fill').className = 'score-fill ' + (score < 40 ? 'weak' : score < 70 ? 'medium' : 'strong');
    document.getElementById('score-fill').style.width = score + '%';
    
    const hasU = /[A-Z]/.test(pwd);
    const hasL = /[a-z]/.test(pwd);
    const hasD = /\d/.test(pwd);
    const hasS = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd);
    
    let html = '<h3>Analysis:</h3><ul>';
    html += `<li>Length: ${pwd.length} chars ${pwd.length >= 8 ? '✓' : '✗'}</li>`;
    html += `<li>Uppercase: ${hasU ? '✓' : '✗'}</li>`;
    html += `<li>Lowercase: ${hasL ? '✓' : '✗'}</li>`;
    html += `<li>Numbers: ${hasD ? '✓' : '✗'}</li>`;
    html += `<li>Special: ${hasS ? '✓' : '✗'}</li>`;
    html += '</ul>';
    
    document.getElementById('analysis').innerHTML = html;
    showSuggestions(pwd.length >= 8 ? pwd.length : 10);
    document.getElementById('score-section').style.display = 'block';
    document.getElementById('results').style.display = 'block';
}

function generateRandomSuggestions() {
    document.getElementById('analysis').innerHTML = '<h3>Random Passwords:</h3>';
    document.getElementById('score-section').style.display = 'none';
    showSuggestions(12);
    document.getElementById('results').style.display = 'block';
}

function showSuggestions(len) {
    const cont = document.getElementById('suggestions');
    cont.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const pwd = genPassword(len);
        const card = document.createElement('div');
        card.className = 'suggestion-card';
        card.innerHTML = `<span class="pwd-text">${pwd}</span><button class="copy-btn" data-password="${pwd}">Copy</button>`;
        cont.appendChild(card);
    }
}

function genPassword(len) {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const digit = '0123456789';
    const special = '!@#$%^&*()_+-=';
    const all = upper + lower + digit + special;
    
    let pwd = upper[Math.floor(Math.random() * upper.length)];
    pwd += lower[Math.floor(Math.random() * lower.length)];
    pwd += digit[Math.floor(Math.random() * digit.length)];
    pwd += special[Math.floor(Math.random() * special.length)];
    
    for (let i = 4; i < len; i++) {
        pwd += all[Math.floor(Math.random() * all.length)];
    }
    return pwd.split('').sort(() => Math.random() - 0.5).join('');
}

function calcScore(pwd) {
    let score = Math.min(pwd.length * 2.5, 20);
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[a-z]/.test(pwd)) score += 20;
    if (/\d/.test(pwd)) score += 20;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) score += 20;
    return Math.min(Math.round(score), 100);
}