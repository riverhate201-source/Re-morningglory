/* =========================================================
   custom.js
   메인과 서브 페이지가 같이 쓰는 파일이에요.
   페이지마다 없는 요소가 있으니, 기능마다 .length로
   요소가 있는지 먼저 확인하고 실행해요.

      0. Lucide 아이콘
      0-1. 상품 데이터
      0-2. 부드러운 스크롤 (Lenis)
      
   1. 헤더: 스크롤하면 흰 배경
   2. 햄버거 메뉴 (드로어)
   3. 아코디언 (드로어 안 하위 메뉴)
   4. 메인 비주얼 슬라이드        ← 메인 전용
   5. 제품 카테고리 슬라이드      ← 메인 전용 (860px 이하)
   6. 스르륵 올라오는 효과
   7. 스크롤 패럴랙스 (data-speed)
   8. 맨 위로 버튼
   9. 쇼핑몰: 카테고리 / 정렬 / 검색 / 더 보기   ← shop 전용
      9-1. 쇼핑몰: 검색 미리보기                    ← shop 전용
   10. 쇼핑몰: 장바구니                          ← shop 전용
      11. 쇼핑몰: 홍보 슬라이드                     ← shop 전용

      12. 결제 페이지                               ← order 전용   

       13. 상세 페이지                               ← detail 전용
   ========================================================= */

// 동작 줄이기를 설정한 기기인지
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;



/* ---------------------------------------------------------
   0. Lucide 아이콘
   <i data-lucide="아이콘이름"></i> 을 SVG로 바꿔줌
   JS로 HTML을 새로 그린 뒤에도 다시 불러야 함 (장바구니)
   --------------------------------------------------------- */
function drawIcons() {
    if (window.lucide) lucide.createIcons();
}

drawIcons();



/* ---------------------------------------------------------
   0-1. 상품 데이터 (실제 쇼핑몰의 DB 역할)
   상세 페이지가 주소의 ?id= 로 여기서 상품을 찾아요
   상품을 추가하면 shop.html 카드와 여기를 같이 추가하세요
   --------------------------------------------------------- */
const CATS = { note: '노트·지류', pen: '마하펜·필기구', living: '캐릭터·리빙' };

const PRODUCTS = {
    p01: { name: '2027 위클리 플래너 A5 네이비', cat: 'note', price: 14400, orig: 16000, badge: 'best', desc: '한 주를 한눈에 계획하는 위클리 플래너. 하드커버와 밴드로 가방 속에서도 깔끔해요.' },
    p02: { name: '2027 데일리 플래너 B6 아이보리', cat: 'note', price: 13600, orig: 0, badge: 'new', desc: '하루 한 페이지 데일리 플래너. 눈이 편한 아이보리 내지를 썼어요.' },
    p03: { name: '하드커버 무지노트 A5', cat: 'note', price: 6800, orig: 0, badge: '', desc: '어디에나 어울리는 무지 하드커버 노트. 펜이 잘 번지지 않는 두꺼운 내지예요.' },
    p04: { name: '스프링 노트 B5 스카이', cat: 'note', price: 3500, orig: 0, badge: '', desc: '가볍게 넘기는 스프링 노트. 끝까지 펼쳐져서 좁은 책상에서도 편해요.' },
    p05: { name: '무지 노트 3권 세트', cat: 'note', price: 8900, orig: 9900, badge: '', desc: '색이 다른 무지 노트 3권 세트. 과목이나 용도별로 나눠 쓰기 좋아요.' },
    p06: { name: '컬러 메모패드 3종', cat: 'note', price: 4500, orig: 0, badge: 'best', desc: '세 가지 색 메모패드. 책상 위 할 일을 가볍게 정리해요.' },
    p07: { name: '마하펜 0.5 3색 세트', cat: 'pen', price: 4800, orig: 0, badge: 'best', desc: '부드럽게 써지는 0.5mm 마하펜 3색 세트예요.' },
    p08: { name: '파스텔 젤펜 6색', cat: 'pen', price: 7200, orig: 0, badge: 'new', desc: '파스텔 톤 젤펜 6색. 다이어리 꾸미기와 필기에 모두 좋아요.' },
    p09: { name: '형광펜 5색 세트', cat: 'pen', price: 4950, orig: 5500, badge: '', desc: '비침이 적은 형광펜 5색 세트. 교과서와 노트 어디에나 써요.' },
    p10: { name: '소프트 지우개 2개입', cat: 'pen', price: 1600, orig: 0, badge: '', desc: '가루가 적게 나는 소프트 지우개 2개입이에요.' },
    p11: { name: '데일리 펜 파우치', cat: 'living', price: 12000, orig: 0, badge: 'new', desc: '펜과 작은 소품을 넉넉히 담는 데일리 파우치예요.' },
    p12: { name: '스마일 데코 스티커', cat: 'living', price: 2500, orig: 0, badge: '', desc: '다이어리를 꾸미는 스마일 데코 스티커예요.' },
    p13: { name: '데스크 정리함', cat: 'living', price: 15800, orig: 0, badge: 'best', desc: '펜, 자, 메모지를 한곳에 모으는 데스크 정리함이에요.' },
    p14: { name: '2027 탁상 캘린더', cat: 'note', price: 6500, orig: 0, badge: '', desc: '책상 위에 세워 두는 2027 탁상 캘린더예요.' },
    p15: { name: '마스킹테이프 4종', cat: 'living', price: 6000, orig: 0, badge: '', desc: '포장과 꾸미기에 쓰는 마스킹테이프 4종 세트예요.' },
    p16: { name: '독도 에디션 지우개', cat: 'pen', price: 1500, orig: 0, badge: '', desc: '판매 수익금의 일부를 독도사랑운동본부에 기부하는 독도 에디션 지우개예요.' }
};

/* ---------------------------------------------------------
   0-2. 부드러운 스크롤 (Lenis)
   마우스 휠을 굴리면 관성처럼 천천히 미끄러지게
   (휴대폰 터치 스크롤은 원래 부드러워서 그대로 둠)
   --------------------------------------------------------- */
let lenis = null;

if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({
        duration: 1.2,                     // 휠 한 번에 미끄러지는 시간 (초)
        easing: function (t) {             // 빠르게 출발해서 천천히 멈춤
            return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        anchors: true,                     // #brand 같은 링크도 부드럽게 (헤더 높이는 CSS scroll-padding-top이 처리)
        autoRaf: true,                     // 매 프레임 계산을 Lenis가 알아서
        prevent: function (node) {         // 메뉴·장바구니 패널 안에서는 그 안만 스크롤
            return node.classList.contains('drawer') || node.classList.contains('cart-list');
        }
    });

    // 메뉴나 장바구니 패널이 열리면 페이지 스크롤 멈춤, 닫히면 다시
    new MutationObserver(function () {
        const locked = document.body.classList.contains('menu-on')
            || document.body.classList.contains('cart-on');
        if (locked) lenis.stop();
        else lenis.start();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}

/* ---------------------------------------------------------
   1. 헤더
   - 10px 이상 스크롤하거나 메뉴가 열리면 흰 헤더(.solid)
   - 서브 페이지(.sub-page)는 처음부터 흰 헤더
   - 단, 상단이 어두운 페이지(.dark-top: 쇼핑몰)는 스크롤 전엔 투명하고,
     GNB에 마우스를 올리면 흰 헤더 + 흰 하위 메뉴로 바뀜
   --------------------------------------------------------- */
const header = document.querySelectorAll('.header');
const gnb = document.querySelectorAll('.gnb');
let gnbOpen = false;   // GNB 위에 마우스(또는 키보드 포커스)가 있는지

function updateHeader() {
    if (!header.length) return;
    const b = document.body.classList;
    const closing = gnb.length && gnb[0].classList.contains('closing');
    const solid = window.scrollY > 10
        || b.contains('menu-on')
        || (b.contains('sub-page') && !b.contains('dark-top'))
        || (b.contains('dark-top') && gnbOpen && !closing);
    header[0].classList.toggle('solid', solid);
}

if (header.length) {
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();   // 새로고침했을 때 현재 위치 기준으로 맞춤
}

if (gnb.length) {
    const nav = gnb[0];

    function setGnb(open) {
        gnbOpen = open;
        updateHeader();
    }

    // 마우스를 올리거나 키보드로 들어오면 열림, 나가면 닫힘
    nav.addEventListener('mouseenter', function () { setGnb(true); });
    nav.addEventListener('mouseleave', function () {
        nav.classList.remove('closing');
        setGnb(false);
    });
    nav.addEventListener('focusin', function () { setGnb(true); });
    nav.addEventListener('focusout', function (e) {
        if (!nav.contains(e.relatedTarget)) setGnb(false);   // 메뉴 밖으로 포커스가 나갔을 때만
    });

    // 하위 메뉴를 클릭하면 메뉴 닫기
    // (클릭한 링크에 포커스가 남으면 :focus-within 때문에 메뉴가 계속 열려 있음)
    nav.addEventListener('click', function (e) {
        const link = e.target.closest('a');
        if (!link) return;
        link.blur();                     // 포커스 빼기
        nav.classList.add('closing');    // 마우스가 아직 위에 있어도 닫기
        setGnb(false);
    });

    // 키보드로 다시 움직이면 원래대로
    nav.addEventListener('keydown', function () {
        nav.classList.remove('closing');
        updateHeader();
    });
}

/* ---------------------------------------------------------
   2. 햄버거 메뉴
   --------------------------------------------------------- */
const burger = document.querySelectorAll('.burger');
const drawer = document.querySelectorAll('.drawer');

if (burger.length && drawer.length) {
    const btn = burger[0];
    const menu = drawer[0];

    function toggleMenu(open) {
        document.body.classList.toggle('menu-on', open);
        btn.setAttribute('aria-expanded', open);
        btn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
        menu.setAttribute('aria-hidden', !open);
        updateHeader();
    }

    btn.addEventListener('click', function () {
        toggleMenu(!document.body.classList.contains('menu-on'));
    });

    // 메뉴 안 링크를 누르면 닫기
    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) toggleMenu(false);
    });

    // Esc로 닫기
    window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') toggleMenu(false);
    });
}


/* ---------------------------------------------------------
   3. 아코디언: 누르면 하위 메뉴가 스르륵 내려옴
   --------------------------------------------------------- */
const accItems = document.querySelectorAll('.acc details');

if (accItems.length) {

    // item을 열거나(open = true) 닫음(open = false)
    function setAcc(item, open) {
        const list = item.querySelector('ul');
        if (!list || item.open === open || item.dataset.anim) return;   // 이미 그 상태거나 움직이는 중이면 무시

        item.classList.toggle('is-open', open);   // 아이콘은 바로 뒤집기

        if (reduceMotion) {
            item.open = open;
            return;
        }

        item.dataset.anim = 'on';
        list.style.overflow = 'hidden';
        if (open) item.open = true;
        const h = list.scrollHeight;

        const anim = list.animate(
            open
                ? [{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }]
                : [{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
            { duration: open ? 340 : 280, easing: 'ease' }
        );

        anim.onfinish = function () {
            if (!open) item.open = false;
            list.style.overflow = '';
            delete item.dataset.anim;
        };
    }

    accItems.forEach(function (item) {
        const summary = item.querySelector('summary');
        if (!summary) return;

        summary.addEventListener('click', function (e) {
            e.preventDefault();   // 기본 열림/닫힘 대신 애니메이션으로 처리
            const willOpen = !item.open;

            // 하나를 열 때 나머지는 닫기
            if (willOpen) {
                accItems.forEach(function (other) {
                    if (other !== item) setAcc(other, false);
                });
            }

            setAcc(item, willOpen);
        });
    });
}


/* ---------------------------------------------------------
   4. 메인 비주얼 슬라이드 (Swiper parallax)
   --------------------------------------------------------- */
const heroSwiperEl = document.querySelectorAll('.hero .swiper');

if (heroSwiperEl.length && window.Swiper) {
    const total = heroSwiperEl[0].querySelectorAll('.swiper-slide').length;

    const heroSwiper = new Swiper('.hero .swiper', {
        loop: true,
        speed: 1000,              // 넘어가는 시간        // data-swiper-parallax 사용
        autoplay: {
            delay: 6000,          // 자동 재생 간격
            disableOnInteraction: false
        }
    });

    // 진행 표시 (01 ─── 03)
    const cur = document.querySelectorAll('.hero .cur');
    const bar = document.querySelectorAll('.hero .bar');
    const totalEl = document.querySelectorAll('.hero .total');

    if (totalEl.length) totalEl[0].textContent = String(total).padStart(2, '0');

    heroSwiper.on('slideChange', function () {
        const n = heroSwiper.realIndex + 1;
        if (cur.length) cur[0].textContent = String(n).padStart(2, '0');
        if (bar.length) bar[0].style.setProperty('--p', (n / total * 100) + '%');
    });

    // 넘어갈 때 빛줄기가 쓸고 지나가게: 방향에 맞는 클래스를 다시 붙여 애니메이션 재시작
    const hero = heroSwiperEl[0].closest('.hero');

    function wipe(dir) {
        hero.classList.remove('wipe-next', 'wipe-prev');
        void hero.offsetWidth;   // 애니메이션 다시 시작
        hero.classList.add('wipe-' + dir);
    }

    heroSwiper.on('slideNextTransitionStart', function () { wipe('next'); });
    heroSwiper.on('slidePrevTransitionStart', function () { wipe('prev'); });

    // 이전 / 다음
    const prev = document.querySelectorAll('.hero .prev');
    const next = document.querySelectorAll('.hero .next');
    if (prev.length) prev[0].addEventListener('click', function () { heroSwiper.slidePrev(); });
    if (next.length) next[0].addEventListener('click', function () { heroSwiper.slideNext(); });

    // 일시정지 / 재생
    const play = document.querySelectorAll('.hero .play');
    if (play.length) {
        let playing = true;

        function setPlay(on) {
            playing = on;
            play[0].classList.toggle('paused', !on);   // CSS가 pause/play 아이콘 전환
            play[0].setAttribute('aria-label', on ? '일시정지' : '재생');
            on ? heroSwiper.autoplay.start() : heroSwiper.autoplay.stop();
        }

        play[0].addEventListener('click', function () { setPlay(!playing); });

        if (reduceMotion) setPlay(false);   // 동작 줄이기면 멈춘 채 시작
    }
}


/* ---------------------------------------------------------
   5. 제품 카테고리: 860px 이하에서만 Swiper로 바뀜
   --------------------------------------------------------- */
const catsWrap = document.querySelectorAll('.cats-w');

if (catsWrap.length && window.Swiper) {
    const mq = window.matchMedia('(max-width: 860px)');
    const wrap = catsWrap[0];
    const items = wrap.querySelectorAll('.cat');
    let catSwiper = null;

    function setCats() {
        if (mq.matches && !catSwiper) {
            // 모바일: Swiper 클래스를 붙이고 실행
            wrap.classList.add('swiper-wrapper');
            items.forEach(function (c) { c.classList.add('swiper-slide'); });

            catSwiper = new Swiper('.cats', {
                slidesPerView: 1.2,          // 다음 카드가 살짝 보이게
                spaceBetween: 12,
                grabCursor: true,
                breakpoints: {
                    561: { slidesPerView: 2.2 }
                },
                navigation: {
                    prevEl: '.cnav .carr.prev',
                    nextEl: '.cnav .carr.next'
                },
                scrollbar: {
                    el: '.cscroll',
                    draggable: true
                }
            });
        } else if (!mq.matches && catSwiper) {
            // 데스크톱: Swiper를 없애고 그리드로 되돌림
            catSwiper.destroy(true, true);
            catSwiper = null;
            wrap.classList.remove('swiper-wrapper');
            items.forEach(function (c) { c.classList.remove('swiper-slide'); });
        }
    }

    mq.addEventListener('change', setCats);
    setCats();
}


/* ---------------------------------------------------------
   6. 스르륵 올라오는 효과 (푸터 제외)
   .sec 바로 안의 .wrap이 화면에 들어오면 .in 추가
   --------------------------------------------------------- */
const reveals = document.querySelectorAll('.sec > .wrap');

if (reveals.length) {
    reveals.forEach(function (el) { el.classList.add('rv'); });

    if ('IntersectionObserver' in window && !reduceMotion) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);   // 한 번 나타나면 끝
                }
            });
        }, { threshold: 0 });   // 1px이라도 화면에 들어오면 바로 (키 큰 섹션도 빈칸으로 남지 않게)

        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('in'); });
    }
}


/* ---------------------------------------------------------
   7. 스크롤 패럴랙스
   data-speed 값만큼 스크롤 반대/같은 방향으로 움직임
   (+ 느리게 따라옴, - 반대로 빠르게)
   --------------------------------------------------------- */
const pxEls = document.querySelectorAll('[data-speed]');

if (pxEls.length && !reduceMotion) {
    let ticking = false;

    function movePx() {
        ticking = false;
        const vh = window.innerHeight;

        pxEls.forEach(function (el) {
            const host = el.closest('.sec') || el.parentElement;
            const r = host.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) return;   // 화면 밖이면 계산 안 함

            const d = (r.top + r.height / 2) - vh / 2;
            const y = (d * parseFloat(el.dataset.speed)).toFixed(1);
            el.style.transform = 'translate3d(0,' + y + 'px,0)';
        });
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(movePx);
        }
    }, { passive: true });

    window.addEventListener('resize', movePx);
    movePx();
}


/* ---------------------------------------------------------
   8. 맨 위로 버튼
   400px 넘게 내리면 나타나고, 누르면 맨 위로 부드럽게
   --------------------------------------------------------- */
const topBtn = document.querySelectorAll('.top-btn');

if (topBtn.length) {
    const btn = topBtn[0];

    function toggleTop() {
        btn.classList.toggle('on', window.scrollY > 400);
    }

    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();   // 새로고침했을 때 이미 내려와 있으면 바로 보이게

    btn.addEventListener('click', function () {
        if (lenis) lenis.scrollTo(0);   // Lenis가 켜져 있으면 같은 느낌으로
        else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
}

/* ---------------------------------------------------------
   8-1. 메인: 고객 제안 폼 (포트폴리오용, 실제 전송은 안 함)
   --------------------------------------------------------- */
const ideaForm = document.querySelectorAll('.idea');

if (ideaForm.length) {
    const form = ideaForm[0];
    const msg = form.querySelector('.idea-msg');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = form.elements.email;
        const idea = form.elements.idea;
        const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());   // ○○@○○.○○ 형식
        const okIdea = idea.value.trim().length > 0;

        email.classList.toggle('invalid', !okEmail);
        idea.classList.toggle('invalid', !okIdea);
        msg.hidden = false;

        if (!okEmail || !okIdea) {
            // 위에 있는 칸(아이디어)부터 알려주고 그 칸으로 이동
            msg.textContent = !okIdea ? '아이디어를 입력해 주세요.' : '이메일을 정확히 입력해 주세요.';
            msg.classList.add('err');
            (!okIdea ? idea : email).focus();
            return;
        }

        msg.textContent = '소중한 제안 고마워요! 검토 후 메일로 알려드릴게요. (포트폴리오용 화면이라 실제로 전송되지는 않아요)';
        msg.classList.remove('err');
        form.reset();
    });

    // 다시 입력하면 빨간 테두리 지우기
    form.addEventListener('input', function (e) {
        e.target.classList.remove('invalid');
    });
}

/* ---------------------------------------------------------
   9. 쇼핑몰: 카테고리 / 정렬 / 검색 / 더 보기
   --------------------------------------------------------- */
const allList = document.querySelectorAll('.prd-list.all');

if (allList.length) {
    const list = allList[0];
    const items = Array.from(list.querySelectorAll('.prd'));
    const tabs = document.querySelectorAll('.tabs button');
    const sortSel = document.querySelectorAll('.sort');
    const countEl = document.querySelectorAll('.count b');
    const moreBox = document.querySelectorAll('.more');
    const noResult = document.querySelectorAll('.no-result');
    const searchForm = document.querySelectorAll('.search');

    const PAGE = 8;   // 한 번에 보여줄 개수
    const state = { cat: 'all', sort: 'date', q: '', limit: PAGE };   // 기본은 신상품순 (위 BEST와 겹치지 않게)

    // 주소에 ?cat=note 가 있으면 그 카테고리로 시작 (메인 타일, GNB에서 들어올 때)
    const urlCat = new URLSearchParams(location.search).get('cat');
    if (urlCat) state.cat = urlCat;

    function render() {
        // 1) 거르기: 카테고리 + 검색어
        const shown = items.filter(function (li) {
            const okCat = state.cat === 'all' || li.dataset.cat === state.cat;
            const q = state.q.toLowerCase();
            const okQ = !q || li.dataset.name.toLowerCase().includes(q) || CATS[li.dataset.cat].includes(q);   // 상품명 또는 카테고리 이름 (검색 미리보기와 같은 기준)
            return okCat && okQ;
        });

        // 2) 정렬
        shown.sort(function (a, b) {
            if (state.sort === 'low') return a.dataset.price - b.dataset.price;
            if (state.sort === 'high') return b.dataset.price - a.dataset.price;
            if (state.sort === 'date') return b.dataset.date - a.dataset.date;
            return a.dataset.rank - b.dataset.rank;   // 인기순
        });

        // 3) 순서대로 다시 넣고, limit 개수까지만 보이기
        items.forEach(function (li) { li.hidden = true; });
        shown.forEach(function (li, i) {
            list.appendChild(li);
            li.hidden = i >= state.limit;
        });

        if (countEl.length) countEl[0].textContent = shown.length;
        if (moreBox.length) moreBox[0].hidden = shown.length <= state.limit;
        if (noResult.length) noResult[0].hidden = shown.length > 0;

        // 탭 상태 표시
        tabs.forEach(function (t) {
            const on = t.dataset.cat === state.cat;
            t.classList.toggle('on', on);
            t.setAttribute('aria-pressed', on);
        });
    }

    if (tabs.length) {
        tabs.forEach(function (t) {
            t.addEventListener('click', function () {
                state.cat = t.dataset.cat;
                state.limit = PAGE;
                render();
            });
        });
    }

    if (sortSel.length) {
        sortSel[0].addEventListener('change', function () {
            state.sort = sortSel[0].value;
            render();
        });
    }

    if (moreBox.length) {
        moreBox[0].querySelector('button').addEventListener('click', function () {
            state.limit += PAGE;
            render();
        });
    }

    if (searchForm.length) {
        const form = searchForm[0];
        const input = form.querySelector('input');

        // 입력하는 동안 바로 거르기
        input.addEventListener('input', function () {
            state.q = input.value.trim();
            state.limit = PAGE;
            render();
        });

        // 엔터 누르면 목록으로 이동
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const target = document.querySelectorAll('#list');
            if (!target.length) return;
            if (lenis) lenis.scrollTo(target[0]);   // Lenis가 켜져 있으면 부드럽게
            else target[0].scrollIntoView();
        });
    }

    // 쇼핑몰 안에서 카테고리 링크(GNB 하위 메뉴, 전체 메뉴)를 누르면
    // 새로고침 없이 '전체 상품'으로 내려가서 그 카테고리를 보여줌
    document.addEventListener('click', function (e) {
        const link = e.target.closest('a[href*="shop.html?cat="]');
        if (!link) return;
        const url = new URL(link.href);
        if (url.pathname !== location.pathname) return;   // 다른 페이지의 링크면 원래대로 이동
        e.preventDefault();

        state.cat = url.searchParams.get('cat');
        state.limit = PAGE;
        render();
        history.replaceState(null, '', url.search + url.hash);   // 주소도 바꿔서 새로고침해도 그 카테고리

        const target = document.querySelectorAll('#list');
        if (!target.length) return;
        // 전체 메뉴가 닫히면서 스크롤 잠금이 풀린 다음에 이동
        setTimeout(function () {
            if (lenis) lenis.scrollTo(target[0]);
            else target[0].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        }, 0);
    });

    render();
}

/* ---------------------------------------------------------
   9-1. 쇼핑몰: 검색 미리보기
   입력하는 즉시 검색창 바로 아래에 맞는 상품을 최대 5개 보여줌
   --------------------------------------------------------- */
const sres = document.querySelectorAll('.sres');

if (sres.length) {
    const box = sres[0];
    const form = box.closest('.search');
    const input = form.querySelector('input');
    const list = box.querySelector('.sres-list');
    const allBtn = box.querySelector('.sres-all');
    const won = function (n) { return n.toLocaleString('ko-KR'); };
    const MAX = 5;   // 미리보기 최대 개수

    function showResults() {
        const q = input.value.trim().toLowerCase();
        if (!q) {
            box.hidden = true;
            return;
        }

        // 상품명 또는 카테고리 이름에 검색어가 들어 있는 상품
        const ids = Object.keys(PRODUCTS).filter(function (id) {
            const p = PRODUCTS[id];
            return p.name.toLowerCase().includes(q) || CATS[p.cat].includes(q);
        });

        list.innerHTML = '';

        if (!ids.length) {
            const none = document.createElement('li');
            none.className = 'sres-none';
            none.textContent = '"' + input.value.trim() + '"에 맞는 상품이 없어요.';
            list.appendChild(none);
        }

        ids.slice(0, MAX).forEach(function (id) {
            const p = PRODUCTS[id];
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = './detail.html?id=' + id;

            const img = document.createElement('img');
            img.src = './images/products/' + id + '.jpg';
            img.alt = p.name;

            // 상품명에서 검색어와 같은 부분만 굵게
            const nm = document.createElement('span');
            nm.className = 'nm';
            const i = p.name.toLowerCase().indexOf(q);
            if (i >= 0) {
                const mark = document.createElement('b');
                mark.textContent = p.name.slice(i, i + q.length);
                nm.append(p.name.slice(0, i), mark, p.name.slice(i + q.length));
            } else {
                nm.textContent = p.name;
            }

            const pr = document.createElement('span');
            pr.className = 'pr';
            pr.textContent = won(p.price) + '원';

            a.append(img, nm, pr);
            li.appendChild(a);
            list.appendChild(li);
        });

        allBtn.hidden = ids.length === 0;
        allBtn.querySelector('b').textContent = ids.length;
        box.hidden = false;
    }

    input.addEventListener('input', showResults);
    input.addEventListener('focus', showResults);
    input.addEventListener('click', showResults);   // Esc로 닫은 뒤 다시 누를 때

    // 닫기: 바깥 클릭, Esc, 엔터(전체 보기로 이동할 때)
    document.addEventListener('click', function (e) {
        if (!form.contains(e.target)) box.hidden = true;
    });
    input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') box.hidden = true;
    });
    form.addEventListener('submit', function () {
        box.hidden = true;
    });
}

/* ---------------------------------------------------------
   10. 쇼핑몰: 장바구니
   담기 → 하단 바 표시 → 패널에서 수량 조절 → 주문하기
   --------------------------------------------------------- */
const cartPanel = document.querySelectorAll('.cart');

if (cartPanel.length) {
    const panel = cartPanel[0];
    const cartList = panel.querySelector('.cart-list');
    const bar = document.querySelectorAll('.cartbar');
    const headNum = document.querySelectorAll('.cart-btn .num');
    const cart = {};

    // 저장해 둔 장바구니 불러오기 (새로고침하거나 결제 페이지에 다녀와도 유지)
    try {
        Object.assign(cart, JSON.parse(localStorage.getItem('mg-cart')) || {});
    } catch (e) { }  // { p01: { name, price, img, qty } }

    const won = function (n) { return n.toLocaleString('ko-KR'); };

    function bump(el) {
        el.classList.remove('bump');
        void el.offsetWidth;   // 애니메이션 다시 시작
        el.classList.add('bump');
    }

    function renderCart() {
        const ids = Object.keys(cart);
        let count = 0, total = 0;

        cartList.innerHTML = '';
        ids.forEach(function (id) {
            const it = cart[id];
            count += it.qty;
            total += it.price * it.qty;

            const li = document.createElement('li');
            li.dataset.id = id;
            li.innerHTML =
                '<img src="' + it.img + '" alt="' + it.name + '">' +
                '<div><p class="nm">' + it.name + '</p><p class="pr">' + won(it.price * it.qty) + '원</p></div>' +
                '<div class="qty">' +
                '<button type="button" class="minus" aria-label="수량 빼기"><i data-lucide="minus"></i></button>' +
                '<span>' + it.qty + '</span>' +
                '<button type="button" class="plus" aria-label="수량 더하기"><i data-lucide="plus"></i></button>' +
                '</div>' +
                '<button type="button" class="del">삭제</button>';
            cartList.appendChild(li);
        });

        drawIcons();   // 새로 그린 수량 버튼의 아이콘을 SVG로

        panel.classList.toggle('is-empty', ids.length === 0);
        document.querySelectorAll('.cart .total, .cartbar .total').forEach(function (el) {
            el.textContent = won(total);
        });

        if (bar.length) {
            bar[0].classList.toggle('on', count > 0);
            const cnt = bar[0].querySelector('.cnt');
            if (cnt) cnt.textContent = count;
        }

        if (headNum.length) {
            headNum[0].textContent = count;
            if (count > 0) headNum[0].removeAttribute('data-zero');
            else headNum[0].setAttribute('data-zero', '');
        }


        // 장바구니 저장
        try {
            localStorage.setItem('mg-cart', JSON.stringify(cart));
        } catch (e) { }
    }

    function openCart(open) {
        document.body.classList.toggle('cart-on', open);
        panel.setAttribute('aria-hidden', !open);
    }

    // 담기 (베스트, 전체 목록 모두)
    const addBtns = document.querySelectorAll('.prd .add');
    if (addBtns.length) {
        addBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                const li = btn.closest('.prd');
                const id = li.dataset.id;
                if (cart[id]) {
                    cart[id].qty += 1;
                } else {
                    cart[id] = {
                        name: li.dataset.name,
                        price: Number(li.dataset.price),
                        img: li.querySelector('img').getAttribute('src'),
                        qty: 1
                    };
                }
                renderCart();

                // 버튼 피드백: 잠깐 '담았어요'
                const label = btn.querySelector('span');
                btn.classList.add('done');
                if (label) label.textContent = '담았어요';
                clearTimeout(btn.timer);
                btn.timer = setTimeout(function () {
                    btn.classList.remove('done');
                    if (label) label.textContent = '담기';
                }, 1200);

                if (headNum.length) bump(headNum[0]);
                if (bar.length) bump(bar[0].querySelector('.cnt'));
            });
        });
    }

    // 패널 안 수량 / 삭제 (목록이 다시 그려지므로 이벤트 위임)
    cartList.addEventListener('click', function (e) {
        const li = e.target.closest('li');
        if (!li) return;
        const id = li.dataset.id;

        // 삭제: 확인창에서 "취소"를 누르면 아무것도 하지 않고 끝
        if (e.target.closest('.del')) {
            if (!confirm('\'' + cart[id].name + '\' 상품을 장바구니에서 삭제할까요?')) return;
            delete cart[id];
        }

        if (e.target.closest('.plus')) cart[id].qty += 1;
        if (e.target.closest('.minus')) cart[id].qty = Math.max(1, cart[id].qty - 1);
        renderCart();
    });

    // 열기: 헤더 버튼, 하단 바 (주문하기 링크는 제외)
    const headBtn = document.querySelectorAll('.cart-btn');
    if (headBtn.length) headBtn[0].addEventListener('click', function () { openCart(true); });

    if (bar.length) {
        bar[0].addEventListener('click', function (e) {
            if (!e.target.closest('a')) openCart(true);
        });
    }

    // 닫기: X, 배경, 쇼핑 계속하기, Esc
    const closeEls = document.querySelectorAll('.cart .close, .cart .keep, .dim');
    if (closeEls.length) {
        closeEls.forEach(function (el) {
            el.addEventListener('click', function () { openCart(false); });
        });
    }

    window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') openCart(false);
    });


    // 결제 페이지로: 주문할 상품을 저장하고 이동
    function goOrder(items, from) {
        try {
            localStorage.setItem('mg-order', JSON.stringify({ from: from, items: items }));
        } catch (e) { }
        location.href = './order.html';
    }

    // 주문하기 (하단 바, 패널): 장바구니 전체를 결제
    const orderBtns = document.querySelectorAll('.cartbar .btn.wh, .cart .order');
    if (orderBtns.length) {
        orderBtns.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                if (!Object.keys(cart).length) return;
                goOrder(cart, 'cart');
            });
        });
    }

    // 상품 사진·이름 링크: 각 상품의 상세 페이지 주소로
    const prdLinks = document.querySelectorAll('.prd .thumb, .prd .name a');
    if (prdLinks.length) {
        prdLinks.forEach(function (link) {
            link.href = './detail.html?id=' + link.closest('.prd').dataset.id;
        });
    }

    // 상세 페이지에서 담기: 'cart:add' 신호를 받으면 장바구니에 넣고 패널 열기
    document.addEventListener('cart:add', function (e) {
        const d = e.detail;   // { id, item: { name, price, img }, qty }
        if (cart[d.id]) {
            cart[d.id].qty += d.qty;
        } else {
            cart[d.id] = { name: d.item.name, price: d.item.price, img: d.item.img, qty: d.qty };
        }
        renderCart();
        if (headNum.length) bump(headNum[0]);
        openCart(true);
    });
    renderCart();
}



/* ---------------------------------------------------------
   11. 쇼핑몰: 홍보 슬라이드 (상단 오른쪽)
   --------------------------------------------------------- */
const promoEl = document.querySelectorAll('.promo');

if (promoEl.length && window.Swiper) {
    new Swiper('.promo', {
        loop: true,
        speed: 800,
        effect: 'fade',
        fadeEffect: { crossFade: true },   // 사진끼리 겹치며 부드럽게 바뀜
        autoplay: reduceMotion ? false : {
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true    // 마우스 올리면 잠깐 멈춤
        },
        pagination: {
            el: '.promo .swiper-pagination',
            clickable: true            // 동그라미 눌러서 이동
        }
    });

}

/* ---------------------------------------------------------
   11-1. 쇼핑몰: 혜택 띠 '쿠폰 받기' (포트폴리오용, 실제 발급은 안 함)
   --------------------------------------------------------- */
const bnBtn = document.querySelectorAll('.bn-btn');

if (bnBtn.length) {
    bnBtn[0].addEventListener('click', function () {
        bnBtn[0].textContent = '쿠폰 받았어요';
        bnBtn[0].classList.add('done');
    });
}

/* ---------------------------------------------------------
   12. 결제 페이지 (order.html)
   쇼핑몰에서 저장한 'mg-order'를 읽어서 주문서를 채움
   --------------------------------------------------------- */
const orderFormEl = document.querySelectorAll('.order-form');

if (orderFormEl.length) {
    const form = orderFormEl[0];
    const list = form.querySelector('.o-list');
    const empty = form.querySelector('.o-empty');
    const payBtn = form.querySelector('.pay-btn');
    const agreeErr = form.querySelector('.agree-err');
    const done = document.querySelector('.order-done');
    const won = function (n) { return n.toLocaleString('ko-KR'); };

    const FREE = 30000;   // 무료배송 기준 ()
    const SHIP = 3000;    // 배송비 ()

    // 주문할 상품 불러오기
    let order = { from: 'direct', items: {} };
    try {
        order = JSON.parse(localStorage.getItem('mg-order')) || order;
    } catch (e) { }
    const items = order.items || {};

    // 금액 계산
    function calc() {
        let sum = 0, count = 0;
        Object.keys(items).forEach(function (id) {
            sum += items[id].price * items[id].qty;
            count += items[id].qty;
        });
        const ship = (sum === 0 || sum >= FREE) ? 0 : SHIP;
        return { sum: sum, count: count, ship: ship, total: sum + ship };
    }

    // 주문 상품 목록 + 금액 그리기
    function renderOrder() {
        const ids = Object.keys(items);
        list.innerHTML = '';

        ids.forEach(function (id) {
            const it = items[id];
            const li = document.createElement('li');
            li.dataset.id = id;
            li.innerHTML =
                '<img src="' + it.img + '" alt="' + it.name + '">' +
                '<div><p class="nm">' + it.name + '</p><p class="cap">' + won(it.price) + '원</p></div>' +
                '<div class="qty">' +
                '<button type="button" class="minus" aria-label="수량 빼기"><i data-lucide="minus"></i></button>' +
                '<span>' + it.qty + '</span>' +
                '<button type="button" class="plus" aria-label="수량 더하기"><i data-lucide="plus"></i></button>' +
                '</div>' +
                '<p class="pr">' + won(it.price * it.qty) + '원</p>';
            list.appendChild(li);
        });
        drawIcons();

        empty.hidden = ids.length > 0;
        payBtn.disabled = ids.length === 0;

        const c = calc();
        form.querySelector('.o-count').textContent = c.count;
        form.querySelector('.s-items').textContent = won(c.sum);
        form.querySelector('.s-ship').textContent = won(c.ship);
        form.querySelectorAll('.s-total').forEach(function (el) { el.textContent = won(c.total); });

        // 바꾼 수량 저장
        try {
            localStorage.setItem('mg-order', JSON.stringify(order));
        } catch (e) { }
    }

    // 수량 조절
    list.addEventListener('click', function (e) {
        const li = e.target.closest('li');
        if (!li) return;
        const it = items[li.dataset.id];
        if (e.target.closest('.plus')) it.qty += 1;
        if (e.target.closest('.minus')) it.qty = Math.max(1, it.qty - 1);
        renderOrder();
    });

    // 주소 찾기 (데모: 예시 주소 채우기)
    // 실제 사이트에서는 다음(카카오) 우편번호 서비스를 연결해요
    const zipBtn = form.querySelectorAll('.zip-btn');
    if (zipBtn.length) {
        zipBtn[0].addEventListener('click', function () {
            form.elements.zip.value = '00000';
            form.elements.addr1.value = '서울특별시 예시구 예시로 00 (예시 주소)';
            form.elements.addr1.closest('.field').classList.remove('invalid');
            form.elements.addr2.focus();
        });
    }

    // 다시 입력하면 에러 표시 지우기
    form.addEventListener('input', function (e) {
        const field = e.target.closest('.field');
        if (field) field.classList.remove('invalid');
    });
    form.elements.agree.addEventListener('change', function () {
        agreeErr.classList.remove('show');
    });

    // 결제하기
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!Object.keys(items).length) return;

        let firstBad = null;

        // 필수 입력 확인
        ['name', 'phone', 'addr1'].forEach(function (key) {
            const input = form.elements[key];
            let bad = !input.value.trim();
            if (key === 'phone') bad = input.value.replace(/\D/g, '').length < 9;   // 숫자 9자리 이상
            input.closest('.field').classList.toggle('invalid', bad);
            if (bad && !firstBad) firstBad = input;
        });

        if (!form.elements.agree.checked) {
            agreeErr.classList.add('show');
            if (!firstBad) firstBad = form.elements.agree;
        }

        if (firstBad) {
            firstBad.focus();   // 첫 번째 빈칸으로 이동
            return;
        }

        // 주문 완료 화면 채우기
        const c = calc();
        const d = new Date();
        const no = 'MG' + d.getFullYear()
            + String(d.getMonth() + 1).padStart(2, '0')
            + String(d.getDate()).padStart(2, '0')
            + '-' + String(Math.floor(Math.random() * 10000)).padStart(4, '0');

        done.querySelector('.d-no').textContent = no;
        done.querySelector('.d-name').textContent = form.elements.name.value.trim();
        done.querySelector('.d-pay').textContent = form.elements.pay.value;
        done.querySelector('.o-total').textContent = won(c.total);

        form.hidden = true;
        done.hidden = false;

        // 진행 단계: 3. 주문 완료
        const steps = document.querySelectorAll('.steps li');
        steps.forEach(function (li, i) {
            li.classList.toggle('done', i < steps.length - 1);
            li.classList.toggle('on', i === steps.length - 1);
        });

        // 주문이 끝났으니 저장한 내용 비우기 (장바구니로 주문했으면 장바구니도)
        try {
            localStorage.removeItem('mg-order');
            if (order.from === 'cart') localStorage.removeItem('mg-cart');
        } catch (e) { }

        window.scrollTo(0, 0);
    });

    renderOrder();
}




/* ---------------------------------------------------------
   13. 상세 페이지 (detail.html)
   주소의 ?id=p01 로 PRODUCTS에서 상품을 찾아 화면을 채움
   --------------------------------------------------------- */
const detailEl = document.querySelectorAll('.dt');

if (detailEl.length) {
    const box = detailEl[0];
    const id = new URLSearchParams(location.search).get('id');
    const p = PRODUCTS[id];
    const won = function (n) { return n.toLocaleString('ko-KR'); };
    const img = function (pid) { return './images/products/' + pid + '.jpg'; };

    if (!p) {
        // 없는 상품: 안내 문구만
        box.hidden = true;
        const none = document.querySelectorAll('.dt-none');
        if (none.length) none[0].hidden = false;
    } else {
        let qty = 1;
        document.title = p.name + ' | 모닝글로리';

        // 상품 정보 채우기
        const catLink = document.querySelector('.d-cat');
        catLink.textContent = CATS[p.cat];
        catLink.href = './shop.html?cat=' + p.cat;

        const pic = box.querySelector('.d-img');
        pic.src = img(id);
        pic.alt = p.name;

        box.querySelector('.d-name').textContent = p.name;
        box.querySelector('.d-desc').textContent = p.desc;
        box.querySelector('.d-pr').textContent = won(p.price);

        const badge = box.querySelector('.d-badge');
        if (p.badge) {
            badge.textContent = p.badge.toUpperCase();
            badge.classList.add(p.badge);
            badge.hidden = false;
        }

        if (p.orig) {
            const rate = box.querySelector('.d-price .rate');
            const del = box.querySelector('.d-price del');
            rate.textContent = Math.round((p.orig - p.price) / p.orig * 100) + '%';
            del.textContent = won(p.orig) + '원';
            rate.hidden = false;
            del.hidden = false;
        }

        // 수량 → 총 상품 금액
        const qText = box.querySelector('.d-qty .q');
        const sum = box.querySelector('.d-sum');

        function update() {
            qText.textContent = qty;
            sum.textContent = won(p.price * qty);
        }

        box.querySelector('.d-qty .minus').addEventListener('click', function () {
            qty = Math.max(1, qty - 1);
            update();
        });
        box.querySelector('.d-qty .plus').addEventListener('click', function () {
            qty += 1;
            update();
        });
        update();

        const item = { name: p.name, price: p.price, img: img(id) };

        // 장바구니 담기: 10번(장바구니)에 'cart:add' 신호 보내기
        box.querySelector('.d-cart').addEventListener('click', function () {
            document.dispatchEvent(new CustomEvent('cart:add', {
                detail: { id: id, item: item, qty: qty }
            }));
        });

        // 바로 구매: 이 상품만 결제 페이지로
        box.querySelector('.d-buy').addEventListener('click', function () {
            const items = {};
            items[id] = { name: item.name, price: item.price, img: item.img, qty: qty };
            try {
                localStorage.setItem('mg-order', JSON.stringify({ from: 'direct', items: items }));
            } catch (e) { }
            location.href = './order.html';
        });

        // 함께 보면 좋은 상품: 같은 카테고리에서 4개
        const related = document.querySelectorAll('.prd-list.related');
        if (related.length) {
            Object.keys(PRODUCTS)
                .filter(function (k) { return k !== id && PRODUCTS[k].cat === p.cat; })
                .slice(0, 4)
                .forEach(function (k) {
                    const r = PRODUCTS[k];
                    const li = document.createElement('li');
                    li.className = 'prd';
                    li.dataset.id = k;
                    li.innerHTML =
                        '<a class="thumb" href="./detail.html?id=' + k + '"><img src="' + img(k) + '" alt="' + r.name + '" loading="lazy"></a>' +
                        '<div class="info">' +
                        '<p class="name"><a href="./detail.html?id=' + k + '">' + r.name + '</a></p>' +
                        '<p class="price"><strong>' + won(r.price) + '</strong>원</p>' +
                        '</div>';
                    related[0].appendChild(li);
                });
        }
    }

    drawIcons();
}

/* ---------------------------------------------------------
   14. 구현한 페이지 안내 (포트폴리오용)
   지금 페이지를 표시하고, 접은 상태를 기억함 (창을 닫으면 초기화)
   --------------------------------------------------------- */
const madeEl = document.querySelectorAll('.made');

if (madeEl.length) {
    const made = madeEl[0];
    const madeBtn = made.querySelectorAll('.made-btn');
    const file = location.pathname.split('/').pop() || 'index.html';

    made.querySelectorAll('.made-list a').forEach(function (a) {
        if (a.getAttribute('href').includes(file)) a.setAttribute('aria-current', 'page');
    });

    if (madeBtn.length) {
        const setMade = function (closed) {
            made.classList.toggle('closed', closed);
            madeBtn[0].setAttribute('aria-expanded', String(!closed));
            madeBtn[0].querySelector('span').textContent = closed ? '보기' : '접기';
        };

        try {
            setMade(sessionStorage.getItem('mg-made') === 'closed');
        } catch (e) { }

        madeBtn[0].addEventListener('click', function () {
            const closed = !made.classList.contains('closed');
            setMade(closed);
            try {
                sessionStorage.setItem('mg-made', closed ? 'closed' : 'open');
            } catch (e) { }
        });
    }
}