// para el smooth scroll se usa el codigo presentado en clases
$(document).ready(function(){
    // Smooth Scroll
    $("a").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            $('html, body').animate({
                scrollTop: $(hash).offset().top
            }, 800, function(){
                window.location.hash = hash;
            });
        }
    });
    // Tooltips 
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

    // Popovers
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
    const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))

    // Evento para el botón enviar
    $('#enviarCorreo').click(function(event){
        event.preventDefault(); // Evita que la página se recargue al hacer clic
        alert("¡Tu mensaje fue enviado con éxito! Te responderemos a la brevedad");
    });
});