const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function showNotification(message) {
    const old = document.querySelector('.notification');
    if (old) old.remove();
    
    const notif = document.createElement('div');
    notif.className = 'notification';
    notif.textContent = message;
    document.body.appendChild(notif);
    
    setTimeout(() => notif.classList.add('show'), 10);
    
    setTimeout(() => {
        notif.classList.remove('show');
        setTimeout(() => notif.remove(), 400);
    }, 2500);
}

if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            showNotification(`🔍 Searching for "${query}"...`);
            searchInput.value = '';
        } else {
            showNotification('💡 Please enter a medicine name');
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
}

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const name = this.closest('.card').querySelector('h3').textContent;
        
        if (this.textContent === '+ Add') {
            this.textContent = '✅ Added';
            this.style.background = '#10B981';
            showNotification(`✅ ${name} added!`);
        } else {
            this.textContent = '+ Add';
            this.style.background = '#2E8B57';
            showNotification(`➖ ${name} removed`);
        }
    });
});

document.querySelectorAll('.dir-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const name = this.closest('.pharmacy-item').querySelector('h3').textContent;
        showNotification(`📍 Getting directions to ${name}...`);
    });
});

const offerBtn = document.querySelector('.offer-btn');
if (offerBtn) {
    offerBtn.addEventListener('click', function() {
        showNotification('🎉 20% discount claimed!');
        this.textContent = '✅ Claimed!';
        this.style.background = '#10B981';
        this.style.color = 'white';
        setTimeout(() => {
            this.textContent = 'Claim Now';
            this.style.background = 'white';
            this.style.color = '#2E8B57';
        }, 2000);
    });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('✅ MediFinder loaded successfully!');