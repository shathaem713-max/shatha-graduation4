document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // 1. تشغيل الموسيقى والزر العائم
    // ==========================================
    const bgMusic = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');

    function updateMusicUI(isPlaying) {
        if (musicToggle) {
            if (isPlaying) {
                musicToggle.classList.add('playing');
            } else {
                musicToggle.classList.remove('playing');
            }
        }
    }

    function playAudio() {
        if (bgMusic && bgMusic.paused) {
            bgMusic.play().then(() => {
                updateMusicUI(true);
                removeAllAudioListeners();
            }).catch(err => {
                console.log("بانتظار تفاعل المستخدم لتشغيل الصوت:", err);
            });
        }
    }

    function removeAllAudioListeners() {
        window.removeEventListener('scroll', playAudio);
        document.removeEventListener('click', playAudio);
        document.removeEventListener('touchstart', playAudio);
        document.removeEventListener('pointerdown', playAudio);
    }

    playAudio();
    window.addEventListener('scroll', playAudio, { passive: true });
    document.addEventListener('click', playAudio);
    document.addEventListener('touchstart', playAudio);
    document.addEventListener('pointerdown', playAudio);

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (bgMusic.paused) {
                bgMusic.play().then(() => {
                    updateMusicUI(true);
                });
            } else {
                bgMusic.pause();
                updateMusicUI(false);
            }
        });
    }

    // ==========================================
    // 2. العداد التنازلي (محدّث: الجمعة 14 أغسطس 2026 - الساعة 3:00 عصراً)
    // ==========================================
    const eventDate = new Date('August 14, 2026 15:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = eventDate - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            const daysElem = document.getElementById('days');
            const hoursElem = document.getElementById('hours');
            const minutesElem = document.getElementById('minutes');
            const secondsElem = document.getElementById('seconds');

            if (daysElem) daysElem.textContent = String(days).padStart(2, '0');
            if (hoursElem) hoursElem.textContent = String(hours).padStart(2, '0');
            if (minutesElem) minutesElem.textContent = String(minutes).padStart(2, '0');
            if (secondsElem) secondsElem.textContent = String(seconds).padStart(2, '0');
        } else {
            const countdownElement = document.getElementById('countdown');
            if (countdownElement) {
                countdownElement.innerHTML = "<p style='color:#c5a059; font-weight:bold; font-size:1.1rem; width:100%; text-align:center;'>أهلاً بكم! الحفل قائم الآن 🎓✨</p>";
            }
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ==========================================
    // 3. تأثير ظهور الأقسام عند التمرير (Scroll Reveal)
    // ==========================================
    const sections = document.querySelectorAll('.section');

    sections.forEach(section => {
        section.classList.add('reveal');
    });

    const observerOptions = {
        root: null,
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observerInstance.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // ==========================================
    // 4. التحكم في شاشة الغلاف عند النقر
    // ==========================================
    const welcomeCover = document.getElementById('welcomeCover');

    if (welcomeCover) {
        welcomeCover.addEventListener('click', function() {
            welcomeCover.classList.add('hidden');
            
            if (bgMusic && bgMusic.paused) {
                bgMusic.play().then(() => {
                    updateMusicUI(true);
                }).catch(err => console.log(err));
            }
        });
    }

});