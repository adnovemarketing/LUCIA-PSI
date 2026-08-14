/**
 * ADNOVE MARKETING - LANDING PAGE LOGIC & CONFIGURATION
 */

// Centralized Configurable Constants
const ADNOVE_CONFIG = {
  // WhatsApp Configuration
  whatsappNumber: "5519995659229", // Número oficial Adnove (+55 19 99565-9229)
  whatsappBaseMessage: "Olá! Vim pelo site da Adnove e gostaria de entender qual solução faz mais sentido para minha empresa.",
  
  // Specific WhatsApp Messages per CTA (Optional overrides)
  messages: {
    hero: "Olá! Vim pelo site da Adnove e gostaria de entender qual solução faz mais sentido para minha empresa.",
    tracao: "Olá! Gostaria de contratar o Plano Tração da Adnove.",
    escala: "Olá! Gostaria de contratar o Plano Escala da Adnove.",
    autonomia: "Olá! Gostaria de contratar o Plano Autonomia IA da Adnove.",
    custom: "Olá! Gostaria de solicitar uma proposta personalizada para minha empresa.",
    ai: "Olá! Gostaria de entender mais sobre os Agentes de IA para WhatsApp."
  },
  
  // Social Media & Links
  instagramUrl: "https://instagram.com/adnovemarketing",
  privacyUrl: "#politica-privacidade"
};

/**
 * Utility: Generate WhatsApp URL with encoded message
 */
function getWhatsAppUrl(customMsgKey = null) {
  const message = customMsgKey && ADNOVE_CONFIG.messages[customMsgKey] 
    ? ADNOVE_CONFIG.messages[customMsgKey] 
    : ADNOVE_CONFIG.whatsappBaseMessage;
    
  return `https://wa.me/${ADNOVE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Initialize Event Listeners on DOM Load
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Configure all WhatsApp CTA buttons dynamically
  const waButtons = document.querySelectorAll("[data-wa-action]");
  waButtons.forEach(button => {
    const actionKey = button.getAttribute("data-wa-action");
    button.setAttribute("href", getWhatsAppUrl(actionKey));
    button.setAttribute("target", "_blank");
    button.setAttribute("rel", "noopener noreferrer");
  });

  // Configure floating & header WhatsApp buttons
  const globalWaLinks = document.querySelectorAll(".js-wa-link");
  globalWaLinks.forEach(link => {
    link.setAttribute("href", getWhatsAppUrl());
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // Configure Instagram links
  const instaLinks = document.querySelectorAll(".js-insta-link");
  instaLinks.forEach(link => {
    link.setAttribute("href", ADNOVE_CONFIG.instagramUrl);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.innerHTML = isOpen ? "&#x2715;" : "&#x2630;";
    });

    // Close menu when clicking links
    navMenu.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = "&#x2630;";
      });
    });
  }

  // 3. Accessible FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      
      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove("active");
        const otherBtn = otherItem.querySelector(".faq-question");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      
      // Toggle current item
      if (!isOpen) {
        item.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 4. Scroll Reveal Animations (Lightweight IntersectionObserver)
  const revealElements = document.querySelectorAll(".step-card, .service-card, .timeline-step, .pricing-card, .comparison-card");
  
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      revealObserver.observe(el);
    });
  }
});
