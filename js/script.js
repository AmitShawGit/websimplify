document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     STICKY HEADER — shrink + shadow on scroll
     ========================================================= */
  var header = document.getElementById('site-header');
  function handleHeaderScroll(){
    if (window.scrollY > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  handleHeaderScroll();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  /* Close mobile nav when a link is clicked */
  var navLinks = document.querySelectorAll('#mainNav .nav-link, #mainNav .btn');
  var mainNav = document.getElementById('mainNav');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (mainNav.classList.contains('show')) {
        var collapse = bootstrap.Collapse.getOrCreateInstance(mainNav);
        collapse.hide();
      }
    });
  });

  /* =========================================================
     BEFORE / AFTER TRANSFORMATION SLIDER
     ========================================================= */
  var slider = document.getElementById('transformSlider');
  var handle = document.getElementById('transformHandle');
  var afterImg = document.getElementById('transformAfter');

  function setSliderPosition(percentage) {
    percentage = Math.max(4, Math.min(96, percentage));
    afterImg.style.clipPath = 'inset(0 0 0 ' + percentage + '%)';
    handle.style.left = percentage + '%';
  }

  function getPercentFromEvent(clientX) {
    var rect = slider.getBoundingClientRect();
    var x = clientX - rect.left;
    return (x / rect.width) * 100;
  }

  var isDragging = false;

  function startDrag(e) {
    isDragging = true;
    slider.style.cursor = 'ew-resize';
  }
  function stopDrag() {
    isDragging = false;
  }
  function onDrag(e) {
    if (!isDragging) return;
    var clientX = e.touches ? e.touches[0].clientX : e.clientX;
    setSliderPosition(getPercentFromEvent(clientX));
  }

  if (slider && handle && afterImg) {
    handle.addEventListener('mousedown', startDrag);
    handle.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('touchmove', onDrag, { passive: true });

    /* Also allow clicking anywhere on the slider to jump */
    slider.addEventListener('click', function (e) {
      setSliderPosition(getPercentFromEvent(e.clientX));
    });

    /* Gentle auto-demo on load so users notice it's interactive */
    var demoPlayed = sessionStorage.getItem('bloomSliderDemoPlayed');
    if (!demoPlayed) {
      setTimeout(function () {
        setSliderPosition(65);
        setTimeout(function () { setSliderPosition(50); }, 550);
      }, 900);
      sessionStorage.setItem('bloomSliderDemoPlayed', 'true');
    }
  }

  /* =========================================================
     HERO STAT COUNTERS — animate when visible
     ========================================================= */
  var counters = document.querySelectorAll('[data-count]');
  var countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    counters.forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var isDecimal = el.getAttribute('data-decimal') === 'true';
      var duration = 1400;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = target * eased;
        el.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = isDecimal ? target.toFixed(1) : target;
        }
      }
      requestAnimationFrame(step);
    });
  }

  var heroStatsEl = document.querySelector('.hero-stats');
  if (heroStatsEl && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.disconnect();
        }
      });
    }, { threshold: 0.4 });
    statsObserver.observe(heroStatsEl);
  } else {
    animateCounters();
  }

  /* =========================================================
     SCROLL REVEAL ANIMATIONS
     ========================================================= */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var delay = entry.target.getAttribute('data-reveal-delay') || 0;
          setTimeout(function () {
            entry.target.classList.add('revealed');
          }, parseInt(delay, 10));
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* =========================================================
     PRICING CURRENCY TOGGLE (INR / USD)
     ========================================================= */
  var currencyButtons = document.querySelectorAll('.currency-btn');
  var inrEls = document.querySelectorAll('.price-inr');
  var usdEls = document.querySelectorAll('.price-usd');

  currencyButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currencyButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var currency = btn.getAttribute('data-currency');
      if (currency === 'usd') {
        inrEls.forEach(function (el) { el.classList.add('d-none'); });
        usdEls.forEach(function (el) { el.classList.remove('d-none'); });
      } else {
        usdEls.forEach(function (el) { el.classList.add('d-none'); });
        inrEls.forEach(function (el) { el.classList.remove('d-none'); });
      }
    });
  });

  /* =========================================================
     CONTACT FORM — client-side validation + friendly success state
     ========================================================= */
  var contactForm = document.getElementById('contactForm');
  var formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        return;
      }

      contactForm.classList.add('was-validated');
      formSuccess.classList.remove('d-none');
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      /*
        WORDPRESS NOTE:
        When converting this into WordPress, replace this block with your
        form handler of choice (Contact Form 7, WPForms, Gravity Forms, or a
        custom REST endpoint) so submissions are actually emailed/stored.
      */
      contactForm.reset();
      contactForm.classList.remove('was-validated');
    });
  }

  /* Newsletter form — simple friendly confirmation */
  var newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = newsletterForm.querySelector('input');
      if (input.value) {
        input.value = '';
        input.placeholder = 'Subscribed! Thank you.';
        setTimeout(function () { input.placeholder = 'Your email'; }, 3000);
      }
    });
  }

  /* =========================================================
     BACK TO TOP BUTTON
     ========================================================= */
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }



  /* =========================================================
     FOOTER YEAR
     ========================================================= */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

});




const SUPABASE_URL = "https://hoaplwwwdxtlsqbgfmyo.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_3Nwq6wXGGJduSkSsz-aw8Q_aWydP-VV";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get values from HTML form
    const name = document.getElementById("name").value.trim();
    const business = document.getElementById("business").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (!name || !email) {
        alert("Please enter your name and email.");
        return;
    }

    // Disable button while submitting
    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.innerHTML = "Sending...";

    try {

        const { data, error } = await supabaseClient
            .from("userContact")
            .insert([
                {
                    name: name,
                    business: business,
                    email: email,
                    phone: phone,
                    service: service,
                    message: message
                }
            ])
            .select();

        if (error) {
            throw error;
        }

        // Success
        formSuccess.classList.remove("d-none");

        contactForm.reset();

        submitButton.disabled = false;
        submitButton.innerHTML =
            '<i class="bi bi-send-fill"></i> Send Message';

        console.log("Submitted:", data);

    } catch (error) {

        console.error("Supabase error:", error);

        alert("Something went wrong. Please try again.");

        submitButton.disabled = false;
        submitButton.innerHTML =
            '<i class="bi bi-send-fill"></i> Send Message';
    }
});