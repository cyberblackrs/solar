$(document).ready(function() {
    
    var header = $('header');
    function checkScroll() {
        if ($(window).scrollTop() > 0) {
            header.addClass('on-scroll').removeClass('no-scroll');
        } else {
            header.addClass('no-scroll').removeClass('on-scroll');
        }
    }
    checkScroll();
    $(window).scroll(function() {
        checkScroll();
    });

    //MENU
    var current = window.location.href;
    console.log(current);
    $('.menu-overlay nav .ulflex li a').each(function(){
        var $this = $(this);
        if($this.attr('href') == current){
            $this.addClass('active');
        }
    });
    $(".hamburger").click(function(event) {
        event.preventDefault();
        $(".menu-overlay").toggleClass("open");
        $(".hamburger-btn").toggleClass("open");
        $(".show-if-nav").toggleClass("open");
    });

    /*$(".menu-overlay nav ul li a").click(function(event) {
        event.preventDefault();
        $(".menu-overlay").toggleClass("open");
        $(".hamburger-btn").toggleClass("open");
        $(".show-if-nav").toggleClass("open");
    });*/

    var swiperProjetos = new Swiper(".swiperProjetos", {
        slidesPerView: 1,
        spaceBetween: 40,
        loop: false,
        speed: 1000,
        navigation: {
            nextEl: ".swiper-projetos-next",
            prevEl: ".swiper-projetos-prev",
        },
        breakpoints: {
            1600: {
                spaceBetween: 160,
                slidesPerView: 2,
            },
            900: {
                spaceBetween: 120,
                slidesPerView: 2,
            }
        }
    });

    //FAQ
    $('.faq .faq-component .faq-accordion:first-child').addClass('active');
    $('.faq .faq-component .faq-accordion:first-child .faq-answer').addClass('active');
    $('.faq-accordion').click(function(){
        $(this).toggleClass('active');
        
        var $faqAnswer = $(this).find(".faq-answer");
        var maxHeight = $faqAnswer.hasClass("active") ? 0 : $faqAnswer.prop("scrollHeight");

        $faqAnswer.css("max-height", maxHeight + "px");
        $faqAnswer.toggleClass("active");
    });

    //ESG
    $('.esg .itens .item:first-child').addClass('active');
    $('.esg .image-wrapper img:first-child').addClass('active');

    $('.esg .itens .item').on('mouseenter click', function() {
        var itemId = $(this).attr('id');
        
        // Remove a classe active de todos os itens e imagens
        $('.esg .itens .item, .image-wrapper img').removeClass('active');
        
        // Adiciona a classe active ao item e à imagem correspondente
        $(this).addClass('active');
        $('#'+ itemId + '-img').addClass('active');
    });

    //COUNTER
    $('.counter').counterUp({
        delay: 10,
        time: 6000
    });

    //MASK
    $('input#f-telefone').mask('(00) 0000-0000');
    $('input#f-whatsapp').mask('(00) 00000-0000');
});