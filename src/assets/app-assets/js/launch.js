  
            
            $curtainopen = false;

            $(window).on("load", function () {
                $(this).blur();

                if ($curtainopen == false) {
                    $(this).stop().animate({ top: '0px' }, { queue: false, duration: 350, easing: 'easeOutBounce' });
                    $(".leftcurtain").stop().animate({ width: '0px' }, 6000);
                    $(".rightcurtain").stop().animate({ width: '0px' }, 6000);
                    $curtainopen = true;
                } else {
                    $(this).stop().animate({ top: '-40px' }, { queue: false, duration: 350, easing: 'easeOutBounce' });
                    $(".leftcurtain").stop().animate({ width: '50%' }, 6000);
                    $(".rightcurtain").stop().animate({ width: '51%' }, 6000);
                    $curtainopen = false;
                }
                return false;
            });

            $('#confetti').delay(10000).fadeOut('slow');
            $('.main-slider').delay(500).fireworks();

            // Smooth Scroll
            var direction = true;
            var scrollTime = 5000;
            var delay = 8000;
            var direction = true;
            function scrollPage() {

                debugger;

                $("html, body").animate({
                    scrollTop: direction ? $(document).height() : 0
                }, {
                    duration: scrollTime,
                    easing: "linear",
                    loop: false
                });
            }
            
       

        