$(document).ready(function () {

    const images = [
        "./img/slide1.jpg",
        "./img/slide2.jpg",
        "./img/slide3.jpg"
    ];

    let current = 0;

    setInterval(function () {
        current = (current + 1) % images.length;

        $(".hero").fadeOut(800, function () {
            $(this)
                .css("background-image", "url(" + images[current] + ")")
                .fadeIn(800);
        });

    }, 3300);

});