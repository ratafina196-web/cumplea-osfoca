    const openBtn = document.getElementById("openBtn");

    const intro = document.getElementById("intro");

    const letter = document.getElementById("letter");

    openBtn.addEventListener("click", () => {

    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";

        letter.classList.remove("hidden");

        window.scrollTo({
        top:0,
        behavior:"smooth"
        });

    }, 800);

    });

    const backBtn = document.getElementById("backBtn");

    backBtn.addEventListener("click", () => {

    letter.classList.add("hidden");

    intro.style.display = "flex";

    setTimeout(() => {

        intro.style.opacity = "1";

    }, 100);

});