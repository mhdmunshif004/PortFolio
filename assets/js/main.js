/**
 * Mohammed Munshif — Portfolio Interactions & Project Demos
 * Vanilla JavaScript (ES6+) with Bootstrap components
 */

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initNavigation();
  initScrollProgressAndTop();
  initScrollReveal();
  initTypingText();
  initProjectFilters();
  initTechnologyFilters();
  initMiniChatbot();
  initCartridgeWorldDemo();
  initContactSection();
  initCertificateModal();
  initGitHubProfileSummary();
});

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function showToast(message) {
  const toastEl = document.getElementById('portfolioToast');
  const toastBody = document.getElementById('portfolioToastBody');
  if (!toastEl || !toastBody || typeof bootstrap === 'undefined') return;

  toastBody.textContent = message;
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2800 });
  toast.show();
}

function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* -------------------------------------------------------------------------- */
/* Light / Dark Theme Toggle                                                  */
/* -------------------------------------------------------------------------- */

function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = document.getElementById('themeToggleLabel');
  if (!toggleBtn) return;

  const syncToggleUI = (theme) => {
    const isDark = theme === 'dark';
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    if (toggleLabel) {
      toggleLabel.textContent = isDark ? 'Light' : 'Dark';
    }
  };

  syncToggleUI(root.getAttribute('data-bs-theme') || 'light');

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (err) {
      // Ignore storage failures in restricted contexts
    }
    syncToggleUI(next);
  });
}

/* -------------------------------------------------------------------------- */
/* Sticky Navigation & Active Section Highlighting                            */
/* -------------------------------------------------------------------------- */

function initNavigation() {
  const navCollapseEl = document.getElementById('primaryNav');
  const navLinks = Array.from(document.querySelectorAll('#primaryNav .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  // Close mobile menu after clicking a section link
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapseEl && navCollapseEl.classList.contains('show') && typeof bootstrap !== 'undefined') {
        bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
      }
    });
  });

  if (!sections.length) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* -------------------------------------------------------------------------- */
/* Technology Category Filters                                                */
/* -------------------------------------------------------------------------- */

function initTechnologyFilters() {
  const filterBtns = Array.from(document.querySelectorAll('.technology-filter'));
  const technologyCards = Array.from(document.querySelectorAll('.technology-card'));
  if (!filterBtns.length || !technologyCards.length) return;

  filterBtns.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';

      filterBtns.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');

      technologyCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        card.classList.toggle('is-hidden', selected !== 'all' && !categories.includes(selected));
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Project Category Filters                                                   */
/* -------------------------------------------------------------------------- */

function initProjectFilters() {
  const filterBtns = Array.from(document.querySelectorAll('.btn-filter'));
  const projectItems = Array.from(document.querySelectorAll('.project-item'));
  if (!filterBtns.length || !projectItems.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';

      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectItems.forEach((item) => {
        const categories = (item.dataset.category || '').split(' ');
        const shouldShow = selected === 'all' || categories.includes(selected);
        item.classList.toggle('d-none', !shouldShow);
        if (shouldShow) {
          item.classList.add('is-visible');
          item.classList.remove('project-card-enter');
          void item.offsetWidth;
          item.classList.add('project-card-enter');
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* Project 01 Demo: Mini-Chatbot                                              */
/* -------------------------------------------------------------------------- */

function initMiniChatbot() {
  const messagesEl = document.getElementById('chatbotMessages');
  const formEl = document.getElementById('chatbotForm');
  const inputEl = document.getElementById('chatbotInput');
  const clearBtn = document.getElementById('chatbotClearBtn');
  const promptChips = Array.from(document.querySelectorAll('.chatbot-prompt-chip'));

  if (!messagesEl || !formEl || !inputEl) return;

  const sessionHistory = [];

  const knowledgeBase = [
    {
      keywords: ['hello', 'hi', 'hey', 'salam', 'good morning', 'good evening'],
      reply:
        'Bot > Hello! I am Mini-Chatbot (built in Basic Python CLI). Ask me about AI, Python, OOP, System Analysis & Design, or Munshif\'s projects!'
    },
    {
      keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 'nlp', 'llm'],
      reply:
        'Artificial Intelligence (AI) enables machines to perform tasks that usually require human intelligence—like understanding language, recognizing patterns, and decision-making. Munshif is actively learning AI & ML fundamentals and prototyping an AI Assistant / Smart Automation Tool.'
    },
    {
      keywords: ['oop', 'object-oriented', 'object oriented', 'inheritance', 'polymorphism', 'encapsulation'],
      reply:
        'Object-Oriented Programming (OOP) structures software around classes and objects. Its four core pillars are Encapsulation, Abstraction, Inheritance, and Polymorphism—skills Munshif practices in Java and C#.'
    },
    {
      keywords: ['python'],
      reply:
        'Python is a versatile, readable programming language widely used for Artificial Intelligence, Machine Learning, automation scripts, and backend development. It is one of Munshif\'s core programming languages.'
    },
    {
      keywords: ['java', 'c#', 'csharp', 'c++', 'cpp', 'dsa', 'algorithm', 'data structure'],
      reply:
        'Data Structures and Algorithms (DSA) help solve computational problems efficiently. Munshif builds strong algorithmic thinking using Python, Java, C#, C, C++, and competitive programming events like IEEEXtreme 19.0 and MoraXtreme 11.0.'
    },
    {
      keywords: ['sad', 'system analysis', 'tict2252', 'design'],
      reply:
        'System Analysis & Design (module TICT2252) focuses on gathering requirements, modeling processes with use-case and activity diagrams, designing user interfaces, and testing reliable software systems.'
    },
    {
      keywords: ['cartridge', 'cw', 'ecommerce', 'e-commerce', 'printer', 'toner'],
      reply:
        'Cartridge World E-Commerce Website is Project 02 in Munshif\'s portfolio—built for Cartridge World (Pvt) Ltd to showcase printers, inks, toner cartridges, and accessories with search, filtering, and cart features.'
    },
    {
      keywords: ['munshif', 'mohammed', 'vavuniya', 'bict', 'who are you', 'about'],
      reply:
        'Mohammed Munshif is a BICT undergraduate at the University of Vavuniya (Faculty of Technological Studies), Sri Lanka. His career objective is to become an AI Engineer and build impactful software.'
    },
    {
      keywords: ['contact', 'email', 'linkedin', 'github', 'cv', 'resume'],
      reply:
        'You can reach Mohammed Munshif at mhdmunshif004@gmail.com, view his GitHub (@mhdmunshif004), connect on LinkedIn, or download his CV from the CV section.'
    }
  ];

  const getBotResponse = (query) => {
    const normalized = query.toLowerCase().trim();
    for (const entry of knowledgeBase) {
      if (entry.keywords.some((kw) => normalized.includes(kw))) {
        return entry.reply;
      }
    }
    return 'Thanks for your question! I use keyword matching for topics like AI, Python, OOP, System Analysis & Design (TICT2252), Cartridge World, or Mohammed Munshif. Try one of the suggested prompts above!';
  };

  const renderMessages = () => {
    messagesEl.innerHTML = '';
    sessionHistory.forEach((msg) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`;
      bubble.textContent = msg.sender === 'user' ? `You > ${msg.text}` : msg.text.startsWith('Bot >') ? msg.text : `Bot > ${msg.text}`;
      messagesEl.appendChild(bubble);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const resetConversation = () => {
    sessionHistory.length = 0;
    sessionHistory.push({
      sender: 'bot',
      text: 'Bot > Python CLI simulation ready (mini_chatbot.py). Ask about programming, AI, or Munshif!'
    });
    renderMessages();
  };

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    sessionHistory.push({ sender: 'user', text: trimmed });
    const reply = getBotResponse(trimmed);
    sessionHistory.push({ sender: 'bot', text: reply });
    renderMessages();
  };

  resetConversation();

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
    inputEl.value = '';
    inputEl.focus();
  });

  promptChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const promptText = chip.dataset.prompt || chip.textContent;
      sendMessage(promptText);
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      resetConversation();
      inputEl.focus();
    });
  }
}

/* -------------------------------------------------------------------------- */
/* Project 02 Demo: Cartridge World E-Commerce Prototype                      */
/* -------------------------------------------------------------------------- */

function initCartridgeWorldDemo() {
  const gridEl = document.getElementById('cwProductGrid');
  const searchEl = document.getElementById('cwSearchInput');
  const catBtns = Array.from(document.querySelectorAll('.cw-cat-btn'));
  const cartCountEl = document.getElementById('cwCartCount');
  const cartSummaryEl = document.getElementById('cwCartSummary');
  const clearCartBtn = document.getElementById('cwClearCartBtn');

  if (!gridEl) return;

  const products = [
    { id: 1, name: 'HP LaserJet Pro M404dn', category: 'Printers', price: 89500, stock: 'In Stock' },
    { id: 2, name: 'Canon PIXMA G3010', category: 'Printers', price: 62000, stock: 'In Stock' },
    { id: 3, name: 'HP 58A Black Toner Cartridge', category: 'Toner', price: 18900, stock: 'In Stock' },
    { id: 4, name: 'Brother TN-2380 High Yield Toner', category: 'Toner', price: 14500, stock: 'In Stock' },
    { id: 5, name: 'Epson 003 CMYK Ink Bottle Set', category: 'Ink', price: 12400, stock: 'In Stock' },
    { id: 6, name: 'USB-B Printer Cable & Cleaning Kit', category: 'Accessories', price: 3200, stock: 'In Stock' }
  ];

  let activeCategory = 'All';
  let searchQuery = '';
  const cart = [];

  const updateCartUI = () => {
    if (cartCountEl) {
      cartCountEl.textContent = String(cart.length);
    }
    if (!cartSummaryEl) return;

    if (cart.length === 0) {
      cartSummaryEl.textContent = 'No items added yet. Click "Add to Cart" on any item above.';
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartSummaryEl.textContent = `${cart.length} item(s) selected — Estimated Total: LKR ${total.toLocaleString()}`;
  };

  const renderProducts = () => {
    const filtered = products.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !searchQuery ||
        item.name.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery);
      return matchesCat && matchesQuery;
    });

    gridEl.innerHTML = '';

    if (filtered.length === 0) {
      gridEl.innerHTML =
        '<div class="col-12"><div class="p-4 text-center text-muted-custom border rounded-3">No matching products found in this prototype catalog.</div></div>';
      return;
    }

    filtered.forEach((product) => {
      const col = document.createElement('div');
      col.className = 'col-sm-6 col-lg-4';

      const card = document.createElement('div');
      card.className = 'cw-product-card';
      card.innerHTML = `
        <div>
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-navy-soft">${product.category}</span>
            <span class="small text-success fw-semibold">${product.stock}</span>
          </div>
          <h4 class="h6 fw-bold mb-1">${product.name}</h4>
          <p class="fw-bold text-accent mb-3">LKR ${product.price.toLocaleString()}</p>
        </div>
        <button type="button" class="btn btn-sm btn-navy w-100 cw-add-btn">
          <i class="bi bi-cart-plus me-1" aria-hidden="true"></i>Add to Cart
        </button>
      `;

      card.querySelector('.cw-add-btn').addEventListener('click', () => {
        cart.push(product);
        updateCartUI();
        showToast(`Added "${product.name}" to demo cart.`);
      });

      col.appendChild(card);
      gridEl.appendChild(col);
    });
  };

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.cat || 'All';
      catBtns.forEach((b) => {
        b.classList.remove('active', 'btn-navy');
        b.classList.add('btn-subtle');
      });
      btn.classList.add('active', 'btn-navy');
      btn.classList.remove('btn-subtle');
      renderProducts();
    });
  });

  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderProducts();
    });
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cart.length = 0;
      updateCartUI();
    });
  }

  renderProducts();
  updateCartUI();
}

/* -------------------------------------------------------------------------- */
/* Contact Form & Copy Email                                                  */
/* -------------------------------------------------------------------------- */

function initContactSection() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const formEl = document.getElementById('contactForm');
  const feedbackEl = document.getElementById('contactFeedback');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'mhdmunshif004@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email address copied to clipboard.');
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  }

  if (!formEl) return;

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const subjectEl = document.getElementById('contactSubject');
    const messageEl = document.getElementById('contactMessage');

    const isMessageLongEnough = messageEl && messageEl.value.trim().length >= 10;
    if (messageEl) {
      messageEl.setCustomValidity(isMessageLongEnough ? '' : 'Too short');
    }

    formEl.classList.add('was-validated');
    if (!formEl.checkValidity()) {
      if (feedbackEl) {
        feedbackEl.className = 'small text-danger';
        feedbackEl.textContent = 'Please complete all fields before sending.';
      }
      return;
    }

    const name = nameEl.value.trim();
    const senderEmail = emailEl.value.trim();
    const subject = subjectEl.value.trim();
    const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${messageEl.value.trim()}`;

    const mailtoHref = `mailto:mhdmunshif004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoHref;

    if (feedbackEl) {
      feedbackEl.className = 'small text-success fw-semibold';
      feedbackEl.textContent = 'Opening your email client with the pre-filled message.';
    }
    showToast('Email draft prepared!');
  });
}

/* -------------------------------------------------------------------------- */
/* Optional GitHub Public Profile Stats                                       */
/* -------------------------------------------------------------------------- */

async function initGitHubProfileSummary() {
  const statusEl = document.getElementById('githubStatusText');
  if (!statusEl || !window.fetch) return;

  try {
    const response = await fetch('https://api.github.com/users/mhdmunshif004', {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) return;

    const data = await response.json();
    if (typeof data.public_repos === 'number') {
      statusEl.textContent = `Public GitHub profile active with ${data.public_repos} public repositories and ongoing software development projects.`;
    }
  } catch (err) {
    // Keep clean static fallback when offline or rate-limited
  }
}

/* -------------------------------------------------------------------------- */
/* Certificate Lightbox Viewer                                                */
/* -------------------------------------------------------------------------- */

function initCertificateModal() {
  const modalEl = document.getElementById('certificateModal');
  const titleEl = document.getElementById('certificateModalLabel');
  const imgEl = document.getElementById('certificateModalImg');
  const openImgEl = document.getElementById('certificateModalOpenImg');
  const pdfEl = document.getElementById('certificateModalPdf');
  const triggerBtns = Array.from(document.querySelectorAll('.js-view-cert-btn'));

  if (!modalEl || !titleEl || !imgEl || !pdfEl) return;

  const populateModal = (trigger) => {
    if (!trigger) return;
    const title = trigger.getAttribute('data-cert-title') || 'Certificate Preview';
    const imgSrc = trigger.getAttribute('data-cert-img') || '';
    const pdfHref = trigger.getAttribute('data-cert-pdf') || '#';

    titleEl.textContent = title;
    imgEl.src = imgSrc;
    imgEl.alt = title;
    pdfEl.href = pdfHref;
    if (openImgEl) {
      openImgEl.href = imgSrc || '#';
    }
  };

  triggerBtns.forEach((btn) => {
    btn.addEventListener('click', () => populateModal(btn));
  });

  modalEl.addEventListener('show.bs.modal', (event) => {
    populateModal(event.relatedTarget);
  });
}

/* -------------------------------------------------------------------------- */
/* Scroll Progress Bar & Floating Back-to-Top Button                          */
/* -------------------------------------------------------------------------- */

function initScrollProgressAndTop() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!progressBar && !backToTopBtn) return;

  let ticking = false;

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (progressBar) {
      const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${percent}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-shown', scrollTop > 360);
    }
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  updateScrollUI();
}

/* -------------------------------------------------------------------------- */
/* Scroll-Triggered Reveal Animations                                         */
/* -------------------------------------------------------------------------- */

function initScrollReveal() {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rawTargets = Array.from(
    document.querySelectorAll('.section-header, .stat-tile, .surface-card, .project-item')
  );
  const targets = rawTargets.filter((el) => !rawTargets.some((other) => other !== el && other.contains(el)));

  if (!targets.length || reducedMotion || !('IntersectionObserver' in window)) {
    return;
  }

  document.documentElement.classList.add('reveal-ready');

  targets.forEach((el) => {
    el.classList.add('reveal-item');
    const siblings = el.parentElement ? Array.from(el.parentElement.parentElement ? el.parentElement.parentElement.children : []) : [];
    const colIndex = el.parentElement && siblings.length > 1 ? Math.max(0, siblings.indexOf(el.parentElement)) : 0;
    if (colIndex > 0 && colIndex <= 4) {
      el.style.transitionDelay = `${colIndex * 70}ms`;
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -48px 0px', threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------- */
/* Hero Moving Typing Text Animation                                          */
/* -------------------------------------------------------------------------- */

function initTypingText() {
  const targetEl = document.getElementById('typedRoleText');
  if (!targetEl) return;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phrases = [
    'Building intelligent AI & Python solutions',
    'Designing responsive modern web applications',
    'Solving algorithmic challenges in C, C++ & Java',
    'Engineering real-world software at University of Vavuniya'
  ];

  if (reducedMotion) {
    targetEl.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      targetEl.textContent = current.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 320);
        return;
      }
      window.setTimeout(tick, 28);
    } else {
      charIndex += 1;
      targetEl.textContent = current.slice(0, charIndex);
      if (charIndex >= current.length) {
        isDeleting = true;
        window.setTimeout(tick, 2000);
        return;
      }
      window.setTimeout(tick, 52);
    }
  };

  window.setTimeout(tick, 1800);
}
