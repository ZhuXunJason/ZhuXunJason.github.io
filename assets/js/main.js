document.addEventListener('DOMContentLoaded', function () {
    // 主题初始化（light + read）
    (function initTheme() {
        const root = document.documentElement;
        const toggle = document.getElementById('modeToggle');
        const label = toggle ? toggle.querySelector('.mode-toggle__label') : null;
        const storageKey = 'themePreference';
        const themeSequence = ['light', 'reading'];
        const themeMeta = {
            light: { label: 'light', description: '晴空主题' },
            reading: { label: 'read', description: '暖纸read' }
        };

        function sanitizePreference(value) {
            return themeSequence.includes(value) ? value : 'light';
        }

        function readPreference() {
            try {
                return sanitizePreference(localStorage.getItem(storageKey));
            } catch (error) {
                return sanitizePreference(root.getAttribute('data-theme-preference'));
            }
        }

        function writePreference(preference) {
            try {
                localStorage.setItem(storageKey, preference);
            } catch (error) {
                // 忽略无痕模式等存储异常
            }
        }

        function describeTheme(preference) {
            return `主题：${themeMeta[preference].description}`;
        }

        function applyTheme(preference, persist) {
            const safePreference = sanitizePreference(preference);
            const description = describeTheme(safePreference);

            root.setAttribute('data-theme-preference', safePreference);
            root.setAttribute('data-theme', safePreference);

            if (toggle) {
                toggle.setAttribute('aria-label', `${description}，点击切换`);
                toggle.setAttribute('title', `${description}，点击切换`);
                toggle.setAttribute('data-theme-preference', safePreference);
            }

            if (label) {
                label.textContent = themeMeta[safePreference].label;
            }

            if (persist) {
                writePreference(safePreference);
            }

            return safePreference;
        }

        let currentPreference = applyTheme(readPreference(), false);

        if (toggle) {
            toggle.addEventListener('click', () => {
                const currentIndex = themeSequence.indexOf(currentPreference);
                const nextPreference = themeSequence[(currentIndex + 1) % themeSequence.length];

                currentPreference = applyTheme(nextPreference, true);
            });
        }
    })();

    // 修复移动端地址栏导致的视口高度抖动：设置 CSS 变量 --vh 为当前可视视口高度的 1%
    (function initVhVariable() {
        let rafId = null;

        function getViewportHeight() {
            return window.visualViewport && window.visualViewport.height
                ? window.visualViewport.height
                : window.innerHeight;
        }

        function setVh() {
            try {
                document.documentElement.style.setProperty('--vh', `${getViewportHeight() * 0.01}px`);
            } catch (e) {
                // 忽略在某些旧浏览器上可能抛出的异常
            }
        }

        function scheduleSetVh() {
            if (rafId) {
                cancelAnimationFrame(rafId);
            }

            rafId = requestAnimationFrame(() => {
                rafId = null;
                setVh();
            });
        }

        // 初始设置
        setVh();

        // 桌面端 resize 防抖更新
        let resizeTimer = null;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(setVh, 120);
        });

        // 移动 Chrome 地址栏隐藏/显示时，visualViewport 会连续变化；用 rAF 尽快同步，避免底部短暂露底。
        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', scheduleSetVh);
            window.visualViewport.addEventListener('scroll', scheduleSetVh);
        }

        // 方向切换可能不会触发 resize 或会延迟，额外调用保障
        window.addEventListener('orientationchange', function () {
            setTimeout(setVh, 200);
        });

        // pageshow 用于处理 bfcache 恢复（例如后退）
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) setVh();
        });
    })();

    // 移动端：单一按钮搜索形变
    (function initMorphSearch() {
        const header = document.querySelector('.header');
        const wrap = document.querySelector('.search__wrap');
        const input = document.getElementById('search-input');
        if (!header || !wrap || !input) return;
        wrap.addEventListener('click', (e) => {
            const small = matchMedia('(max-width: 768px)').matches;
            if (!small) return;
            if (header.classList.contains('is-searching') && e.target === input) return;
            header.classList.toggle('is-searching');
            if (header.classList.contains('is-searching')) setTimeout(() => input.focus(), 10); else input.value = '';
        });
        document.addEventListener('click', (e) => {
            const small = matchMedia('(max-width: 768px)').matches;
            if (!small) return;
            if (!header.contains(e.target)) header.classList.remove('is-searching');
        });
    })();

    // 增强的打字机效果
    function typeWriter() {
        const texts = [
            "Welcome to my Blog",
            "欢迎来到我的博客",
        ];
        const element = document.getElementById('typewriter-text');
        if (!element) return;

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const pauseTime = 2000;

        function type() {
            const currentText = texts[textIndex];

            if (isDeleting) {
                element.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? deleteSpeed : typeSpeed;

            if (!isDeleting && charIndex === currentText.length) {
                speed = pauseTime;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                speed = 500;
            }

            setTimeout(type, speed);
        }

        // 启动打字效果
        setTimeout(type, 1000);
    }

    // 执行打字机效果
    typeWriter();

    // Hero 滚动叙事兜底：在不支持 animation-timeline 的浏览器中
    // 通过 --scroll-ratio CSS 变量驱动标题渐隐上移
    (function initHeroScrollFade() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // 检测是否原生支持 animation-timeline
        const testEl = document.createElement('div');
        testEl.style.animationTimeline = 'scroll()';
        if (testEl.style.animationTimeline === 'scroll()') return;

        const hero = document.querySelector('.hero');
        if (!hero) return;

        let rafId = null;
        window.addEventListener('scroll', function () {
            if (rafId) return;
            rafId = requestAnimationFrame(function () {
                rafId = null;
                const ratio = Math.min(window.scrollY / (window.innerHeight * 0.5), 1);
                hero.style.setProperty('--scroll-ratio', ratio.toFixed(3));
            });
        }, { passive: true });
    })();

    // 导航栏滚动效果增强
    const header = document.querySelector('header');
    const scrollThreshold = 50;

    if (header) {
        window.addEventListener('scroll', function () {
            const scrolled = window.scrollY;

            if (scrolled > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 修复搜索框失焦闪烁问题
    const searchInput = document.getElementById('search-input');
    const searchContainer = document.querySelector('.search-container');

    if (searchInput && searchContainer) {
        // 防止搜索框失焦时的闪烁
        let searchFocusTimeout;

        searchInput.addEventListener('focus', function () {
            clearTimeout(searchFocusTimeout);
            this.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        searchInput.addEventListener('blur', function () {
            // 延迟应用失焦样式，防止闪烁
            searchFocusTimeout = setTimeout(() => {
                this.style.transition = 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)';
            }, 100);
        });

        // 搜索容器点击事件
        searchContainer.addEventListener('click', function (e) {
            if (e.target === searchInput) {
                e.stopPropagation();
            }
        });
    }

    // 动态签名SVG初始化
    const newSignaturePath = document.querySelector('.dynamic-jason-signature-new path#jason-new-path');
    if (newSignaturePath) {
        const length = newSignaturePath.getTotalLength();

        document.documentElement.style.setProperty('--path-length', length);

        // 设置stroke-dash属性
        newSignaturePath.style.strokeDasharray = length;
        newSignaturePath.style.strokeDashoffset = length;

    }

    // Back to top button functionality —— 已合并到文章页 TOC（见 toc.js）

    // 音乐控件功能
    // QQ 音乐外链 iframe 跨域，无法用 JS 控制 play/pause，也不支持 autoplay。
    // 方案：点击悬浮钮展开/收起 iframe（QQ 自带封面+播放按钮），
    // 用户在 iframe 内点封面播放按钮即可出声，无需 JS 跨域控制。
    function initMusicController() {
        const musicController = document.getElementById("music-controller");
        const musicBtn = document.getElementById("music-btn");

        if (!musicController || !musicBtn) return;

        // 音乐控件显示（仅在生活类文章中）
        musicController.style.display = "block";

        let isOpen = false;

        // 点击悬浮钮展开/收起 QQ 音乐 iframe 播放器
        musicBtn.addEventListener("click", () => {
            isOpen = !isOpen;
            if (isOpen) {
                musicController.classList.add("is-open");
                musicBtn.classList.remove("paused");
                musicBtn.classList.add("playing");
                musicBtn.innerHTML = '<i class="fas fa-music" aria-hidden="true"></i>';
            } else {
                musicController.classList.remove("is-open");
                musicBtn.classList.remove("playing");
                musicBtn.classList.add("paused");
                musicBtn.innerHTML = '<i class="fas fa-music" aria-hidden="true"></i>';
            }
        });

        // 页面离开时收起 iframe 并重置 UI
        window.addEventListener("beforeunload", () => {
            musicController.classList.remove("is-open");
            musicBtn.classList.remove("playing");
            musicBtn.classList.add("paused");
        });
    }

    // 初始化音乐控件
    initMusicController();

    // 用 <div class="code-tabs" markdown="1"> 包住同一示例的不同语言代码围栏。
    // 显式分组，避免自动合并相邻但用途不同的代码。
    const codeLanguageLabels = { cpp: 'C++', python: 'Python' };
    let codeTabsId = 0;

    function getCodeLanguage(element) {
        const container = element.closest('[class*="language-"]');
        const match = container && container.className.match(/\blanguage-([\w+-]+)/);
        const language = match ? match[1].toLowerCase() : 'text';
        return { 'c++': 'cpp', cxx: 'cpp', py: 'python' }[language] || language;
    }

    function initCodeTabs(root = document) {
        root.querySelectorAll('.code-tabs').forEach(group => {
            if (group.classList.contains('code-tabs--ready')) return;

            const panels = Array.from(group.children);
            const languages = panels.map(getCodeLanguage);
            if (panels.length < 2 ||
                panels.some(panel => !panel.matches('.highlighter-rouge') || !panel.querySelector('pre')) ||
                languages.some(language => !codeLanguageLabels[language]) ||
                new Set(languages).size !== languages.length) return;

            const groupId = `article-code-tabs-${++codeTabsId}`;
            const tabList = document.createElement('div');
            tabList.className = 'code-tabs__nav';
            tabList.setAttribute('role', 'tablist');
            tabList.setAttribute('aria-label', '代码语言');

            function selectTab(selectedIndex, focus = false) {
                panels.forEach((panel, index) => {
                    const selected = index === selectedIndex;
                    const tab = tabList.children[index];
                    tab.setAttribute('aria-selected', String(selected));
                    tab.tabIndex = selected ? 0 : -1;
                    panel.hidden = !selected;
                });
                if (focus) tabList.children[selectedIndex].focus();
            }

            panels.forEach((panel, index) => {
                const tab = document.createElement('button');
                tab.type = 'button';
                tab.className = 'code-tabs__tab';
                tab.id = `${groupId}-tab-${index}`;
                tab.textContent = codeLanguageLabels[languages[index]];
                tab.setAttribute('role', 'tab');
                tab.setAttribute('aria-controls', `${groupId}-panel-${index}`);
                panel.id = `${groupId}-panel-${index}`;
                panel.setAttribute('role', 'tabpanel');
                panel.setAttribute('aria-labelledby', tab.id);
                panel.tabIndex = 0;

                tab.addEventListener('click', () => selectTab(index));
                tab.addEventListener('keydown', event => {
                    let nextIndex;
                    if (event.key === 'ArrowRight') nextIndex = (index + 1) % panels.length;
                    else if (event.key === 'ArrowLeft') nextIndex = (index + panels.length - 1) % panels.length;
                    else if (event.key === 'Home') nextIndex = 0;
                    else if (event.key === 'End') nextIndex = panels.length - 1;
                    else return;

                    event.preventDefault();
                    selectTab(nextIndex, true);
                });
                tabList.appendChild(tab);
            });

            group.prepend(tabList);
            group.classList.add('code-tabs--ready');
            selectTab(0);
        });
    }

    // 代码块复制功能
    function initCodeCopy(root = document) {
        // 为所有代码块添加复制按钮和文件类型标签
        const highlights = root.querySelectorAll('.highlight');

        highlights.forEach((highlight, index) => {
            if (highlight.querySelector('.copy-btn')) return;

            const pre = highlight.querySelector('pre');
            if (!pre) return;

            const language = getCodeLanguage(highlight);

            // 创建语言标签
            const langLabel = document.createElement('span');
            langLabel.className = 'lang-label';
            langLabel.textContent = codeLanguageLabels[language] || language;
            highlight.appendChild(langLabel);

            // 创建复制按钮
            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'copy-btn';
            copyBtn.setAttribute('aria-label', '复制代码');
            copyBtn.title = '复制代码';
            copyBtn.innerHTML = '<i class="fas fa-copy" aria-hidden="true"></i>';
            copyBtn.setAttribute('data-code-index', index);

            // 添加复制按钮到highlight容器
            highlight.appendChild(copyBtn);

            // 复制功能
            copyBtn.addEventListener('click', async function () {
                const code = pre.textContent;

                try {
                    await navigator.clipboard.writeText(code);

                    // 显示复制成功状态
                    copyBtn.classList.add('copied');
                    copyBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>Copied!';

                    // 2秒后恢复原状
                    setTimeout(() => {
                        copyBtn.classList.remove('copied');
                        copyBtn.innerHTML = '<i class="fas fa-copy" aria-hidden="true"></i>';
                    }, 2000);

                } catch (err) {
                    console.error('复制失败:', err);
                }
            });
        });
    }

    function createFootnoteTooltips() {
        // kramdown 会为脚注引用生成 class="footnote" 的 <a> 标签
        const footnoteLinks = document.querySelectorAll('a.footnote');

        footnoteLinks.forEach(link => {
            if (link.parentElement && link.parentElement.querySelector('.footnote-tooltip')) return;

            // 1. 获取脚注定义的 ID (例如，从 href="#fn:1" 中获取 "fn:1")
            const footnoteId = link.href.split('#').pop();
            if (!footnoteId) return;

            // 2. 根据 ID 找到对应的脚注定义元素
            const footnoteElement = document.getElementById(footnoteId);
            if (!footnoteElement) return;

            // 3. 复制脚注内容。我们使用 innerHTML 来保留格式，并移除返回链接
            let footnoteContent = footnoteElement.innerHTML.trim();
            footnoteContent = footnoteContent.replace(/<a\b[^>]*class="[^"]*\breversefootnote\b[^"]*"[^>]*>[\s\S]*?<\/a>/g, ''); // 移除 "↩" 返回链接

            // 4. 创建 tooltip 元素
            const tooltip = document.createElement('span');
            tooltip.classList.add('footnote-tooltip');
            tooltip.innerHTML = footnoteContent;

            // 5. 将 tooltip 插入到脚注引用的父元素 (<sup>) 中
            if (link.parentElement && link.parentElement.tagName === 'SUP') {
                link.parentElement.appendChild(tooltip);
            }
        });
    }

    function initLazyImages(root = document) {
        const images = root.querySelectorAll('img[data-src]');
        if (!images.length) return;

        if ('IntersectionObserver' in window) {
            const imgObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.src = src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imgObserver.observe(img));
            return;
        }

        images.forEach(img => {
            const src = img.getAttribute('data-src');
            if (src) {
                img.src = src;
                img.removeAttribute('data-src');
            }
        });
    }

    function initProblemBadges(root = document) {
        const levelClasses = { '简单': 'is-easy', '中等': 'is-medium', '困难': 'is-hard' };
        root.querySelectorAll('.problem-source > span').forEach(badge => {
            const cls = levelClasses[badge.textContent.trim()];
            if (cls) badge.classList.add(cls);
        });
    }

    window.initializeDynamicArticleContent = function initializeDynamicArticleContent(root = document) {
        initProblemBadges(root);
        initCodeTabs(root);
        initCodeCopy(root);
        createFootnoteTooltips();
        initLazyImages(root);
    };

    // 执行函数
    window.initializeDynamicArticleContent();

});
