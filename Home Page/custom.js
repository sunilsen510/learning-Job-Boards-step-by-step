/* --------------------------------------
	CUSTOM FUNCTION WRITE HERE
-------------------------------------- */
(function ($) {
	"use strict";
	// ********* Partners Logo Slider *************//
	$(".ptop-slide").owlCarousel({
		loop: true,
		autoplay: false,
		nav: false,
		dots: false,
		margin: 150,
		slideTransition: 'linear',
    	autoplaySpeed: 6000,
    	smartSpeed: 6000,
		responsive:{
	        0:{
	            items:3,
				margin: 20
	        },
	        600:{
	            items:4,
				margin: 20
	        },
	        1000:{
	            items:5,
				margin: 50
	        },
	        1299:{
	            items:6,
				margin: 50
	        },
			1599:{
	            items:7
	        }
	    }
	});
	jQuery('.ptop-slide').trigger('play.owl.autoplay',[500]);
    function setSpeed(){
        jQuery('.ptop-slide').trigger('play.owl.autoplay',[6000]);
    }
    setTimeout(setSpeed, 500);
	// ********* Company Logo Slider *************//
	$(".clogo-slide").owlCarousel({
		loop: true,
		autoplay: true,
		nav: false,
		dots: false,
		margin: 50,
		autoplaySpeed:2000,
		autoplayHoverPause: true,
		responsive:{
	        0:{
	            items:2
	        },
	        600:{
	            items:3
	        },
	        1000:{
	            items:4
	        },
	        1299:{
	            items:5
	        }
	    }
	});
	// ********* Testimonial Slider *************//
	$(".testimonial_slide").owlCarousel({
		loop: true,
		center: true,
		autoplay: true,
		nav: true,
		dots: false,
		margin: 0,
		autoplaySpeed:2000,
		autoplayHoverPause: true,
		items: 1,
		touchDrag: false,
        mouseDrag: false,
		navText: [
	        '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="16" viewBox="0 0 9 16" fill="none"><g clip-path="url(#clip0_137_5)"><path d="M8 1L1.01983 8L8 15" stroke="#00AF74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_137_5"><rect width="9" height="16" fill="white" transform="matrix(-1 0 0 -1 9 16)"/></clipPath></defs></svg>',
	        '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M1 15L7.98017 8L1 1" stroke="#00AF74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	    ],
	});
	// ********* Office Photos Slider *************//
	$(".office-photos").owlCarousel({
		loop: true,
		center: true,
		autoplay: false,
		nav: true,
		dots: false,
		margin: 30,
		autoplaySpeed:2000,
		autoplayHoverPause: true,
		touchDrag: false,
        mouseDrag: false,
		navText: [
	        '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="16" viewBox="0 0 9 16" fill="none"><g clip-path="url(#clip0_137_5)"><path d="M8 1L1.01983 8L8 15" stroke="#00AF74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="clip0_137_5"><rect width="9" height="16" fill="white" transform="matrix(-1 0 0 -1 9 16)"/></clipPath></defs></svg>',
	        '<svg xmlns="http://www.w3.org/2000/svg" width="9" height="16" viewBox="0 0 9 16" fill="none"><path d="M1 15L7.98017 8L1 1" stroke="#00AF74" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
	    ],
		responsive:{
	        0:{
	            items:1
	        },
	        600:{
	            items:2
	        },
	        1000:{
	            items:2
	        },
	        1299:{
	            items:3
	        }
	    }
	});
	// ********* Mobile Menu Open/Close *************//
	$("body").on("click", ".humberger", function(){
		$("body").addClass("menu-open");
	});
	$("body").on("click", ".mobile-cbtn,.mmenu-overlay", function(){
		$("body").removeClass("menu-open");
	});
	// ********* Sidebar Open/Close *************//
	$("body").on("click", ".filter_mobile>span", function(){
		$("body").addClass("sidebar-open");
	});
	$("body").on("click", ".mobile-sbtn,.sidebar-overlay", function(){
		$("body").removeClass("sidebar-open");
	});
	// ********* Dropdown Menu Open/Close In Mobile *************//
	$("body").on("click", ".has-dropdown>.nav-link", function(){
		$(".theme-dropdown").slideToggle('300');
	});
	// ********* Comment Box Open/Close *************//
	$("body").on("click", ".comment-reply-link", function(){
		$(this).parents(".comment-box").addClass("rform-active");
	});
	$("body").on("click", ".reply-cancel", function(){
		$(this).parents(".comment-box").removeClass("rform-active");
	});
})(this.jQuery);

// ********* Input Type File *************//
function displayFileName() {
	const input = document.getElementById('cv-file');
	const fileName = document.getElementById('file-name');
	if (input.files.length > 0) {
	  	fileName.textContent = input.files[0].name;
	} else {
	  	fileName.textContent = '';
	}
}
