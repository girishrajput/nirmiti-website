jQuery(function ($) {
    'use strict';

    // Mean Menu
    if ($.fn.meanmenu) {
        $('.mean-menu').meanmenu({
            meanScreenWidth: '991',
            meanMenuOpen: '<span></span><span></span><span></span>'
        });
    }

    // Menu Shrink
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 150) {
            $('.main-nav').addClass('menu-shrink');
        } else {
            $('.main-nav').removeClass('menu-shrink');
        }
    });

    // Banner Slider
    if ($('.banner-slider').length && $.fn.owlCarousel) {
        $('.banner-slider').owlCarousel({
            items: 1,
            loop: true,
            margin: 0,
            nav: true,
            dots: false,
            smartSpeed: 900,
            autoplay: true,
            autoplayTimeout: 5500,
            autoplayHoverPause: true,
            navText: [
                "<i class='bx bx-chevron-left' aria-hidden='true'></i>",
                "<i class='bx bx-chevron-right' aria-hidden='true'></i>"
            ]
        });
    }

    // WOW Animations
    if (typeof WOW === 'function') {
        new WOW().init();
    }

    // Odometer Counters
    if ($('.odometer').length && $.fn.appear) {
        $('.odometer').appear(function () {
            $('.odometer').each(function () {
                var countNumber = $(this).attr('data-count');
                if (countNumber) {
                    $(this).html(countNumber);
                }
            });
        });
    }

    // Review Slider
    if ($('.review-slider').length && $.fn.owlCarousel) {
        $('.review-slider').owlCarousel({
            items: 1,
            loop: true,
            margin: 15,
            nav: false,
            dots: true,
            smartSpeed: 900,
            autoplay: true,
            autoplayTimeout: 4500,
            autoplayHoverPause: true
        });
    }

    // Review Slider Two
    if ($('.review-slider-two').length && $.fn.owlCarousel) {
        $('.review-slider-two').owlCarousel({
            loop: true,
            margin: 20,
            nav: false,
            dots: true,
            smartSpeed: 900,
            autoplay: true,
            autoplayTimeout: 4500,
            autoplayHoverPause: true,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 2 }
            }
        });
    }

    // Technology Logo Carousel
    if ($('.tech-slider').length && $.fn.owlCarousel) {
        $('.tech-slider').owlCarousel({
            loop: true,
            margin: 20,
            nav: false,
            dots: false,
            smartSpeed: 800,
            autoplay: true,
            autoplayTimeout: 2500,
            autoplayHoverPause: true,
            responsive: {
                0: { items: 2 },
                576: { items: 3 },
                768: { items: 4 },
                992: { items: 6 }
            }
        });
    }

    // Partner Logo Carousel
    if ($('.partner-slider').length && $.fn.owlCarousel) {
        $('.partner-slider').owlCarousel({
            loop: true,
            margin: 24,
            nav: false,
            dots: false,
            smartSpeed: 800,
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            responsive: {
                0: { items: 2 },
                576: { items: 3 },
                768: { items: 4 },
                992: { items: 6 }
            }
        });
    }

    // Modal Video
    if ($('.js-modal-btn').length && $.fn.modalVideo) {
        $('.js-modal-btn').modalVideo();
    }

    // Isotope Portfolio Grid
    if ($('.portfolio-active').length && $.fn.isotope) {
        var $grid = $('.portfolio-active').isotope({
            itemSelector: '.grid-item',
            percentPosition: true,
            masonry: {
                columnWidth: '.grid-item'
            }
        });

        $(window).on('load', function () {
            $grid.isotope('layout');
        });

        $('.portfolio-menu').on('click', 'li', function (event) {
            event.preventDefault();
            var filterValue = $(this).attr('data-filter');
            $grid.isotope({ filter: filterValue });
            $(this).siblings('.active').removeClass('active');
            $(this).addClass('active');
        });
    }

    // Accordion
    if ($('.accordion').length) {
        $('.accordion > li:eq(0) .faq-head').addClass('active').next().slideDown();
        $('.accordion .faq-head').on('click', function (e) {
            e.preventDefault();
            var dropDown = $(this).closest('li').find('.faq-content');
            $(this).closest('.accordion').find('.faq-content').not(dropDown).slideUp(300);
            if ($(this).hasClass('active')) {
                $(this).removeClass('active');
            } else {
                $(this).closest('.accordion').find('.faq-head.active').removeClass('active');
                $(this).addClass('active');
            }
            dropDown.stop(false, true).slideToggle(300);
        });
    }

    // Go Top
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 500) {
            $('.go-top').addClass('active');
        } else {
            $('.go-top').removeClass('active');
        }
    });

    $('.go-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });

    // Loader (guarantee hide even if window load already fired)
    function hideLoader() {
        $('.loader').fadeOut(350);
    }
    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        $(window).on('load', hideLoader);
        setTimeout(hideLoader, 1200);
    }

    // Newsletter Form (Clean client-side validation & feedback)
    $('.newsletter-form').on('submit', function (event) {
        event.preventDefault();
        var $form = $(this);
        var emailInput = $form.find('input[type="email"]');
        var email = $.trim(emailInput.val() || '');
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var $feedback = $('#validator-newsletter');

        if (!emailPattern.test(email)) {
            $form.addClass('animated shake');
            setTimeout(function () {
                $form.removeClass('animated shake');
            }, 800);
            $feedback.removeClass('validation-success hide').addClass('validation-danger').text('Please enter a valid email address.');
            return;
        }

        $form[0].reset();
        $feedback.removeClass('validation-danger hide').addClass('validation-success').text('Thank you for subscribing! Our team will keep you updated.');
        setTimeout(function () {
            $feedback.addClass('hide');
        }, 5000);
    });
});
