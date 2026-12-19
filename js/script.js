(function($) {	
	"use strict";	
	
	//1.Hide Loading Box (Preloader)
	function handlePreloader() {
		if($('.preloader').length){
			$('.preloader').delay(200).fadeOut(500);
		}
	}	
	
	//6.Scroll to a Specific Div
	if($('.scroll-to-target').length){
		$(".scroll-to-target").click('click', function() {
			var target = $(this).attr('data-target');
		   // animate
		   $('html, body').animate({
			   scrollTop: $(target).offset().top
			 }, 1000);
	
		});
	}

	//20.Client-Side Demo Form Handling (Appointment, Contact & Blog Comment)
	$('form.contact-form, .contact-form form, #contact_form').on('submit', function(e) {
		e.preventDefault();
		var $form = $(this);
		if ($.fn.validate && !$form.valid()) {
			return;
		}
		var senderName = $.trim($form.find('input[name="Name"], input[name="name"], input[name="form_name"]').val()) || 'Guest';
		var isComment = $form.attr('id') === 'contact_form';
		var successMsg = isComment
			? 'Thank you, ' + senderName + '! Your comment has been submitted (Demo Mode).'
			: 'Thank you, ' + senderName + '! Your request has been received (Demo Mode).';

		$form.find('.demo-form-result').remove();
		var $result = $('<div class="demo-form-result alert alert-success" role="alert" style="margin-top:15px;"></div>').text(successMsg);
		$form.append($result);
		$form[0].reset();
		setTimeout(function() {
			$result.fadeOut('slow', function() { $(this).remove(); });
		}, 6000);
	});

	//22.Blog Search Demo Handler
	$('.blog-search-form').on('submit', function(e) {
		e.preventDefault();
		var query = $.trim($(this).find('input[name="search"]').val());
		var $box = $(this).closest('.search-box');
		$box.find('.demo-search-result').remove();
		if (query) {
			var $note = $('<div class="demo-search-result alert alert-info" style="margin-top:10px;padding:8px 12px;font-size:13px;"></div>')
				.text('Showing results for: "' + query + '" (Demo Mode)');
			$box.append($note);
		}
	});

	//26.Date picker
	function datepicker () {
	    if ($('#datepicker').length) {
	        $('#datepicker').datepicker();
	    };
	}

	//27.Select menu 
	function selectDropdown() {
	    if ($(".selectmenu").length) {
	        $(".selectmenu").selectmenu();

	        var changeSelectMenu = function(event, item) {
	            $(this).trigger('change', item);
	        };
	        $(".selectmenu").selectmenu({ change: changeSelectMenu });
	    };
	}	
	
	//28.Elements Animation
	if($('.wow').length){
		var wow = new WOW(
		  {
			boxClass:     'wow',      // animated element css class (default is wow)
			animateClass: 'animated', // animation css class (default is animated)
			offset:       0,          // distance to the element when triggering the animation (default is 0)
			mobile:       false,       // trigger animations on mobile devices (default is true)
			live:         true       // act on asynchronously loaded content (default is true)
		  }
		);
		wow.init();
	}

	// Hero Slider
	$('.hero-slider').slick({
		slidesToShow: 1,
		autoplay: true,
		autoplaySpeed: 5000,
		infinite: true,
		speed: 300,
		dots: true,
		arrows: true,
		fade: true,
		responsive: [
			{
				breakpoint: 600,
				settings: {
					arrows: false
				}
			}
		]
	});
	// Item Slider
	$('.items-container').slick({
		infinite: true,
		arrows: true,
		autoplay: true,
		slidesToShow: 3,
		slidesToScroll: 1,
		responsive: [
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2,
					arrows: false
				}
			},
			{
				breakpoint: 525,
				settings: {
					slidesToShow: 1,
					arrows: false
				}
			}
		]
	});
	// Testimonial Slider
	$('.testimonial-carousel').slick({
		infinite: true,
		arrows: false,
		autoplay: true,
		slidesToShow: 2,
		dots: true,
		slidesToScroll: 2,
		responsive: [
			{
				breakpoint: 991,
				settings: {
					slidesToShow: 2
				}
			},
			{
				breakpoint: 525,
				settings: {
					slidesToShow: 1
				}
			}
		]
	});
	
	// FancyBox Video
	$('[data-fancybox]').fancybox({
		youtube: {
			controls: 0,
			showinfo: 0
		},
		vimeo: {
			color: 'f00'
		}
	});

/* ========================When document is loaded, do===================== */
	$(window).on('load', function() {
		// add your functions
		(function ($) {
			handlePreloader();
			datepicker();
		})(jQuery);
	});


})(window.jQuery);