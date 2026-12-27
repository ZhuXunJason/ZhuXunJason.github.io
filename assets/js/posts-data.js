(function () {
    let metaPromise = null;
    let searchPromise = null;

    function fetchJsonArray(url) {
        return fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => (Array.isArray(data) ? data : []));
    }

    window.loadBlogPostsData = function loadBlogPostsData() {
        if (!metaPromise) {
            metaPromise = fetchJsonArray('/assets/json/posts-meta.json')
                .then(posts => {
                    window.blogPostsData = posts;
                    return posts;
                })
                .catch(error => {
                    console.error('Error fetching posts metadata:', error);
                    metaPromise = null;
                    window.blogPostsData = [];
                    return [];
                });
        }

        return metaPromise;
    };

    window.loadBlogSearchData = function loadBlogSearchData() {
        if (!searchPromise) {
            searchPromise = fetchJsonArray('/assets/json/posts.json')
                .then(posts => {
                    window.blogSearchData = posts;
                    return posts;
                })
                .catch(error => {
                    console.error('Error fetching search index:', error);
                    searchPromise = null;
                    window.blogSearchData = [];
                    return [];
                });
        }

        return searchPromise;
    };
})();
