function getParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

function loadPage(page) {
    fetch(page + ".html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Halaman tidak ditemukan");
            }
            return response.text();
        })
        .then(data => {
            document.getElementById("content").innerHTML = data;
        })
        .catch(error => {
            document.getElementById("content").innerHTML = `
                <section class="container">
                    <div style="text-align:center; padding: 50px;">
                        <h2 style="color: #ff4d4d;">404 - Not Found</h2>
                        <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
                        <a href="index.html?p=home" class="btn-primary" style="display:inline-block; margin-top:20px; text-decoration:none;">Kembali ke Home</a>
                    </div>
                </section>`;
        });
}

function setActiveMenu(page) {
    const links = document.querySelectorAll("nav ul li a");
    links.forEach(link => {
        link.classList.remove("active");
        // Cek jika link href mengandung parameter yang sama
        if (link.getAttribute("href").includes("p=" + page)) {
            link.classList.add("active");
        }
    });
}

window.onload = function() {
    let page = getParameter("p");
    
    if (!page) {
        page = "home";
    }
    
    loadPage(page);
    setActiveMenu(page);
};