
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light mode";
        localStorage.setItem("theme", "dark");
    }
    else {
        themeBtn.textContent = "Dark mode";
        localStorage.setItem("theme", "light");
    }

});
