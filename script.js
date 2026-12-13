document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. МУЗЫКА + ОВЕРЛЕЙ ДЛЯ ВКЛЮЧЕНИЯ
       ========================================= */
    const audio = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const overlay = document.getElementById('musicOverlay');
    
    let isPlaying = false;
    audio.volume = 0.4;

    // Клик по оверлею — включаем музыку и скрываем его
    overlay.addEventListener('click', () => {
        audio.play().then(() => {
            isPlaying = true;
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            musicBtn.classList.add('playing');
            overlay.classList.add('hidden');
        }).catch(e => {
            console.log("Ошибка воспроизведения:", e);
            overlay.classList.add('hidden');
        });
    });

    // Кнопка Play/Pause в углу
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPlaying) {
            audio.pause();
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
            musicBtn.classList.remove('playing');
        } else {
            audio.play().catch(e => console.log("Ошибка:", e));
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'block';
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    /* =========================================
       2. ПАРАЛЛАКС
       ========================================= */
    const parallaxBg = document.getElementById('parallaxBg');
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = (window.innerWidth / 2 - e.clientX) / 50;
        targetY = (window.innerHeight / 2 - e.clientY) / 50;
    });

    function animateParallax() {
        currentX += (targetX - currentX) * 0.1;
        currentY += (targetY - currentY) * 0.1;
        parallaxBg.style.transform = `translate(${currentX}px, ${currentY}px)`;
        requestAnimationFrame(animateParallax);
    }
    animateParallax();

    /* =========================================
       3. СНЕЖИНКИ + ВЗРЫВ ПРИ КЛИКЕ
       ========================================= */
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 60;
    const snowflakes = [];

    for (let i = 0; i < snowflakeCount; i++) {
        createSnowflake();
    }

    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        
        const size = Math.random() * 4 + 2 + 'px';
        snowflake.style.width = size;
        snowflake.style.height = size;
        snowflake.style.left = Math.random() * 100 + 'vw';
        
        const duration = Math.random() * 10 + 5 + 's';
        snowflake.style.animationDuration = duration;
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.opacity = Math.random() * 0.6 + 0.3;

        snowContainer.appendChild(snowflake);
        snowflakes.push(snowflake);
    }

    document.addEventListener('click', (e) => {
        const clickX = e.clientX;
        const clickY = e.clientY;
        
        snowflakes.forEach(flake => {
            const rect = flake.getBoundingClientRect();
            const dx = rect.left - clickX;
            const dy = rect.top - clickY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 200) {
                const angle = Math.atan2(dy, dx);
                const force = (200 - distance) / 50;
                const moveX = Math.cos(angle) * force * 50;
                const moveY = Math.sin(angle) * force * 50;
                
                flake.style.transition = 'transform 0.5s ease-out';
                flake.style.transform = `translate(${moveX}px, ${moveY}px)`;
                
                setTimeout(() => {
                    flake.style.transition = 'transform 1s ease-in';
                    flake.style.transform = 'translate(0, 0)';
                }, 1000);
            }
        });
    });

});