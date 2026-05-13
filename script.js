 // Loader
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loader');
            loader.style.opacity = '0';
            setTimeout(() => { loader.style.display = 'none'; }, 800);
        }, 1200);
        AOS.init({ duration: 1000, once: false, mirror: true });
        animateSkills();
    });

    // Particles Config - Fundo Galáxia Azul
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 100, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#00ccff" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#0cf", "opacity": 0.3, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out" }
        },
        "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": true, "mode": "push" } } },
        "retina_detect": true
    });

    // Cursor personalizado
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursorDot.style.transform = `translate(${e.clientX-2}px, ${e.clientY-2}px)`;
    });

    // Dark/Light mode
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // Scroll suave + ativação menu mobile
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if(targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            document.getElementById('navLinks').classList.remove('mobile-active');
        });
    });
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            document.getElementById('navLinks').classList.toggle('mobile-active');
        });
    }

    // BOTÕES FUNCIONAIS
    document.getElementById('contactBtn')?.addEventListener('click', ()=> document.getElementById('contatos').scrollIntoView({behavior:'smooth'}));
    document.getElementById('projectsBtn')?.addEventListener('click', ()=> document.getElementById('projetos').scrollIntoView({behavior:'smooth'}));
    document.getElementById('downloadCV')?.addEventListener('click', ()=>{
        alert("Currículo Julia Fernandes: versão digital disponível para download em breve. Enviaremos por e-mail!");
        window.open("#", "_blank");
    });
    // Contatos funcionais
    document.getElementById('emailBtn')?.addEventListener('click',()=> window.location.href = "mailto:juliafernandes@techstudent.com");
    document.getElementById('whatsBtn')?.addEventListener('click',()=> window.open("https://wa.me/5511912345678?text=Olá%20Julia%20Fernandes,%20vim%20do%20seu%20portfólio!","_blank"));
    document.getElementById('linkedinBtn')?.addEventListener('click',()=> window.open("https://linkedin.com/in/juliafernandes","_blank"));
    document.getElementById('githubBtn')?.addEventListener('click',()=> window.open("https://github.com/juliafernandes-dev","_blank"));

    // Animação de barras
    function animateSkills() {
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            let percent = bar.getAttribute('data-skill');
            setTimeout(() => { bar.style.width = percent + '%'; }, 300);
        });
    }

    // ScrollReveal com parallax adicional (já usando AOS, mas efeito parallax no fundo no movimento mouse)
    document.addEventListener('mousemove', (e) => {
        let moveX = (e.clientX - window.innerWidth/2) * 0.01;
        let moveY = (e.clientY - window.innerHeight/2) * 0.01;
        document.querySelector('.bg-overlay').style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
    // hover animações extras
    const allBtns = document.querySelectorAll('.btn-neon');
    allBtns.forEach(btn => btn.addEventListener('click', function(e) { this.style.transform = 'scale(0.98)'; setTimeout(()=>{this.style.transform='';},150); }));

    // Profile Image Interactions
    const profileImg = document.querySelector('.profile-img');
    const profileContainer = document.querySelector('.profile-img-container');
    const backgroundSquares = document.querySelectorAll('.background-square');

    // Mouse move for parallax
    profileContainer.addEventListener('mousemove', (e) => {
        const rect = profileContainer.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = y / 10;
        const rotateY = -x / 10;
        profileImg.style.transform = `scale(1.05) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;

        // Parallax for squares
        backgroundSquares.forEach((square, index) => {
            const depth = (index + 1) * 0.8;
            const moveX = x * depth * 0.05;
            const moveY = y * depth * 0.05;
            const rotate = rotateY * 0.2;
            square.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${rotate}deg)`;
        });
    });

    profileContainer.addEventListener('mouseleave', () => {
        profileImg.style.transform = '';
        backgroundSquares.forEach(square => {
            square.style.transform = '';
        });
    });

    // Click effect
    profileImg.addEventListener('click', () => {
        profileImg.style.transform = 'scale(1.1)';
        profileImg.style.boxShadow = '0 0 100px rgba(0, 207, 255, 1.5), 0 0 200px rgba(0, 207, 255, 0.8)';
        setTimeout(() => {
            profileImg.style.transform = '';
            profileImg.style.boxShadow = '';
        }, 300);
    });

    // Dynamic shadow based on mouse
    document.addEventListener('mousemove', (e) => {
        const shadowX = (e.clientX / window.innerWidth - 0.5) * 20;
        const shadowY = (e.clientY / window.innerHeight - 0.5) * 20;
        profileImg.style.filter = `drop-shadow(${shadowX}px ${shadowY}px 30px rgba(0, 207, 255, 0.6))`;
    });

    // Typing Effect
    const typedName = new Typed('#typed-name', {
        strings: ['Julia Fernandes'],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        startDelay: 500,
        loop: false,
        showCursor: true,
        cursorChar: '|',
        onComplete: () => {
            const typedSubtitle = new Typed('#typed-subtitle', {
                strings: ['Estudante de Desenvolvimento de Sistemas'],
                typeSpeed: 80,
                backSpeed: 30,
                backDelay: 1500,
                startDelay: 300,
                loop: false,
                showCursor: true,
                cursorChar: '|'
            });
        }
    });

    // Certificados Modal
    const certCards = document.querySelectorAll('.cert-card');
    const certModal = document.getElementById('certModal');
    const certImage = document.getElementById('certImage');
    const certPdf = document.getElementById('certPdf');
    const certTitle = document.getElementById('certTitle');
    const prevBtn = document.getElementById('prevCert');
    const nextBtn = document.getElementById('nextCert');
    const closeBtn = document.querySelector('.cert-modal-close');

    let currentCertIndex = 0;
    const certData = [
        { file: 'ct (3).pdf', title: 'Competência Transversal - Lógica de Programação' },
        { file: 'fundamentos ai.pdf', title: 'FluêncIA - Fundamentos da Inteligência Artificial' },
        { file: 'eticia(1).pdf', title: 'Ética na Inteligência Artificial' },
        { file: 'segurança cibernetica.pdf', title: 'Por dentro da Segurança Cibernética' },
        { file: 'projetossistemati.pdf', title: 'Projetos de Sistemas de TI' },
        { file: 'cert-powerbi.pdf', title: 'Introdução à Análise de Dados - Microsoft Power BI' },
        { file: 'introduçãoinformatica.pdf', title: 'Informática básica' },
        { file: 'cert-js.pdf', title: 'JavaScript Essentials 1' },
        { file: 'cert-linux.pdf', title: 'Operating Systems Basics' },
        { file: 'cert-lideranca.pdf', title: 'Liderança e Gestão de Equipes' },
        { file: 'cert-sustentabilidade.pdf', title: 'Sustentabilidade e Meio Ambiente' },
        { file: 'cert-marketing.pdf', title: 'Marketing Pessoal' },
        { file: 'cert-oratoria.pdf', title: 'Comunicação e Oratória' }
    ];

    certCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const certType = card.getAttribute('data-cert');
            if (certType === 'lideranca' || certType === 'sustentabilidade' || certType === 'marketing-digital' || certType === 'oratoria') {
                alert('Cursando');
            } else {
                currentCertIndex = index;
                openCertModal();
            }
        });
        // 3D parallax effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotateX = y / 20;
            const rotateY = -x / 20;
            card.style.transform = `translateY(-10px) scale(1.02) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    function openCertModal() {
        const cert = certData[currentCertIndex];
        const isPdf = cert.file.toLowerCase().endsWith('.pdf');
        if (isPdf) {
            certImage.style.display = 'none';
            certPdf.style.display = 'block';
            certPdf.src = cert.file;
        } else {
            certPdf.style.display = 'none';
            certImage.style.display = 'block';
            certImage.src = cert.file;
        }
        certTitle.textContent = cert.title;
        certModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeCertModal() {
        certModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    prevBtn.addEventListener('click', () => {
        currentCertIndex = (currentCertIndex - 1 + certData.length) % certData.length;
        openCertModal();
    });

    nextBtn.addEventListener('click', () => {
        currentCertIndex = (currentCertIndex + 1) % certData.length;
        openCertModal();
    });

    closeBtn.addEventListener('click', closeCertModal);

    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            closeCertModal();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (certModal.style.display === 'block') {
            if (e.key === 'ArrowLeft') prevBtn.click();
            if (e.key === 'ArrowRight') nextBtn.click();
            if (e.key === 'Escape') closeCertModal();
        }
    });