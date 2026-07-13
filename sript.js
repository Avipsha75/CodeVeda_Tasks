const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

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

gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content", {
    duration: 1.2,
    opacity: 0,
    y: 60,
    ease: "power3.out"
});

gsap.from(".card", {
    scrollTrigger: {
        trigger: "#medicines",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    duration: 1,
    opacity: 0,
    x: -50,
    stagger: 0.2,
    ease: "back.out(1.7)"
});

document.querySelectorAll('.about-stats h3').forEach(counter => {
    const text = counter.textContent;
    const target = parseInt(text.replace(/[^0-9]/g, ''));
    if (isNaN(target)) return;

    gsap.from(counter, {
        scrollTrigger: {
            trigger: counter.closest('.about-stats'),
            start: "top 90%",
            toggleActions: "play none none none"
        },
        duration: 2,
        innerText: 0,
        snap: { innerText: 1 },
        ease: "power1.out",
        onUpdate: function() {
            counter.textContent = Math.floor(this.targets()[0].innerText) + '+';
        }
    });
});

gsap.from(".medicine-card", {
    scrollTrigger: {
        trigger: "#medicines",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    duration: 0.8,
    opacity: 0,
    y: 40,
    stagger: 0.15,
    ease: "power2.out"
});

gsap.from(".pharmacy-item", {
    scrollTrigger: {
        trigger: "#pharmacies",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    duration: 1,
    opacity: 0,
    x: -30,
    stagger: 0.2,
    ease: "power2.out"
});

gsap.to(".offer-banner", {
    duration: 2,
    y: -8,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

gsap.from("#about", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        toggleActions: "play none none none"
    },
    duration: 1,
    opacity: 0,
    scale: 0.9,
    ease: "power2.out"
});

gsap.to(".add-btn, .dir-btn, .offer-btn, .search-box button", {
    duration: 1.5,
    boxShadow: "0 0 30px rgba(46, 139, 87, 0.4)",
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

gsap.from("nav ul li a::after", {
    duration: 0.5,
    width: 0,
    ease: "power2.out",
    stagger: 0.1
});

console.log('✨ GSAP Animations loaded successfully!');