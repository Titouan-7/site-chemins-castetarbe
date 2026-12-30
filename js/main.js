/**

 * main.js — Script principal du site Les Sentiers du Village

 */



'use strict';



/* =============================================================

   1. MENU MOBILE

   ============================================================= */



const navToggle = document.getElementById('nav-toggle');

const nav       = document.getElementById('nav');



function toggleMenu() {

  const isOpen = nav.classList.toggle('nav--open');

  navToggle.classList.toggle('nav-toggle--open', isOpen);

  navToggle.setAttribute('aria-expanded', isOpen);

  navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');

}



navToggle.addEventListener('click', toggleMenu);



nav.querySelectorAll('.nav__link').forEach(function (link) {

  link.addEventListener('click', function () {

    nav.classList.remove('nav--open');

    navToggle.classList.remove('nav-toggle--open');

    navToggle.setAttribute('aria-expanded', 'false');

  });

});





/* =============================================================

   2. HEADER AU DÉFILEMENT

   ============================================================= */



const header = document.getElementById('header');



window.addEventListener('scroll', function () {

  header.classList.toggle('header--scrolled', window.scrollY > 60);

}, { passive: true });





/* =============================================================

   3. SCROLL REVEAL

   ============================================================= */



const revealElements = document.querySelectorAll('.reveal');



const revealObserver = new IntersectionObserver(

  function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        revealObserver.unobserve(entry.target);

      }

    });

  },

  {

    threshold: 0.15,

    rootMargin: '0px 0px -40px 0px'

  }

);



revealElements.forEach(function (el) {

  revealObserver.observe(el);

});





/* =============================================================

   4. LIGHTBOX

   ============================================================= */



var lightbox         = document.getElementById('lightbox');

var lightboxImg      = document.getElementById('lightbox-img');

var lightboxClose    = document.getElementById('lightbox-close');

var lightboxBackdrop = document.getElementById('lightbox-backdrop');



function openLightbox(src, alt, triggerEl) {

  if (window.A11y) {

    window.A11y.rememberLightboxTrigger(triggerEl || document.activeElement);

  }



  lightboxImg.src = src;

  lightboxImg.alt = alt || '';

  lightbox.classList.add('lightbox--open');

  lightbox.setAttribute('aria-hidden', 'false');

  document.body.style.overflow = 'hidden';

  lightboxClose.focus();

}



function closeLightbox() {

  lightbox.classList.remove('lightbox--open');

  lightbox.setAttribute('aria-hidden', 'true');

  lightboxImg.src = '';

  lightboxImg.alt = '';



  var trailModal = document.getElementById('trail-modal');

  var itineraryModal = document.getElementById('itinerary-modal');

  var modalOpen = (trailModal && trailModal.classList.contains('trail-modal--open')) ||

    (itineraryModal && itineraryModal.classList.contains('trail-modal--open'));



  if (!modalOpen) {

    document.body.style.overflow = '';

  }



  if (window.A11y) {

    window.A11y.restoreLightboxFocus();

  }

}



document.addEventListener('click', function (event) {

  var trigger = event.target.closest('[data-lightbox]');

  if (!trigger) return;



  event.preventDefault();

  event.stopPropagation();



  var img = trigger.querySelector('img');

  openLightbox(trigger.getAttribute('data-lightbox'), img ? img.alt : '', trigger);

});



if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);



document.addEventListener('keydown', function (event) {

  if (event.key === 'Escape' && lightbox && lightbox.classList.contains('lightbox--open')) {

    event.stopPropagation();

    closeLightbox();

    return;

  }



  if (lightbox && lightbox.classList.contains('lightbox--open') && window.A11y) {

    window.A11y.handleFocusTrap(event, lightbox.querySelector('.lightbox__dialog') || lightbox);

  }

});



/* Focus trap lightbox — le conteneur est la lightbox elle-même */

if (lightbox) {

  lightbox.addEventListener('keydown', function (event) {

    if (!lightbox.classList.contains('lightbox--open') || !window.A11y) return;

    window.A11y.handleFocusTrap(event, lightbox);

  });

}


