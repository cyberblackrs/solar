/*$(document).ready(function () {
    var counter = $(".pre-counter");
    var spancounter = $(".span-counter");
    var progress = 0;

    counter.css("visibility", "visible");
    counter.css("opacity", "1");
    spancounter.css("visibility", "visible");
    spancounter.css("opacity", "1");

    var interval = setInterval(function () {
        progress++;
        counter.text(progress);

        if (progress === 100) {
            //$('.hero .back-video').addClass('active');
            //$('.hero .black-background-hero').addClass('active');

            clearInterval(interval);
            $("#ctn-preloader").addClass("loaded");
            
            $("#preloader").delay(800).queue(function () {
                AOS.init();
                $(this).remove();
            });
        }
    }, 20);
});*/

function loader() {
    $(window).on("load", function () {
        $("#ctn-preloader").addClass("loaded"),
            $("#ctn-preloader").hasClass("loaded") &&
                $("#preloader")
                    .delay(800)
                    .queue(function () {
                        AOS.init({ once: true, offset: 60 });
                        $(this).remove();
                    });
    });
}
loader();
