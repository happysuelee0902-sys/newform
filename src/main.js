
// ============================================
// 소개팅교 홈페이지
// 콘텐츠는 이 파일 상단에서 수정하세요.
// ============================================
import * as pdfjsLib from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;


// 1. 교리 영상 데이터
// youtube에 실제 YouTube 링크를 넣으면 재생됩니다.
// 예시가 아닌 영상은 sample: false로 변경하세요.

const sermons = [
    {
        title: "제1강 | 주선자는 누구인가",
        category: "정기 가르침",
        date: "소개팅교 공식 강의",
        youtube: "https://www.youtube.com/watch?v=8OJ6x0iHsvk",
        sample: false
    },
    {
        title: "제2강 | 첫 만남의 가르침",
        category: "정기 가르침",
        date: "소개팅교 공식 강의",
        youtube: "https://www.youtube.com/watch?v=6KSNY7_Gdu4",
        sample: false
    },
    {
        title: "제3강 | 소개팅에서의 행위",
        category: "정기 가르침",
        date: "소개팅교 공식 강의",
        youtube: "https://www.youtube.com/watch?v=4gYCXj4SHWQ",
        sample: false
    },
    {
        title: "인연을 기다리는 자세",
        category: "정기 가르침",
        date: "영상 등록 예정",
        youtube: "",
        sample: true
    },
    {
        title: "연락의 의미",
        category: "경전 해설",
        date: "영상 등록 예정",
        youtube: "",
        sample: true
    },
    {
        title: "주선자의 책임",
        category: "특별 계시",
        date: "영상 등록 예정",
        youtube: "",
        sample: true
    }
];


// 2. 경전 데이터
// verses 배열에 실제 경전 문장을 넣으세요.
// 현재 장과 목차는 편집용 예시입니다.

const scriptures = {
    old: [
        {
            title: "만남기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] },
                { number: 3, verses: [] }
            ]
        },
        {
            title: "예법기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] }
            ]
        },
        {
            title: "서신기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] }
            ]
        }
    ],

    new: [
        {
            title: "만남기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] },
                { number: 3, verses: [] }
            ]
        },
        {
            title: "예법기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] }
            ]
        },
        {
            title: "서신기",
            chapters: [
                { number: 1, verses: [] },
                { number: 2, verses: [] }
            ]
        }
    ]
};


// 3. 교단 소식


   
const newsData = [
    {
        title: "구정전 및 신정전 온라인 열람 안내",
        date: "2026.12.04",
        category: "경전",
        body: `소개팅교는 구정전과 신정전의 온라인 열람 서비스를 시작합니다.

구정전은 오랜 세월 이어져 온 만남의 예법과 관습을 기록한 경전이며, 신정전은 변화하는 시대 속에서 새로운 만남의 질서와 가르침을 담은 경전입니다.

성도 여러분께서는 두 경전의 말씀을 함께 살피시고, 서로 다른 가르침 속에서 오늘날 우리가 지켜야 할 만남의 의미를 깊이 헤아리시기 바랍니다.

두 경전은 홈페이지 상단의 '구정전' 및 '신정전' 메뉴에서 열람하실 수 있습니다.

모든 만남에는 뜻이 있습니다.

소개팅교 경전위원회`,
        sample: false
    },
    {
        title: "소개팅교 제3강 「소개팅에서의 행위」 공개",
        date: "2026.12.02",
        category: "교리",
        body: `소개팅교 정기 가르침 제3강이 공개되었습니다.

이번 강의에서는 소개팅이라는 만남의 자리에서 나타나는 다양한 행위와 그 의미를 살펴봅니다.

첫 만남에서의 언행과 태도, 상대방을 대하는 자세, 그리고 서로 다른 기대 속에서 발생하는 문제를 구정전과 신정전의 말씀에 비추어 돌아보고자 합니다.

성도 여러분의 많은 시청과 성찰을 바랍니다.

해당 강의는 홈페이지 '교리와 가르침' 메뉴에서 시청하실 수 있습니다.

소개팅교 교육사역부`,
        sample: false
    },
    {
        title: "소개팅교 제2강 온라인 강의 공개",
        date: "2026.11.28",
        category: "교리",
        body: `소개팅교 제2강 온라인 강의가 공개되었습니다.

이번 강의에서는 첫 만남을 앞둔 이들의 마음가짐과 만남의 과정에서 우리가 마주하는 서로 다른 기대와 가치관에 대해 말씀을 나눕니다.

구정전과 신정전의 가르침을 비교하며, 오래된 만남의 규범과 새로운 시대의 기준이 어떠한 차이를 보이는지 함께 살펴봅니다.

성도 여러분께서는 이번 말씀을 통해 각자의 만남을 돌아보는 시간을 가지시기 바랍니다.

소개팅교 교육사역부`,
        sample: false
    },
    {
        title: "소개팅교 제1강 「주선자의 책임」 공개",
        date: "2026.11.24",
        category: "교리",
        body: `소개팅교의 첫 번째 온라인 강의가 공개되었습니다.

제1강에서는 인연을 이어 주는 사람, 곧 주선자의 역할과 책임에 관하여 말씀을 나눕니다.

두 사람을 소개하는 일은 단순한 연결로 끝나는 것이 아니라, 만남이 시작되는 과정에 대한 배려와 책임을 요구합니다.

이번 강의를 통해 주선자의 사명을 다시 한번 되새기는 시간이 되기를 바랍니다.

강의는 홈페이지 '교리와 가르침' 메뉴에서 시청하실 수 있습니다.

소개팅교 교육사역부`,
        sample: false
    },
    {
        title: "소개팅교 공식 주선자 모집 안내",
        date: "2026.11.20",
        category: "모집",
        body: `소개팅교는 올바른 인연의 연결과 건전한 만남의 질서를 위하여 공식 주선자를 모집합니다.

주선자는 두 사람의 만남을 이어 주는 자로서, 단순한 소개를 넘어 만남의 시작과 과정에 대한 책임을 깊이 이해해야 합니다.

지원자는 구정전 및 신정전의 가르침을 이해하고, 두 경전의 내용이 상충할 때 스스로 판단할 수 있는 자세를 갖추어야 합니다.

모집 분야: 인연 중개 및 첫 만남 관리
선발 방식: 경전 기반 직무 적합성 평가

자세한 내용은 홈페이지 '주선자 모집' 메뉴에서 확인하시기 바랍니다.

소개팅교 인사위원회`,
        sample: false
    },
    {
        title: "소개팅교 공식 홈페이지 개설 안내",
        date: "2026.11.18",
        category: "교단",
        body: `소개팅교 공식 홈페이지가 개설되었습니다.

소개팅교는 만남의 시작과 끝, 그리고 그 사이에서 우리가 지켜야 할 태도와 규범에 대해 탐구하는 공동체입니다.

본 홈페이지를 통해 구정전과 신정전의 말씀, 정기 가르침, 주선자 모집 및 교단의 주요 소식을 전하고자 합니다.

성도 여러분께서는 홈페이지를 통하여 소개팅교의 가르침을 가까이 접하시고, 각자의 인연을 돌아보는 시간을 가지시기 바랍니다.

모든 만남에는 뜻이 있습니다.

소개팅교 사무국`,
        sample: false
    }
];




// ============================================
// 공통 도구
// ============================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getYoutubeId(value) {
    const input = String(value || "").trim();
    const pattern = /^[a-zA-Z0-9_-]{11}$/;

    if (pattern.test(input)) return input;

    try {
        const url = new URL(input);

        if (url.protocol !== "https:") return null;

        let id = null;

        if (url.hostname === "youtu.be") {
            id = url.pathname.split("/")[1];
        }

        if ([
            "youtube.com",
            "www.youtube.com",
            "m.youtube.com"
        ].includes(url.hostname)) {
            const parts = url.pathname.split("/");

            if (parts[1] === "watch") {
                id = url.searchParams.get("v");
            }

            if (["embed", "shorts", "live"].includes(parts[1])) {
                id = parts[2];
            }
        }

        return pattern.test(id || "") ? id : null;

    } catch {
        return null;
    }
}


// ============================================
// 페이지 이동
// ============================================

const pages = document.querySelectorAll(".page");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
    mainNav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "메뉴 열기");
}

function showPage() {
    const hash = location.hash.substring(1);
    const pageName = hash.split("/")[0] || "home";

    const target = document.getElementById(pageName);
    const validPage = target && target.classList.contains("page")
        ? pageName
        : "home";

    pages.forEach(page => {
        page.classList.toggle("active", page.id === validPage);
    });

    document.querySelectorAll(".main-nav a").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${validPage}`
        );
    });

    closeMenu();

    if (validPage === "old" || validPage === "new") {
        const parts = hash.split("/");

        const bookIndex = Number(parts[1] || 0);
        const chapterIndex = Number(parts[2] || 0);

        renderScripture(
            validPage,
            bookIndex,
            chapterIndex
        );
    }

    const titles = {
        home: "소개팅교",
        about: "소개팅교 안내",
        sermons: "교리와 가르침",
        old: "구정전",
        new: "신정전",
        recruit: "주선자 모집",
        news: "교단 소식"
    };

    document.title = `${titles[validPage]} | 소개팅교회`;
    window.scrollTo(0, 0);
}

menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");

    menuToggle.textContent = open ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
        "aria-label",
        open ? "메뉴 닫기" : "메뉴 열기"
    );
});

window.addEventListener("hashchange", showPage);


// ============================================
// 교리 영상
// ============================================

function sermonCard(sermon, index) {
    return `
        <article class="sermon-card">
            <button class="sermon-image"
              
<button class="sermon-image"
    data-video="${index}"
    aria-label="${escapeHTML(sermon.title)} 영상 열기">

    ${getYoutubeId(sermon.youtube)
        ? `<img
            src="https://img.youtube.com/vi/${getYoutubeId(sermon.youtube)}/hqdefault.jpg"
            alt="${escapeHTML(sermon.title)} 썸네일"
            loading="lazy"
          >`
        : ""}

    <span class="play-icon">▶</span>
</button>

            </button>

            <div class="sermon-info">
                <span class="sermon-category">
                    ${escapeHTML(sermon.category)}
                </span>

                ${sermon.sample
                    ? '<span class="sample-tag">예시</span>'
                    : ''}

                <h3>${escapeHTML(sermon.title)}</h3>
                <span class="sermon-date">
                    ${escapeHTML(sermon.date)}
                </span>
            </div>
        </article>
    `;
}

function renderSermons() {
    const homeSermons = document.getElementById("homeSermons");

    homeSermons.innerHTML = sermons
        .slice(0, 3)
        .map(sermon => sermonCard(
            sermon,
            sermons.indexOf(sermon)
        ))
        .join("");

    updateSermonList();
}

let currentFilter = "전체";

function updateSermonList() {
    const search = document
        .getElementById("sermonSearch")
        .value.trim().toLowerCase();

    const filtered = sermons.filter(sermon => {
        const matchesCategory =
            currentFilter === "전체" ||
            sermon.category === currentFilter;

        const matchesSearch = sermon.title
            .toLowerCase()
            .includes(search);

        return matchesCategory && matchesSearch;
    });

    document.getElementById("allSermons").innerHTML = filtered
        .map(sermon => sermonCard(
            sermon,
            sermons.indexOf(sermon)
        ))
        .join("");

    document.getElementById("sermonEmpty").hidden =
        filtered.length > 0;
}

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.toggle("active", item === button);
        });

        updateSermonList();
    });
});

document.getElementById("sermonSearch")
    .addEventListener("input", updateSermonList);


// ============================================
// YouTube 재생
// ============================================

const videoDialog = document.getElementById("videoDialog");
const videoContainer = document.getElementById("videoContainer");

document.addEventListener("click", event => {
    const button = event.target.closest("[data-video]");

    if (!button) return;

    const index = Number(button.dataset.video);
    const sermon = sermons[index];

    if (!sermon) return;

    document.getElementById("videoTitle").textContent =
        sermon.title;

    const id = getYoutubeId(sermon.youtube);

    if (id) {
        videoContainer.innerHTML = `
            <div class="video-frame">
                <iframe
                    src="https://www.youtube-nocookie.com/embed/${id}"
                    title="${escapeHTML(sermon.title)}"
                    allow="accelerometer; encrypted-media;
                           picture-in-picture; fullscreen"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>
            </div>
        `;
    } else {
       videoContainer.innerHTML = `
    <div class="video-placeholder">
        <strong>영상 준비 중</strong>
    </div>
`;
    }

    videoDialog.showModal();
});

function closeVideo() {
    videoDialog.close();
    videoContainer.innerHTML = "";
}

document.getElementById("closeVideo")
    .addEventListener("click", closeVideo);

videoDialog.addEventListener("close", () => {
    videoContainer.innerHTML = "";
});


// ============================================
// 경전 읽기
// ============================================

function renderScripture(type, bookIndex = 0, chapterIndex = 0) {
    const books = scriptures[type];

    if (!books) return;

    if (!Number.isInteger(bookIndex) || !books[bookIndex]) {
        bookIndex = 0;
    }

    const book = books[bookIndex];

    if (
        !Number.isInteger(chapterIndex) ||
        !book.chapters[chapterIndex]
    ) {
        chapterIndex = 0;
    }

    const chapter = book.chapters[chapterIndex];

    const booksEl = document.getElementById(`${type}Books`);
    const chaptersEl = document.getElementById(`${type}Chapters`);
    const textEl = document.getElementById(`${type}Text`);

    // 책 목록
    booksEl.innerHTML = books.map((item, i) => `
        <button class="book-button ${i === bookIndex ? "active" : ""}"
            data-book="${i}"
            data-type="${type}">
            ${escapeHTML(item.title)}
        </button>
    `).join("");

    // 장 목록
    chaptersEl.innerHTML = book.chapters.map((item, i) => `
        <button class="chapter-button ${i === chapterIndex ? "active" : ""}"
            data-chapter="${i}"
            data-book-index="${bookIndex}"
            data-type="${type}">
            ${escapeHTML(item.number)}장
        </button>
    `).join("");

    // 본문
    const versesHTML = chapter.verses.length
        ? chapter.verses.map((verse, i) => `
            <p class="verse">
                <sup class="verse-num">${i + 1}</sup>
                ${escapeHTML(verse)}
            </p>
        `).join("")
        : `
            <div class="placeholder-scripture">
                <p>본문 준비 중</p>
                <p>
                    경전의 확정 원고를 등록하면<br>
                    이곳에 절 번호와 함께 표시됩니다.
                </p>
            </div>
        `;

    textEl.innerHTML = `
        <h3>${escapeHTML(book.title)} ${escapeHTML(chapter.number)}장</h3>
        <div class="scripture-divider">✦</div>
        ${versesHTML}
    `;
}

// 책 또는 장 버튼
document.addEventListener("click", event => {
    const bookButton = event.target.closest("[data-book]");
    const chapterButton = event.target.closest("[data-chapter]");

    if (bookButton) {
        const type = bookButton.dataset.type;
        const bookIndex = Number(bookButton.dataset.book);

        location.hash = `#${type}/${bookIndex}/0`;
        renderScripture(type, bookIndex, 0);
    }

    if (chapterButton) {
        const type = chapterButton.dataset.type;
        const bookIndex = Number(chapterButton.dataset.bookIndex);
        const chapterIndex = Number(chapterButton.dataset.chapter);

        location.hash = `#${type}/${bookIndex}/${chapterIndex}`;
        renderScripture(type, bookIndex, chapterIndex);
    }
});


// ============================================
// 교단 소식
// ============================================


function newsItem(item, expanded = false) {
    const category = escapeHTML(item.category || "공지");
    const title = escapeHTML(item.title);
    const date = escapeHTML(item.date);
    const body = escapeHTML(item.body);

    if (!expanded) {
        return `
            <a href="#news" class="news-item news-preview">
                <span class="news-date">${date}</span>
                <div>
                    <span class="news-category">${category}</span>
                    <strong>${title}</strong>
                </div>
                <span class="news-arrow">↗</span>
            </a>
        `;
    }

    return `
        <details class="notice-item">
            <summary class="notice-summary">
                <span class="notice-category">${category}</span>

                <strong class="notice-title">${title}</strong>

                <span class="notice-date">${date}</span>

                <span class="notice-toggle">+</span>
            </summary>

            <div class="notice-content">
                <p>${body}</p>
            </div>
        </details>
    `;
}

function renderNews() {
    document.getElementById("homeNews").innerHTML =
        newsData
            .slice(0, 3)
            .map(item => newsItem(item, false))
            .join("");

    document.getElementById("newsList").innerHTML =
        newsData
            .map(item => newsItem(item, true))
            .join("");
}



// ============================================
// 주선자 지원서 (데모)
// ============================================

document.getElementById("applicationForm")
    .addEventListener("submit", event => {
        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "예시 지원서가 확인되었습니다. " +
            "실제 제출 또는 저장은 이루어지지 않았습니다.";

        event.target.reset();
    });


// ============================================
// 초기 실행
// ============================================

renderSermons();
renderNews();
showPage();


/* 소개팅교 경전 페이지 넘김 */

document.querySelectorAll(".book-viewer").forEach(async viewer => {
    const pages = viewer.querySelector(".book-pages");
    const status = viewer.querySelector(".page-status");
    const prev = viewer.querySelector(".prev-page");
    const next = viewer.querySelector(".next-page");

    let pdf;
    let current = 1;
    let renderId = 0;

    const isMobile = () => window.innerWidth <= 768;

    function getStep() {
        return isMobile() ? 1 : 2;
    }

    async function renderPage(pageNumber, token) {
        const holder = document.createElement("div");
        holder.className = "book-page";

        if (pageNumber > pdf.numPages) {
            holder.classList.add("empty-page");
            return holder;
        }

        const page = await pdf.getPage(pageNumber);
        const natural = page.getViewport({ scale: 1 });

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        const availableWidth = isMobile()
            ? pages.clientWidth
            : pages.clientWidth / 2;

        const scale = Math.max(0.1, availableWidth / natural.width);
        const viewport = page.getViewport({
            scale: scale * pixelRatio
        });

        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.style.width = "100%";
        canvas.style.height = "auto";

        holder.appendChild(canvas);

        await page.render({
            canvasContext: canvas.getContext("2d"),
            viewport
        }).promise;

        if (token !== renderId) return null;

        return holder;
    }

    async function showPages() {
        if (!pdf) return;

        const token = ++renderId;
        const step = getStep();

        pages.innerHTML = "";
        status.textContent = "";

        const numbers = [current];
        if (step === 2) numbers.push(current + 1);

        try {
            const rendered = await Promise.all(
                numbers.map(n => renderPage(n, token))
            );

            if (token !== renderId) return;

            rendered.forEach(element => {
                if (element) pages.appendChild(element);
            });

            const last = Math.min(current + step - 1, pdf.numPages);
            status.textContent =
                `${current}${last > current ? "–" + last : ""} / ${pdf.numPages}`;

            prev.disabled = current <= 1;
            next.disabled = current + step > pdf.numPages;
        } catch (error) {
            if (token === renderId) {
                status.textContent = "페이지 표시 오류";
                console.error(error);
            }
        }
    }

    function turn(direction) {
        const step = getStep();
        current = Math.max(
            1,
            Math.min(
                current + direction * step,
                Math.floor((pdf.numPages - 1) / step) * step + 1
            )
        );

        showPages();
    }

    prev.addEventListener("click", () => turn(-1));
    next.addEventListener("click", () => turn(1));

    let touchStartX = 0;
    pages.addEventListener("touchstart", e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    pages.addEventListener("touchend", e => {
        const difference = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(difference) > 60) {
            turn(difference < 0 ? 1 : -1);
        }
    }, { passive: true });

    window.addEventListener("keydown", e => {
        if (!viewer.closest(".page.active")) return;
        if (e.key === "ArrowRight") turn(1);
        if (e.key === "ArrowLeft") turn(-1);
    });

    let lastMobile = isMobile();
    window.addEventListener("resize", () => {
        const nowMobile = isMobile();
        if (nowMobile !== lastMobile) {
            lastMobile = nowMobile;
            current = nowMobile
                ? current
                : Math.floor((current - 1) / 2) * 2 + 1;
            showPages();
        }
    });

    try {
        pdf = await pdfjsLib.getDocument(
            import.meta.env.BASE_URL + viewer.dataset.pdf
        ).promise;

        showPages();
    } catch (error) {
        status.textContent = " .";
        console.error(error);
    }
});

import { defineConfig } from 'vite';

export default defineConfig({
    base: '/newform/',
    server: {
        host: true,
        port: 5173,
        open: true,
        strictPort: true
    }
});
