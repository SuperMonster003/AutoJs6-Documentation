window.$docsify = {
    name: 'AutoJs6',
    repo: 'SuperMonster003/AutoJs6-Documentation',
    notFoundPage: '404.md',
    loadSidebar: 'sidebar.md',
    subMaxLevel: 3,
    coverpage: true,
    loadNavbar: false,
    auto2top: true,
    homepage: 'overview.md',
    search: {
        maxAge: 86400000, // Expiration time, the default one day
        // The index is cached in localStorage, which is shared by every site on the same origin.
        namespace: 'autojs6',
        paths: 'auto',
        placeholder: '搜索文档',
        noData: '无搜索结果',
    },
    copyCode: {
        buttonText: 'Copy',
        errorText: 'Error',
        successText: 'Copied',
    },
};
