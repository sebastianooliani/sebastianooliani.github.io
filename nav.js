// Shared navigation bar. Edit the list below to add, remove or rename pages;
// every page picks it up. The current page is highlighted automatically.
(function () {
    var pages = [
        ["index.html", "🏠 Main"],
        ["education_page.html", "🎓 Education"],
        ["experience_page.html", "💼 Experience"],
        ["works_page.html", "🔬 Works"],
        ["interests_page.html", "🎯 Interests"],
        ["fav_albums.html", "🎵 Albums"],
        ["fav_books.html", "📚 Books"]
    ];
    // GitHub Pages serves both "/page.html" and "/page", and "/" for the home page.
    var current = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");
    var nav = document.getElementById("site-nav");
    nav.innerHTML = pages.map(function (p) {
        var active = p[0].replace(/\.html$/, "") === current ? ' class="active"' : "";
        return '<a href="' + p[0] + '"' + active + ">" + p[1] + "</a>";
    }).join("\n");
})();
