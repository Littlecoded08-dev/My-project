const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

themeToggle.addEventListener('click', function () {
  if (html.getAttribute('data-theme') === 'light') {
    html.setAttribute('data-theme', 'dark');
    themeIcon.className = 'fas fa-sun';
  } else {
    html.setAttribute('data-theme', 'light');
    themeIcon.className = 'fas fa-moon';
  }
});


const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', function () {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
  });
});


const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
  if (window.scrollY > 400) {
    backToTop.classList.add('show');
  } else {
    backToTop.classList.remove('show');
  }
});

backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {

    filterButtons.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var selected = btn.getAttribute('data-filter');

    projectCards.forEach(function (card) {
      var category = card.getAttribute('data-category');

      if (selected === 'all' || category === selected) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


var contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault(); 

  var nameInput    = document.getElementById('nameInput');
  var emailInput   = document.getElementById('emailInput');
  var subjectInput = document.getElementById('subjectInput');
  var messageInput = document.getElementById('messageInput');

  var nameError    = document.getElementById('nameError');
  var emailError   = document.getElementById('emailError');
  var subjectError = document.getElementById('subjectError');
  var messageError = document.getElementById('messageError');
  var formSuccess  = document.getElementById('formSuccess');

  var isValid = true;

  nameInput.classList.remove('invalid');
  emailInput.classList.remove('invalid');
  subjectInput.classList.remove('invalid');
  messageInput.classList.remove('invalid');
  nameError.classList.remove('show');
  emailError.classList.remove('show');
  subjectError.classList.remove('show');
  messageError.classList.remove('show');
  formSuccess.classList.remove('show');

  if (nameInput.value.trim() === '') {
    nameInput.classList.add('invalid');
    nameError.classList.add('show');
    isValid = false;
  }

  var emailVal = emailInput.value.trim();
  if (emailVal === '' || !emailVal.includes('@') || !emailVal.includes('.')) {
    emailInput.classList.add('invalid');
    emailError.classList.add('show');
    isValid = false;
  }

  if (subjectInput.value.trim() === '') {
    subjectInput.classList.add('invalid');
    subjectError.classList.add('show');
    isValid = false;
  }

  if (messageInput.value.trim().length < 10) {
    messageInput.classList.add('invalid');
    messageError.classList.add('show');
    isValid = false;
  }

  if (isValid) {
    formSuccess.classList.add('show');
    contactForm.reset();
  }
});