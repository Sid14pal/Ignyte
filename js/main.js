/**
 * IGNYTE LUXURY HERO SECTION - JAVASCRIPT LOGIC
 * Handles hover dropdown behavior, interactive search overlay modal, and mobile responsiveness.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const searchTriggerBtn = document.getElementById('ignyteSearchTrigger');
  const searchOverlay = document.getElementById('ignyteSearchOverlay');
  const searchCloseBtn = document.getElementById('ignyteSearchClose');
  const searchInputField = document.getElementById('ignyteSearchInput');
  const mobileToggleBtn = document.getElementById('ignyteMobileToggle');
  const navMenuWrapper = document.getElementById('ignyteNavMenuWrapper');
  const dropdownNavItem = document.getElementById('ignyteTreatmentsNav');

  // --------------------------------------------------------------------------
  // SEARCH OVERLAY MODAL TOGGLE
  // --------------------------------------------------------------------------
  function openSearchOverlay() {
    if (searchOverlay) {
      searchOverlay.classList.add('is-active');
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        if (searchInputField) searchInputField.focus();
      }, 100);
    }
  }

  function closeSearchOverlay() {
    if (searchOverlay) {
      searchOverlay.classList.remove('is-active');
      document.body.style.overflow = '';
    }
  }

  if (searchTriggerBtn) {
    searchTriggerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openSearchOverlay();
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeSearchOverlay();
    });
  }

  // Close search on backdrop click
  if (searchOverlay) {
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) {
        closeSearchOverlay();
      }
    });
  }

  // Close search overlay on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('is-active')) {
      closeSearchOverlay();
    }
  });

  // Tag click populates search bar
  const tagItems = document.querySelectorAll('.ignyte-tag-item');
  tagItems.forEach((tag) => {
    tag.addEventListener('click', () => {
      if (searchInputField) {
        searchInputField.value = tag.getAttribute('data-tag') || tag.textContent.trim();
        searchInputField.focus();
      }
    });
  });

  // --------------------------------------------------------------------------
  // MOBILE NAVIGATION & DROPDOWN TOGGLE
  // --------------------------------------------------------------------------
  // Create or retrieve mobile backdrop element
  let navBackdrop = document.querySelector('.ignyte-nav-backdrop');
  if (!navBackdrop) {
    navBackdrop = document.createElement('div');
    navBackdrop.className = 'ignyte-nav-backdrop';
    document.body.appendChild(navBackdrop);
  }

  function closeMobileNav() {
    if (navMenuWrapper && navMenuWrapper.classList.contains('is-open')) {
      navMenuWrapper.classList.remove('is-open');
      if (mobileToggleBtn) {
        mobileToggleBtn.innerHTML = '<i class="bi bi-list"></i>';
      }
      if (navBackdrop) {
        navBackdrop.classList.remove('is-active');
      }
      document.body.classList.remove('ignyte-nav-open');

      // Reset any active dropdown states
      const activeDropdowns = navMenuWrapper.querySelectorAll('.ignyte-nav-item.active-mobile, .ignyte-nav-item.is-open');
      activeDropdowns.forEach((item) => {
        item.classList.remove('active-mobile', 'is-open');
        const link = item.querySelector('.ignyte-nav-link');
        if (link) link.setAttribute('aria-expanded', 'false');
      });
    }
  }

  function openMobileNav() {
    if (navMenuWrapper) {
      navMenuWrapper.classList.add('is-open');
      if (mobileToggleBtn) {
        mobileToggleBtn.innerHTML = '<i class="bi bi-x-lg"></i>';
      }
      if (navBackdrop) {
        navBackdrop.classList.add('is-active');
      }
      document.body.classList.add('ignyte-nav-open');
    }
  }

  if (mobileToggleBtn && navMenuWrapper) {
    mobileToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navMenuWrapper.classList.contains('is-open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close when clicking on backdrop
    if (navBackdrop) {
      navBackdrop.addEventListener('click', closeMobileNav);
    }

    // Close when clicking outside anywhere on document
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 991 && navMenuWrapper.classList.contains('is-open')) {
        if (!navMenuWrapper.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
          closeMobileNav();
        }
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenuWrapper.classList.contains('is-open')) {
        closeMobileNav();
      }
    });

    // Close when clicking nav links
    const navLinks = navMenuWrapper.querySelectorAll('.ignyte-nav-link:not([aria-expanded]), .ignyte-dropdown-item');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 991) {
          closeMobileNav();
        }
      });
    });
  }

  // Mobile toggle for treatments dropdown
  const dropdownNavItems = document.querySelectorAll('.ignyte-nav-item');
  dropdownNavItems.forEach((item) => {
    const panel = item.querySelector('.ignyte-dropdown-panel');
    const triggerLink = item.querySelector('.ignyte-nav-link');

    if (panel && triggerLink) {
      triggerLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 991) {
          e.preventDefault();
          e.stopPropagation();
          const isCurrentlyActive = item.classList.contains('active-mobile');

          // Close any other open dropdowns
          dropdownNavItems.forEach((other) => {
            if (other !== item) {
              other.classList.remove('active-mobile', 'is-open');
              const otherLink = other.querySelector('.ignyte-nav-link');
              if (otherLink) otherLink.setAttribute('aria-expanded', 'false');
            }
          });

          if (isCurrentlyActive) {
            item.classList.remove('active-mobile', 'is-open');
            triggerLink.setAttribute('aria-expanded', 'false');
          } else {
            item.classList.add('active-mobile', 'is-open');
            triggerLink.setAttribute('aria-expanded', 'true');
          }
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // SCROLL & LOAD PROGRESS BAR & NUMBER COUNTER ANIMATION
  // --------------------------------------------------------------------------
  const metricItems = document.querySelectorAll('.ignyte-metric-item');

  function animateMetric(item) {
    // Add entrance class for CSS fade/slide
    item.classList.add('is-visible');

    const fillBar = item.querySelector('.ignyte-progress-bar-fill');
    const percentText = item.querySelector('.ignyte-metric-percent-text');

    if (fillBar) {
      const targetVal = parseFloat(fillBar.getAttribute('data-target')) || 0;
      fillBar.style.width = targetVal + '%';
    }

    if (percentText) {
      const targetVal = parseInt(percentText.getAttribute('data-target'), 10) || 0;
      const duration = 1500; // Animation duration in ms
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);

        // Easing curve (easeOutCubic) for smooth animation
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(easeOut * targetVal);

        percentText.textContent = currentCount + ' %';

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          percentText.textContent = targetVal + ' %';
        }
      }

      requestAnimationFrame(step);
    }
  }

  if (metricItems.length > 0) {
    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        threshold: 0.2
      };

      const metricsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateMetric(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      metricItems.forEach((item) => {
        metricsObserver.observe(item);
      });
    } else {
      // Fallback for older browsers
      metricItems.forEach((item) => animateMetric(item));
    }
  }

  // --------------------------------------------------------------------------
  // TESTIMONIALS SLIDER: DRAGGABLE CARDS, DRAGGABLE THUMB & LOOP SLIDE
  // --------------------------------------------------------------------------
  const testiTrack = document.getElementById('ignyteTestiSliderTrack');
  const scrollThumb = document.getElementById('ignyteTestiScrollThumb');
  const scrollTrackBar = document.getElementById('ignyteTestiScrollTrack');

  if (testiTrack && scrollThumb && scrollTrackBar) {
    let isTrackDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let isThumbDragging = false;
    let slideTimer = null;
    const SLIDE_DELAY = 3000; // 3 seconds delay between slides

    // Real-time progress bar thumb positioning
    function updateScrollThumbPosition() {
      const maxScrollLeft = testiTrack.scrollWidth - testiTrack.clientWidth;
      if (maxScrollLeft > 0) {
        const scrollRatio = Math.min(Math.max(testiTrack.scrollLeft / maxScrollLeft, 0), 1);
        const thumbWidthPercent = 38;
        const maxTranslate = 100 - thumbWidthPercent;
        scrollThumb.style.left = (scrollRatio * maxTranslate) + '%';
      }
    }

    testiTrack.addEventListener('scroll', updateScrollThumbPosition);
    window.addEventListener('resize', updateScrollThumbPosition);
    updateScrollThumbPosition();

    // --------------------------------------------------
    // 1. CARDS TRACK DRAG TO SCROLL (Mouse Drag & Touch Swipe)
    // --------------------------------------------------
    testiTrack.addEventListener('mousedown', (e) => {
      if (e.target.closest('.ignyte-video-play-btn') || e.target.closest('.ignyte-video-action-btn')) return;
      isTrackDragging = true;
      testiTrack.classList.add('is-dragging');
      startX = e.pageX - testiTrack.offsetLeft;
      startScrollLeft = testiTrack.scrollLeft;
      stopSlideLoop();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isTrackDragging) return;
      e.preventDefault();
      const x = e.pageX - testiTrack.offsetLeft;
      const walk = (x - startX) * 1.5;
      testiTrack.scrollLeft = startScrollLeft - walk;
    });

    window.addEventListener('mouseup', () => {
      if (isTrackDragging) {
        isTrackDragging = false;
        testiTrack.classList.remove('is-dragging');
        setTimeout(startSlideLoop, 3000);
      }
    });

    // --------------------------------------------------
    // 2. BOTTOM CONTROLLER THUMB DRAG & TRACK CLICK
    // --------------------------------------------------
    function scrollToRatio(ratio) {
      const maxScrollLeft = testiTrack.scrollWidth - testiTrack.clientWidth;
      const targetLeft = Math.min(Math.max(ratio * maxScrollLeft, 0), maxScrollLeft);
      testiTrack.scrollLeft = targetLeft;
    }

    scrollTrackBar.addEventListener('click', (e) => {
      if (isThumbDragging) return;
      const rect = scrollTrackBar.getBoundingClientRect();
      const clickRatio = (e.clientX - rect.left) / rect.width;
      scrollToRatio(clickRatio);
    });

    scrollThumb.addEventListener('mousedown', (e) => {
      e.stopPropagation();
      isThumbDragging = true;
      scrollThumb.classList.add('is-dragging');
      stopSlideLoop();
    });

    window.addEventListener('mousemove', (e) => {
      if (!isThumbDragging) return;
      e.preventDefault();
      const rect = scrollTrackBar.getBoundingClientRect();
      let mouseRatio = (e.clientX - rect.left) / rect.width;
      mouseRatio = Math.min(Math.max(mouseRatio, 0), 1);
      scrollToRatio(mouseRatio);
    });

    window.addEventListener('mouseup', () => {
      if (isThumbDragging) {
        isThumbDragging = false;
        scrollThumb.classList.remove('is-dragging');
        setTimeout(startSlideLoop, 3000);
      }
    });

    // Touch events for controller thumb
    scrollThumb.addEventListener('touchstart', (e) => {
      e.stopPropagation();
      isThumbDragging = true;
      scrollThumb.classList.add('is-dragging');
      stopSlideLoop();
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isThumbDragging) return;
      const touch = e.touches[0];
      const rect = scrollTrackBar.getBoundingClientRect();
      let touchRatio = (touch.clientX - rect.left) / rect.width;
      touchRatio = Math.min(Math.max(touchRatio, 0), 1);
      scrollToRatio(touchRatio);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (isThumbDragging) {
        isThumbDragging = false;
        scrollThumb.classList.remove('is-dragging');
        setTimeout(startSlideLoop, 3000);
      }
    });

    // --------------------------------------------------
    // 3. AUTO SLIDE LOOP WITH DELAY
    // --------------------------------------------------
    function nextSlideStep() {
      const maxScrollLeft = testiTrack.scrollWidth - testiTrack.clientWidth;
      const cards = testiTrack.querySelectorAll('.ignyte-testi-card');
      let stepWidth = 435;
      if (cards.length > 0) {
        stepWidth = cards[0].offsetWidth + (parseFloat(window.getComputedStyle(testiTrack).gap) || 25);
      }

      if (testiTrack.scrollLeft >= maxScrollLeft - 10) {
        testiTrack.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        testiTrack.scrollBy({ left: stepWidth, behavior: 'smooth' });
      }
    }

    function startSlideLoop() {
      stopSlideLoop();
      slideTimer = setInterval(nextSlideStep, SLIDE_DELAY);
    }

    function stopSlideLoop() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    startSlideLoop();

    testiTrack.addEventListener('mouseenter', stopSlideLoop);
    testiTrack.addEventListener('mouseleave', startSlideLoop);
  }

  // Play / Pause Video Card Handler
  const videoPlayBtn = document.querySelector('.ignyte-video-play-btn');
  const testiVideo = document.querySelector('.ignyte-testi-video');
  if (videoPlayBtn && testiVideo) {
    videoPlayBtn.addEventListener('click', () => {
      if (testiVideo.paused) {
        testiVideo.play();
        videoPlayBtn.style.opacity = '0.3';
      } else {
        testiVideo.pause();
        videoPlayBtn.style.opacity = '1';
      }
    });
  }

  // FAQ Accordion Active Class Handler
  const faqAccordion = document.getElementById('ignyteFaqAccordion');
  if (faqAccordion) {
    faqAccordion.addEventListener('show.bs.collapse', (e) => {
      const parentItem = e.target.closest('.ignyte-faq-item');
      if (parentItem) {
        faqAccordion.querySelectorAll('.ignyte-faq-item').forEach(item => item.classList.remove('is-active'));
        parentItem.classList.add('is-active');
      }
    });

    faqAccordion.addEventListener('hide.bs.collapse', (e) => {
      const parentItem = e.target.closest('.ignyte-faq-item');
      if (parentItem) {
        parentItem.classList.remove('is-active');
      }
    });
  }

  // --------------------------------------------------------------------------
  // PRODUCT DETAIL SHOWCASE: ACCORDION ACTIVE CLASS HANDLER
  // --------------------------------------------------------------------------
  const prodAccordion = document.getElementById('ignyteProdAccordion');
  if (prodAccordion) {
    prodAccordion.addEventListener('show.bs.collapse', (e) => {
      const parentItem = e.target.closest('.ignyte-prod-acc-item');
      if (parentItem) {
        prodAccordion.querySelectorAll('.ignyte-prod-acc-item').forEach(item => item.classList.remove('is-active'));
        parentItem.classList.add('is-active');
      }
    });

    prodAccordion.addEventListener('hide.bs.collapse', (e) => {
      const parentItem = e.target.closest('.ignyte-prod-acc-item');
      if (parentItem) {
        parentItem.classList.remove('is-active');
      }
    });
  }

  // --------------------------------------------------------------------------
  // YOUR ADVANTAGE / JOURNEY SLIDER: AUTO SLIDE & PAGINATION DOTS
  // --------------------------------------------------------------------------
  const advantageTrack = document.getElementById('ignyteAdvantageTrack');
  const advantagePagination = document.getElementById('ignyteAdvantagePagination');

  if (advantageTrack) {
    let advSlideTimer = null;
    const ADV_SLIDE_DELAY = 3000; // 3 seconds delay

    const dots = advantagePagination ? advantagePagination.querySelectorAll('.ignyte-advantage-dot') : [];

    function updateAdvantageDots() {
      if (dots.length === 0) return;
      const maxScroll = advantageTrack.scrollWidth - advantageTrack.clientWidth;
      if (maxScroll <= 0) return;

      const progress = advantageTrack.scrollLeft / maxScroll;
      const activeIndex = Math.min(Math.round(progress * (dots.length - 1)), dots.length - 1);

      dots.forEach((dot, idx) => {
        if (idx === activeIndex) {
          dot.classList.add('is-active');
        } else {
          dot.classList.remove('is-active');
        }
      });
    }

    advantageTrack.addEventListener('scroll', updateAdvantageDots);

    // Auto Slide Next Step
    function nextAdvantageSlide() {
      const maxScroll = advantageTrack.scrollWidth - advantageTrack.clientWidth;
      const slideItems = advantageTrack.querySelectorAll('.ignyte-advantage-slide-item');
      let stepWidth = 320;
      if (slideItems.length > 0) {
        const gap = parseFloat(window.getComputedStyle(advantageTrack).gap) || 24;
        stepWidth = slideItems[0].offsetWidth + gap;
      }

      if (advantageTrack.scrollLeft >= maxScroll - 15) {
        advantageTrack.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        advantageTrack.scrollBy({ left: stepWidth, behavior: 'smooth' });
      }
    }

    function startAdvantageAutoSlide() {
      stopAdvantageAutoSlide();
      advSlideTimer = setInterval(nextAdvantageSlide, ADV_SLIDE_DELAY);
    }

    function stopAdvantageAutoSlide() {
      if (advSlideTimer) {
        clearInterval(advSlideTimer);
        advSlideTimer = null;
      }
    }

    startAdvantageAutoSlide();

    // Pause on hover
    advantageTrack.addEventListener('mouseenter', stopAdvantageAutoSlide);
    advantageTrack.addEventListener('mouseleave', startAdvantageAutoSlide);

    // Touch support (pause/resume)
    advantageTrack.addEventListener('touchstart', stopAdvantageAutoSlide, { passive: true });
    advantageTrack.addEventListener('touchend', () => {
      setTimeout(startAdvantageAutoSlide, 3000);
    });

    // Pagination Dots Click
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        stopAdvantageAutoSlide();
        const maxScroll = advantageTrack.scrollWidth - advantageTrack.clientWidth;
        const targetScroll = (index / (dots.length - 1)) * maxScroll;
        advantageTrack.scrollTo({ left: targetScroll, behavior: 'smooth' });
        setTimeout(startAdvantageAutoSlide, 3000);
      });
    });
  }

  // --------------------------------------------------------------------------
  // FEATURES PILL BAR HORIZONTAL AUTO-SLIDE (MOBILE ONLY)
  // --------------------------------------------------------------------------
  const featurePillBars = document.querySelectorAll('.ignyte-features-pill-bar');

  featurePillBars.forEach((pillBar) => {
    const rowTrack = pillBar.querySelector('.row');
    if (!rowTrack) return;

    const items = rowTrack.querySelectorAll('.col-lg-4, .col-md-12');
    if (items.length <= 1) return;

    let currentIndex = 0;
    let autoSlideTimer = null;
    const SLIDE_DELAY = 2000;

    function slideTo(index) {
      if (window.innerWidth <= 768) {
        currentIndex = (index + items.length) % items.length;
        rowTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
      } else {
        rowTrack.style.transform = 'none';
      }
    }

    function nextSlide() {
      slideTo(currentIndex + 1);
    }

    function startAutoSlide() {
      stopAutoSlide();
      if (window.innerWidth <= 768) {
        autoSlideTimer = setInterval(nextSlide, SLIDE_DELAY);
      }
    }

    function stopAutoSlide() {
      if (autoSlideTimer) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    }

    startAutoSlide();

    // Pause on hover or touch
    pillBar.addEventListener('mouseenter', stopAutoSlide);
    pillBar.addEventListener('mouseleave', () => {
      if (window.innerWidth <= 768) startAutoSlide();
    });
    pillBar.addEventListener('touchstart', stopAutoSlide, { passive: true });
    pillBar.addEventListener('touchend', () => {
      if (window.innerWidth <= 768) {
        setTimeout(startAutoSlide, 2500);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        stopAutoSlide();
        rowTrack.style.transform = 'none';
      } else {
        slideTo(currentIndex);
        startAutoSlide();
      }
    });
  });

  // --------------------------------------------------------------------------
  // COMPARISON TABLE HORIZONTAL SLIDER (MOBILE TWO-WAY SYNC & INITIAL POSITION)
  // --------------------------------------------------------------------------
  const compWrapper = document.getElementById('ignyteComparisonTableWrapper');
  const compSliderTrack = document.getElementById('ignyteComparisonSliderTrack');
  const compSliderThumb = document.getElementById('ignyteComparisonSliderThumb');

  if (compWrapper && compSliderTrack && compSliderThumb) {
    let isDragging = false;
    let startX = 0;
    let startThumbLeft = 0;

    function getScrollMetrics() {
      const maxScroll = compWrapper.scrollWidth - compWrapper.clientWidth;
      const trackWidth = compSliderTrack.clientWidth;
      const thumbWidth = compSliderThumb.clientWidth;
      const maxThumbTravel = Math.max(1, trackWidth - thumbWidth);
      return { maxScroll, trackWidth, thumbWidth, maxThumbTravel };
    }

    function updateThumbFromScroll() {
      if (isDragging) return;
      const { maxScroll, maxThumbTravel } = getScrollMetrics();
      if (maxScroll <= 0) return;
      const scrollRatio = compWrapper.scrollLeft / maxScroll;
      const thumbPos = Math.max(0, Math.min(scrollRatio * maxThumbTravel, maxThumbTravel));
      compSliderThumb.style.transform = `translateX(${thumbPos}px)`;
    }

    function scrollTableFromThumb(thumbPos) {
      const { maxScroll, maxThumbTravel } = getScrollMetrics();
      const clampedPos = Math.max(0, Math.min(thumbPos, maxThumbTravel));
      compSliderThumb.style.transform = `translateX(${clampedPos}px)`;
      const ratio = clampedPos / maxThumbTravel;
      compWrapper.scrollLeft = ratio * maxScroll;
    }

    // Scroll listener on table
    compWrapper.addEventListener('scroll', updateThumbFromScroll, { passive: true });

    // Initial position on load / resize to center the IGNYTE column (matching user screenshot)
    function setInitialCenterPosition() {
      if (window.innerWidth <= 991) {
        const ignyteHeader = compWrapper.querySelector('.col-ignyte');
        if (ignyteHeader) {
          const targetScroll = ignyteHeader.offsetLeft - (compWrapper.clientWidth - ignyteHeader.offsetWidth) / 2;
          compWrapper.scrollLeft = Math.max(0, targetScroll);
        } else {
          compWrapper.scrollLeft = 280;
        }
        updateThumbFromScroll();
      }
    }

    // Run on DOM ready & window load
    setTimeout(setInitialCenterPosition, 150);
    window.addEventListener('load', setInitialCenterPosition);

    // Track Drag & Click Events
    function onPointerDown(e) {
      isDragging = true;
      startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;

      const trackRect = compSliderTrack.getBoundingClientRect();
      const clickX = (e.clientX || (e.touches && e.touches[0].clientX) || 0) - trackRect.left;
      const { thumbWidth, maxThumbTravel } = getScrollMetrics();

      const currentTransform = compSliderThumb.style.transform;
      const match = currentTransform.match(/translateX\(([-\d.]+)px\)/);
      const currentThumbPos = match ? parseFloat(match[1]) : 0;

      if (clickX < currentThumbPos || clickX > currentThumbPos + thumbWidth) {
        const newThumbPos = Math.max(0, Math.min(clickX - thumbWidth / 2, maxThumbTravel));
        scrollTableFromThumb(newThumbPos);
        startThumbLeft = newThumbPos;
      } else {
        startThumbLeft = currentThumbPos;
      }

      document.addEventListener('mousemove', onPointerMove);
      document.addEventListener('mouseup', onPointerUp);
      document.addEventListener('touchmove', onPointerMove, { passive: false });
      document.addEventListener('touchend', onPointerUp);
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();
      const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const deltaX = clientX - startX;
      const newThumbPos = startThumbLeft + deltaX;
      scrollTableFromThumb(newThumbPos);
    }

    function onPointerUp() {
      if (!isDragging) return;
      isDragging = false;
      document.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseup', onPointerUp);
      document.removeEventListener('touchmove', onPointerMove);
      document.removeEventListener('touchend', onPointerUp);
    }

    compSliderTrack.addEventListener('mousedown', onPointerDown);
    compSliderTrack.addEventListener('touchstart', onPointerDown, { passive: false });

    window.addEventListener('resize', () => {
      if (window.innerWidth <= 991) {
        updateThumbFromScroll();
      }
    });
  }
});



