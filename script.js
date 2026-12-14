const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function closeMenu() {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenu();
    if (lookDialog.open) lookDialog.close();
  }
});

const lookTrack = document.getElementById('lookTrack');
const lookCards = Array.from(lookTrack.querySelectorAll('.look-card'));
const carouselDots = document.getElementById('carouselDots');
const previousLook = document.getElementById('previousLook');
const nextLook = document.getElementById('nextLook');
const lookMessage = document.getElementById('lookMessage');
const carousel = document.querySelector('.carousel');
const lookDialog = document.getElementById('lookDialog');
const closeGuide = document.getElementById('closeGuide');
const guideContact = document.querySelector('.guide-contact');
let currentLook = 0;
let maxLook = 0;
let autoplayTimer;

const makeupGuides = {
  'soft-glam': {
    title: 'Soft Glam',
    description: 'A softly defined, polished look with neutral shades and a natural-looking glow. Lovely for a dinner, celebration, or whenever you want a little extra.',
    level: 'EASY TO TRY',
    time: 'ABOUT 20 MIN',
    image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Soft glam makeup inspiration with a natural finish',
    detailImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Close portrait showing a soft, natural makeup mood',
    products: ['Lightweight foundation or skin tint', 'Neutral beige and soft-brown eyeshadow', 'Mascara and a muted pink or nude lip colour'],
    tip: 'Blend each layer lightly; soft edges make this look feel effortless.',
    steps: [
      ['Prep and even out', 'Moisturize, then apply a light base only where you want extra coverage. Blend from the centre of your face outward.'],
      ['Add soft definition', 'Sweep a neutral shade over the lid and blend a slightly deeper brown into the outer corner and crease.'],
      ['Lift the eyes', 'Curl your lashes and add one coat of mascara. Keep liner close to the upper lash line for gentle definition.'],
      ['Finish with warmth', 'Tap on a little blush, a touch of highlight, and a nude or pink lip. Set only where you tend to get shiny.']
    ]
  },
  'bridal-glow': {
    title: 'Bridal Glow',
    description: 'A romantic, softly luminous occasion look. Think even-looking skin, warm eyes, rosy cheeks, and a finish that feels special without feeling heavy.',
    level: 'A LITTLE PRACTICE',
    time: 'ABOUT 35 MIN',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Romantic bridal beauty and celebration inspiration',
    detailImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Warm, romantic beauty colour inspiration',
    products: ['Moisturizer and a comfortable long-wear base', 'Champagne and warm-brown eyeshadows', 'Water-resistant mascara, rosy blush, and a lip colour you can reapply'],
    tip: 'Try the full look before the event, and take your lip colour along for touch-ups.',
    steps: [
      ['Prepare your skin', 'Moisturize well and let it settle. Use a primer only if you already know it works comfortably with your skin.'],
      ['Create an even base', 'Apply a thin layer of foundation or concealer where desired. Build coverage gradually instead of starting heavy.'],
      ['Add romantic definition', 'Blend a soft warm-brown shade through the crease, then add a little champagne shimmer on the lid. Finish with mascara.'],
      ['Bring the glow together', 'Add rosy blush, a small amount of highlight, and a comfortable rosy lip. Lightly set the areas where makeup moves.']
    ]
  },
  'everyday-fresh': {
    title: 'Everyday Fresh',
    description: 'A quick, comfortable routine that lets your skin look like skin. Keep the coverage light and use a few easy touches to look bright and refreshed.',
    level: 'BEGINNER FRIENDLY',
    time: 'ABOUT 10 MIN',
    image: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Fresh and natural everyday beauty inspiration',
    detailImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Fresh natural beauty portrait inspiration',
    products: ['Moisturizer and your usual daytime sunscreen', 'Skin tint or concealer, if you want coverage', 'Cream blush, mascara, and lip balm or gloss'],
    tip: 'Fingers work well for blending cream products; use clean hands and tools.',
    steps: [
      ['Start with skincare', 'Apply moisturizer and your usual daytime sunscreen. Give them a moment to settle before makeup.'],
      ['Keep the base sheer', 'Use a skin tint or dab concealer only where you want it. Blend the edges so your natural skin still shows through.'],
      ['Add a fresh flush', 'Tap a little cream blush onto the cheeks and blend upward. Brush brows into place if you like.'],
      ['Finish simply', 'Curl lashes, apply one coat of mascara, and add lip balm or gloss. Skip anything that does not feel like you.']
    ]
  },
  'golden-hour': {
    title: 'Golden Hour',
    description: 'A warm, sunlit colour story using peach, bronze, and soft gold tones. The idea is a gentle warmth—not a change to your natural skin tone.',
    level: 'EASY TO TRY',
    time: 'ABOUT 20 MIN',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Golden-hour portrait and warm makeup inspiration',
    detailImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Warm, golden-toned style inspiration',
    products: ['A lightweight base that matches your skin', 'Warm bronze and soft-gold eyeshadow', 'Peach blush, optional subtle bronzer, and a warm nude lip'],
    tip: 'Use bronzer sparingly and blend well—your natural complexion is the right starting point.',
    steps: [
      ['Prep and even out', 'Moisturize and apply a thin base, if you want one. Choose the shade that matches your own skin.'],
      ['Warm up the eyes', 'Blend a soft bronze through the crease and across the lid. Press a small touch of gold at the centre if you like shimmer.'],
      ['Add gentle warmth', 'Sweep a small amount of bronzer where the sun naturally hits, then blend peach blush onto the cheeks.'],
      ['Bring it together', 'Add a little mascara and a warm nude lip. Check the look in natural light and soften any edges.']
    ]
  },
  'classic-rose': {
    title: 'Classic Rose',
    description: 'A timeless rosy look with a hint of mauve on the eyes, softly flushed cheeks, and a coordinating lip. Adjust the depth to suit your own style.',
    level: 'EASY TO TRY',
    time: 'ABOUT 20 MIN',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Soft rose-toned makeup inspiration',
    detailImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Portrait with soft, understated beauty styling',
    products: ['Your preferred light or medium-coverage base', 'Dusty-rose and mauve eyeshadow', 'Rose-toned blush and a matching lipstick or tint'],
    tip: 'Keep the eye, cheek, and lip shades in the same colour family for an easy, pulled-together finish.',
    steps: [
      ['Create a comfortable base', 'Moisturize, then apply your preferred base in a thin layer. Conceal only the areas where you want more coverage.'],
      ['Shade with rose', 'Blend a soft rose shade over the lid and a muted mauve through the crease for gentle definition.'],
      ['Add a coordinated flush', 'Tap rose blush onto the cheeks and blend until the colour looks seamless.'],
      ['Complete the look', 'Add mascara and a rose lip tint or lipstick. Blot once for a softer finish or add another layer for more colour.']
    ]
  },
  'smoky-evening': {
    title: 'Smoky Evening',
    description: 'A softly smoked eye for an evening out. Build the darker colour in small layers and keep the edges blended so the look stays wearable.',
    level: 'SOME BLENDING',
    time: 'ABOUT 25 MIN',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Evening beauty portrait for a softly smoky makeup mood',
    detailImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Portrait inspiration for softly blended evening makeup',
    products: ['Eyeshadow primer or a little concealer on the lids', 'Taupe transition shade and charcoal or deep-brown shadow', 'Soft pencil liner, mascara, and a comfortable neutral lip'],
    tip: 'Do your eye makeup before foundation if you want to tidy up any shadow fall-out.',
    steps: [
      ['Prepare the eyelids', 'Apply a small amount of eye primer or concealer and blend it thinly. This helps the shadow blend more evenly.'],
      ['Build a soft transition', 'Sweep a mid-tone taupe or brown through the crease using a fluffy brush and small back-and-forth motions.'],
      ['Deepen the outer corner', 'Press a little charcoal or deep-brown shadow near the outer lash line. Blend the edge into the crease; add colour gradually.'],
      ['Finish the eyes', 'Trace a soft pencil close to the lashes, smudge gently, and add mascara. Pair with a neutral lip if you want the eyes to stand out.']
    ]
  },
  'peach-blush': {
    title: 'Peach Blush',
    description: 'A cheerful peach-toned look centred on a fresh cheek colour. Keep the rest soft so the warm blush is the star of the look.',
    level: 'BEGINNER FRIENDLY',
    time: 'ABOUT 15 MIN',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Warm peach makeup and fresh beauty inspiration',
    detailImage: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Peach-toned fashion and colour inspiration',
    products: ['Skin tint or your usual lightweight base', 'Peach cream or powder blush', 'Soft-brown mascara and a sheer peach lip balm'],
    tip: 'Start with very little blush and add more only if you want a stronger flush.',
    steps: [
      ['Keep the base light', 'Moisturize and use a skin tint or concealer only where you want it. Blend the edges with fingers or a sponge.'],
      ['Place the peach blush', 'Smile softly and tap a small amount high on the cheeks. Blend upward and outward for a fresh, lifted look.'],
      ['Keep eyes simple', 'Brush brows into place and add mascara. A soft neutral shadow is optional.'],
      ['Match the lips', 'Add a sheer peach balm or gloss. Blend any blush edges with clean fingertips before you finish.']
    ]
  },
  'bold-red-lip': {
    title: 'Bold Red Lip',
    description: 'A classic statement lip with the rest of the makeup kept softly balanced. Choose a red you enjoy wearing—there is no one right shade.',
    level: 'EASY TO TRY',
    time: 'ABOUT 15 MIN',
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Classic bold lip beauty inspiration',
    detailImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=750&q=85',
    detailAlt: 'Confident, polished beauty styling inspiration',
    products: ['Lip balm and a red lipstick in a shade you like', 'Optional matching lip liner and a small lip brush', 'Light base, mascara, and a neutral blush'],
    tip: 'Try the colour at home first and choose the undertone and finish that feel most like you.',
    steps: [
      ['Prepare the lips', 'Apply lip balm, let it settle, and gently blot away any extra so the colour has a smooth base.'],
      ['Shape the lip', 'If using liner, trace your natural lip line and lightly fill the corners. A lip brush can help with precise edges.'],
      ['Apply the red', 'Add lipstick from the centre outward. Blot gently with tissue, then apply another thin layer if you want it to last longer.'],
      ['Balance the rest', 'Keep the eyes simple with mascara and add a soft blush. Check the edges in good light and tidy them with a cotton bud if needed.']
    ]
  }
};

function updateCarousel() {
  const gap = parseFloat(getComputedStyle(lookTrack).columnGap) || 0;
  const cardWidth = lookCards[0].getBoundingClientRect().width;
  const viewportWidth = carousel.querySelector('.carousel-viewport').clientWidth;
  const visibleCards = Math.max(1, Math.round((viewportWidth + gap) / (cardWidth + gap)));
  maxLook = Math.max(0, lookCards.length - visibleCards);
  currentLook = Math.min(currentLook, maxLook);

  lookTrack.style.transform = `translateX(-${currentLook * (cardWidth + gap)}px)`;
  previousLook.disabled = currentLook === 0;
  nextLook.disabled = currentLook === maxLook;

  const dots = Array.from(carouselDots.querySelectorAll('button'));
  if (dots.length !== maxLook + 1) {
    carouselDots.replaceChildren(...Array.from({ length: maxLook + 1 }, (_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Show slide ${index + 1} of ${maxLook + 1}`);
      dot.addEventListener('click', () => {
        currentLook = index;
        updateCarousel();
        restartAutoplay();
      });
      return dot;
    }));
  }

  carouselDots.querySelectorAll('button').forEach((dot, index) => {
    dot.setAttribute('aria-current', String(index === currentLook));
  });
  lookCards.forEach((card, index) => {
    const isVisible = index >= currentLook && index < currentLook + visibleCards;
    card.tabIndex = isVisible ? 0 : -1;
    card.setAttribute('aria-hidden', String(!isVisible));
  });
}

function restartAutoplay() {
  window.clearInterval(autoplayTimer);
  if (maxLook > 0 && !lookDialog.open && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    autoplayTimer = window.setInterval(() => {
      currentLook = currentLook >= maxLook ? 0 : currentLook + 1;
      updateCarousel();
    }, 6000);
  }
}

previousLook.addEventListener('click', () => {
  currentLook = Math.max(0, currentLook - 1);
  updateCarousel();
  restartAutoplay();
});
nextLook.addEventListener('click', () => {
  currentLook = Math.min(maxLook, currentLook + 1);
  updateCarousel();
  restartAutoplay();
});
lookCards.forEach(card => {
  card.addEventListener('click', () => {
    const guide = makeupGuides[card.dataset.guide];
    if (!guide) {
      lookMessage.textContent = 'This makeup guide is not available yet. Please try another mood.';
      return;
    }

    document.getElementById('guideMoodLabel').textContent = card.dataset.look.toUpperCase();
    document.getElementById('guideTitle').textContent = guide.title;
    document.getElementById('guideDescription').textContent = guide.description;
    document.getElementById('guideLevel').textContent = guide.level;
    document.getElementById('guideTime').textContent = guide.time;

    const guideImage = document.getElementById('guideImage');
    guideImage.src = guide.image;
    guideImage.alt = guide.imageAlt;
    const guideDetailImage = document.getElementById('guideDetailImage');
    guideDetailImage.src = guide.detailImage;
    guideDetailImage.alt = guide.detailAlt;

    const guideSteps = document.getElementById('guideSteps');
    guideSteps.replaceChildren(...guide.steps.map(([title, description]) => {
      const step = document.createElement('li');
      const stepTitle = document.createElement('strong');
      const stepDescription = document.createElement('p');
      stepTitle.textContent = title;
      stepDescription.textContent = description;
      step.append(stepTitle, stepDescription);
      return step;
    }));

    const guideProducts = document.getElementById('guideProducts');
    guideProducts.replaceChildren(...guide.products.map(product => {
      const item = document.createElement('li');
      item.textContent = product;
      return item;
    }));
    document.getElementById('guideTip').textContent = guide.tip;

    lookMessage.textContent = `${guide.title} guide opened: inspiration, product ideas, and step-by-step suggestions.`;
    currentLook = Math.min(lookCards.indexOf(card), maxLook);
    updateCarousel();
    window.clearInterval(autoplayTimer);
    lookDialog.scrollTop = 0;
    lookDialog.showModal();
    document.getElementById('guideTitle').focus({ preventScroll: true });
    lookDialog.scrollTop = 0;
  });
});

closeGuide.addEventListener('click', () => lookDialog.close());
lookDialog.addEventListener('click', event => {
  if (event.target === lookDialog) lookDialog.close();
});
lookDialog.addEventListener('close', restartAutoplay);
guideContact.addEventListener('click', () => lookDialog.close());

carousel.addEventListener('mouseenter', () => window.clearInterval(autoplayTimer));
carousel.addEventListener('mouseleave', restartAutoplay);
carousel.addEventListener('focusin', () => window.clearInterval(autoplayTimer));
carousel.addEventListener('focusout', event => {
  if (!carousel.contains(event.relatedTarget)) restartAutoplay();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) window.clearInterval(autoplayTimer);
  else restartAutoplay();
});
window.addEventListener('resize', () => {
  updateCarousel();
  restartAutoplay();
});
updateCarousel();
restartAutoplay();

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('is-visible'));
}

// Set your WhatsApp number here using country code and digits only.
window.KOMAL_WHATSAPP_NUMBER = 'YOUR_NUMBER_WITH_COUNTRY_CODE';
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const whatsappNumber = window.KOMAL_WHATSAPP_NUMBER;
  nameInput.setAttribute('aria-invalid', String(!name));
  messageInput.setAttribute('aria-invalid', String(!message));
  emailInput.setAttribute('aria-invalid', String(Boolean(email && !emailInput.validity.valid)));

  if (!name || !message || (email && !emailInput.validity.valid)) {
    formNote.textContent = email && !emailInput.validity.valid
      ? 'Please enter a valid email address or leave that field blank.'
      : 'Please add your name and a message before continuing.';
    formNote.classList.add('is-error');
    (!name ? nameInput : !message ? messageInput : emailInput).focus();
    return;
  }

  if (!/^\d{8,15}$/.test(whatsappNumber)) {
    formNote.textContent = 'WhatsApp is not connected yet. Add your country code and number in script.js to enable messages.';
    formNote.classList.add('is-error');
    return;
  }

  const details = [`Name: ${name}`];
  if (email) details.push(`Email: ${email}`);
  details.push('', message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join('\n'))}`;
  const whatsappLink = document.createElement('a');
  whatsappLink.href = whatsappUrl;
  whatsappLink.target = '_blank';
  whatsappLink.rel = 'noopener noreferrer';
  whatsappLink.hidden = true;
  document.body.append(whatsappLink);
  whatsappLink.click();
  whatsappLink.remove();
  formNote.textContent = 'WhatsApp opened with your message. Review it there, then tap Send.';
  formNote.classList.remove('is-error');
  nameInput.setAttribute('aria-invalid', 'false');
  messageInput.setAttribute('aria-invalid', 'false');
  emailInput.setAttribute('aria-invalid', 'false');
});
