/* Optional effects, persisted on this browser. No external dependencies. */
(() => {
    // Show the logo only on the first visit in this browser tab.
    let firstVisit = true;
    try {
        firstVisit = sessionStorage.getItem("osmi-intro-v3") !== "1";
        sessionStorage.setItem("osmi-intro-v3", "1");
    } catch {
        firstVisit = document.body.classList.contains("home-page");
    }
    if (firstVisit && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const loader = document.createElement("div");
        loader.className = "visual-loader";
        loader.setAttribute("aria-hidden", "true");
        loader.innerHTML = '<img src="/images/logo.png" alt="">';
        document.body.append(loader);
        setTimeout(() => loader.remove(), 1100);
    }
    const viewer = document.getElementById("viewer");
    if (!viewer) return;
    const photos = [...document.querySelectorAll("#photoGallery .gallery button img")];
    let index = 0;
    const show = i => {
        index = (i + photos.length) % photos.length;
        const photo = document.getElementById("largePhoto");
        photo.src = photos[index].src; photo.alt = photos[index].alt;
        document.getElementById("viewer-count").textContent = (index+1) + " / " + photos.length;
    };
    window.viewPhoto = button => { show(photos.indexOf(button.querySelector("img"))); viewer.showModal(); };
    document.getElementById("viewer-prev").addEventListener("click",()=>show(index-1));
    document.getElementById("viewer-next").addEventListener("click",()=>show(index+1));
    document.getElementById("viewer-close").addEventListener("click",()=>viewer.close());
    viewer.addEventListener("keydown",e=>{ if(e.key==="ArrowLeft" || e.key==="ArrowRight") { e.preventDefault(); show(index+(e.key==="ArrowLeft"?-1:1)); } });
})();
