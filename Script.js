document.addEventListener("DOMContentLoaded", () => {
    // ===== 1. サイドバー（ドロワー）開閉 =====
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const sidebarLinks = document.querySelectorAll(".sidebar-link");
    const sidebarSearchInput = document.getElementById("sidebarSearchInput");

    function openSidebar() {
        sidebar.classList.add("open");
        overlay.classList.add("open");
        sidebar.setAttribute("aria-hidden", "false");
        setTimeout(() => sidebarSearchInput.focus(), 200);
    }

    function closeSidebar() {
        sidebar.classList.remove("open");
        overlay.classList.remove("open");
        sidebar.setAttribute("aria-hidden", "true");
    }

    openBtn.addEventListener("click", openSidebar);
    closeBtn.addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    // サイドバー内のリンクをクリックしたら閉じる
    sidebarLinks.forEach((link) => {
        link.addEventListener("click", closeSidebar);
    });

    // ===== 2. ダークモード切替 =====
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });

    // ===== 3. クーポン ワンクリックコピー =====
    const copyButtons = document.querySelectorAll(".copy-btn");
    const toast = document.getElementById("toast");
    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    }

    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const code = btn.dataset.code;
            try {
                await navigator.clipboard.writeText(code);
                const originalText = btn.textContent;
                btn.textContent = "✓ コピー済";
                btn.classList.add("copied");
                showToast(`「${code}」をコピーしました！`);

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove("copied");
                }, 1500);
            } catch (err) {
                showToast("コピーに失敗しました");
            }
        });
    });

    // ===== 4. 記事検索 & タグフィルター =====
    const articleSearchInput = document.getElementById("articleSearchInput");
    const tagButtons = document.querySelectorAll(".tag-btn");
    const articles = document.querySelectorAll(".article-card");
    const articleCount = document.getElementById("articleCount");
    const noResultsMsg = document.getElementById("noResultsMsg");

    let currentTag = "all";
    let currentKeyword = "";

    function filterArticles() {
        let visibleCount = 0;

        articles.forEach((article) => {
            const title = article.querySelector(".article-title").textContent.toLowerCase();
            const tags = article.dataset.tags.toLowerCase();

            const matchesTag = currentTag === "all" || tags.includes(currentTag.toLowerCase());
            const matchesKeyword = title.includes(currentKeyword) || tags.includes(currentKeyword);

            if (matchesTag && matchesKeyword) {
                article.classList.remove("hidden");
                visibleCount++;
            } else {
                article.classList.add("hidden");
            }
        });

        articleCount.textContent = `${visibleCount}件表示`;
        noResultsMsg.classList.toggle("hidden", visibleCount > 0);
    }

    // タグボタンクリック
    tagButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tagButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            currentTag = btn.dataset.tag;
            filterArticles();
        });
    });

    // メイン検索入力
    articleSearchInput.addEventListener("input", (e) => {
        currentKeyword = e.target.value.trim().toLowerCase();
        filterArticles();
    });

    // サイドバーの検索入力とメイン検索を連動させる
    sidebarSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            currentKeyword = e.target.value.trim().toLowerCase();
            articleSearchInput.value = e.target.value;
            filterArticles();
            closeSidebar();
            document.getElementById("sec-articles").scrollIntoView({ behavior: "smooth" });
        }
    });

    // ===== 5. ランキングのタブ切り替え =====
    const tabButtons = document.querySelectorAll(".tab-btn");
    const rankingPopular = document.getElementById("ranking-popular");
    const rankingBeginner = document.getElementById("ranking-beginner");

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            if (btn.dataset.tab === "popular") {
                rankingPopular.classList.remove("hidden");
                rankingBeginner.classList.add("hidden");
            } else {
                rankingPopular.classList.add("hidden");
                rankingBeginner.classList.remove("hidden");
            }
        });
    });
});