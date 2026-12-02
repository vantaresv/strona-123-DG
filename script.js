// Proste rozwijanie menu na telefonie.
var menuButton = document.getElementById("menuButton");
var navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.setAttribute("aria-expanded", "false");
    }
});

// Po wybraniu pozycji menu na telefonie menu zostaje zamknięte.
var menuLinks = navigation.querySelectorAll("a");

for (var i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
}
