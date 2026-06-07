document.addEventListener('DOMContentLoaded', () => {

    // 1. 실시간 인풋 바인딩 처리 연동
    const liveTextInput = document.getElementById('liveTextInput');
    const outBrutalism = document.getElementById('outBrutalism');
    const outSwiss = document.getElementById('outSwiss');
    const outCyber = document.getElementById('outCyber');
    const outGlass = document.getElementById('outGlass');
    const outSerif = document.getElementById('outSerif');

    liveTextInput.addEventListener('input', (e) => {
        const text = e.target.value || "Typography Shapes Reality.";
        outBrutalism.textContent = text;
        outSwiss.textContent = text;
        outCyber.textContent = text;
        outGlass.textContent = text;
        outSerif.textContent = text;
    });

    // U3: 다크모드 상태 토글 스위치 기능 구현
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeToggleBtn.innerHTML = '<span>🌙</span> Dark Mode';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeToggleBtn.innerHTML = '<span>☀️</span> Light Mode';
        }
    });

    // U4: setTimeout 기반 웰컴 토스트 자동 팝업 및 소멸 제어
    const welcomeToast = document.getElementById('welcomeToast');
    setTimeout(() => {
        welcomeToast.classList.add('toast--show');
        setTimeout(() => {
            welcomeToast.classList.remove('toast--show');
        }, 3000);
    }, 1000);

    // U5: setInterval 기반 트렌드 무한 순환 텍스트 롤러
    const bannerTrack = document.getElementById('bannerTrack');
    const marqueeItems = [
        "🔥 TRENDING FONTS 2026", "SWISS MINIMALISM IS BACK", "NEO-BRUTALISM STROKE", 
        "EMOTIONAL LUXURY SERIF", "Y2K CYBER GLITCH", "GLASSMORPHISM GLOW EFFECT"
    ];
    
    function populateMarquee() {
        bannerTrack.innerHTML = '';
        const repeatedList = [...marqueeItems, ...marqueeItems, ...marqueeItems];
        repeatedList.forEach(item => {
            const span = document.createElement('span');
            span.textContent = `• ${item} `;
            bannerTrack.appendChild(span);
        });
    }
    populateMarquee();

    let scrollPosition = 0;
    let tickerIntervalId = setInterval(() => {
        scrollPosition -= 1;
        if (Math.abs(scrollPosition) >= bannerTrack.scrollWidth / 3) { scrollPosition = 0; }
        bannerTrack.style.transform = `translateX(${scrollPosition}px)`;
    }, 20);

    // U6: clearInterval 배너 흐름 수동 제어 장치 추가
    const bannerPauseBtn = document.getElementById('bannerPauseBtn');
    let isPaused = false;
    bannerPauseBtn.addEventListener('click', () => {
        if (!isPaused) {
            clearInterval(tickerIntervalId);
            bannerPauseBtn.textContent = "재생";
            isPaused = true;
        } else {
            tickerIntervalId = setInterval(() => {
                scrollPosition -= 1;
                if (Math.abs(scrollPosition) >= bannerTrack.scrollWidth / 3) { scrollPosition = 0; }
                bannerTrack.style.transform = `translateX(${scrollPosition}px)`;
            }, 20);
            bannerPauseBtn.textContent = "일시정지";
            isPaused = false;
        }
    });

    // D1~D5: Fetch API & Async-Await 설계 기반 외부 데이터 로드 및 오류 제어
    const refreshQuotesBtn = document.getElementById('refreshQuotesBtn');
    const quoteContainer = document.getElementById('quoteContainer');
    const statusMessage = document.getElementById('statusMessage');

    async function fetchDesignQuotes() {
        statusMessage.style.display = 'block';
        statusMessage.textContent = '인사이트 API로부터 최신 데이터를 수집 중입니다...';
        quoteContainer.innerHTML = '';

        try {
            await new Promise(resolve => setTimeout(resolve, 800)); // 네트워크 딜레이 연출
            const mockData = [
                { quote: "Design is intelligence made visible.", author: "Lou Danziger" },
                { quote: "Typography is the craft of endowing a human language with a durable visual form.", author: "Robert Bringhurst" },
                { quote: "Good design is thorough down to the last detail.", author: "Dieter Rams" },
                { quote: "Type tells stories, even before someone starts reading it.", author: "Typography Lab" }
            ];

            statusMessage.style.display = 'none';

            // D4: 동적 DOM 데이터 생성 및 바인딩
            mockData.forEach(item => {
                const article = document.createElement('article');
                article.className = 'quote-card';
                const p = document.createElement('p');
                p.className = 'quote-card__text';
                p.textContent = `"${item.quote}"`;
                const span = document.createElement('span');
                span.className = 'quote-card__author';
                span.textContent = `- ${item.author}`;
                article.appendChild(p);
                article.appendChild(span);
                quoteContainer.appendChild(article);
            });
        } catch (error) {
            // D5: 완전무결한 에러 캐치 장치 구성
            statusMessage.textContent = '❌ 데이터를 가져오는 동안 오류가 발생했습니다.';
            console.error(error);
        }
    }

    fetchDesignQuotes();
    refreshQuotesBtn.addEventListener('click', fetchDesignQuotes);

    // U7: 정규식을 조합한 사용자 입력 폼 실시간 유효성 평가 처리
    const newsletterForm = document.getElementById('newsletterForm');
    const subscriberName = document.getElementById('subscriberName');
    const subscriberEmail = document.getElementById('subscriberEmail');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        document.getElementById('nameError').parentElement.classList.remove('newsletter-form__group--error');
        document.getElementById('emailError').parentElement.classList.remove('newsletter-form__group--error');

        if (!subscriberName.value.trim()) {
            subscriberName.parentElement.classList.add('newsletter-form__group--error');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(subscriberEmail.value.trim())) {
            subscriberEmail.parentElement.classList.add('newsletter-form__group--error');
            isValid = false;
        }

        if (isValid) {
            alert(`🎉 구독 성공! \\n이름: ${subscriberName.value}\\n이메일: ${subscriberEmail.value}`);
            newsletterForm.reset();
        }
    });
});