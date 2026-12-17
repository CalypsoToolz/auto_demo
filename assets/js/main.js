(function () {
	'use strict';

	/* Мобильное меню */
	var navToggle = document.querySelector('.nav-toggle');
	var mobileNav = document.getElementById('mobile-nav');

	if (navToggle && mobileNav) {
		var setNavOpen = function (open) {
			navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
			mobileNav.hidden = !open;
			document.body.classList.toggle('nav-open', open);
		};

		navToggle.addEventListener('click', function () {
			setNavOpen(mobileNav.hidden);
		});

		mobileNav.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', function () {
				setNavOpen(false);
			});
		});

		document.addEventListener('keydown', function (event) {
			if ('Escape' === event.key && !mobileNav.hidden) {
				setNavOpen(false);
				navToggle.focus();
			}
		});

		window.addEventListener('resize', function () {
			if (window.innerWidth >= 1024 && !mobileNav.hidden) {
				setNavOpen(false);
			}
		});
	}

	/* Тень у шапки при прокрутке */
	var header = document.querySelector('.site-header');

	if (header) {
		var updateHeader = function () {
			header.classList.toggle('is-scrolled', window.scrollY > 8);
		};

		updateHeader();
		window.addEventListener('scroll', updateHeader, { passive: true });
	}

	/* Актуальный год в подвале */
	document.querySelectorAll('[data-year]').forEach(function (node) {
		node.textContent = String(new Date().getFullYear());
	});

	/* В FAQ открыт только один вопрос */
	var faqItems = document.querySelectorAll('.faq__item');

	faqItems.forEach(function (item) {
		item.addEventListener('toggle', function () {
			if (!item.open) {
				return;
			}

			faqItems.forEach(function (other) {
				if (other !== item) {
					other.open = false;
				}
			});
		});
	});
})();
