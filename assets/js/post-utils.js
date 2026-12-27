(function () {
    if (window.BlogPostUtils) return;

    const TIER2_TAGS = new Set([
        '学习笔记',
        '编程笔记',
        '论文',
        '转载',
        '原创',
        'notes',
        'programming',
        'papers',
        'repost',
        'original'
    ]);

    function normalizeTag(tag) {
        return String(tag ?? '').trim().toLowerCase();
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getTagClass(tag, index = -1, total = 0) {
        const lowerTag = normalizeTag(tag);

        if (lowerTag.includes('学术') || lowerTag.includes('academic')) {
            return 'academic';
        }

        if (lowerTag.includes('生活') || lowerTag.includes('life')) {
            return 'life';
        }

        if (TIER2_TAGS.has(lowerTag) || (index === 1 && total >= 3)) {
            return 'tier-2';
        }

        return 'tier-3';
    }

    function formatYearMonth(dateString) {
        if (!dateString) return '';

        const date = new Date(dateString);
        if (Number.isNaN(date.getTime())) return String(dateString);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return `${year}年${month}月`;
    }

    window.BlogPostUtils = {
        escapeHtml,
        formatYearMonth,
        getTagClass,
        normalizeTag
    };
})();
