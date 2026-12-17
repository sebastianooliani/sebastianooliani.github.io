// Shared navigation bar. Edit the list below to add, remove or rename pages;
// every page picks it up. The current page is highlighted automatically.
(function () {
    var pages = [
        ["index.html", "🏠 Main"],
        ["education_page.html", "🎓 Education"],
        ["experience_page.html", "💼 Experience"],
        ["works_page.html", "🔬 Works"],
        ["personal_page.html", "✨ Personal"]
    ];
    // GitHub Pages serves both "/page.html" and "/page", and "/" for the home page.
    var current = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "");
    var nav = document.getElementById("site-nav");
    nav.innerHTML = pages.map(function (p) {
        var active = p[0].replace(/\.html$/, "") === current ? ' class="active"' : "";
        return '<a href="' + p[0] + '"' + active + ">" + p[1] + "</a>";
    }).join("\n");

    // Shared footer, added at the end of every page.
    document.addEventListener("DOMContentLoaded", function () {
        var footer = document.createElement("footer");
        footer.textContent = "© " + new Date().getFullYear() + " Sebastiano Oliani";
        document.body.appendChild(footer);
    });
})();
