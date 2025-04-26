
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        menuToggle.innerHTML = sidebar.classList.contains('active')
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 &&
            !sidebar.contains(e.target) &&
            e.target !== menuToggle) {
            sidebar.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

//flecha desplegable
document.querySelector(".dropdown-btn").addEventListener("click", function() {
    document.querySelector(".dropdown-content").classList.toggle("show");
});

window.addEventListener("click", function(event) {
    if (!event.target.matches(".dropdown-btn")) {
        let dropdowns = document.querySelectorAll(".dropdown-content");
        dropdowns.forEach(dropdown => dropdown.classList.remove("show"));
    }
});

function seleccionarOpcion(opcion) {
    document.getElementById("fixed-option").textContent = opcion;
}