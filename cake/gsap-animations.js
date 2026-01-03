// GSAP Premium Animations for Beleniss Cake Website
// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);
if (typeof ScrollToPlugin !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin);
}

// Prevent flash of unstyled content
gsap.set("body", { visibility: "visible" });

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================

// Navbar entrance animation
gsap.from(".ftco_navbar", {
  duration: 1.2,
  y: -100,
  opacity: 0,
  ease: "power3.out",
  delay: 0.2
});

// Navbar links stagger animation
gsap.from(".navbar-nav .nav-item", {
  duration: 0.8,
  y: -30,
  opacity: 0,
  stagger: 0.1,
  ease: "power2.out",
  delay: 0.5
});

// Hero slider text animations
const heroTextAnimation = () => {
  const activeSlide = document.querySelector(".owl-item.active .slider-text");
  
  if (activeSlide) {
    const subheading = activeSlide.querySelector(".subheading");
    const heading = activeSlide.querySelector("h1");
    
    // Reset and animate subheading
    if (subheading) {
      gsap.fromTo(subheading, 
        { y: 50, opacity: 0 },
        {
          duration: 1.2,
          y: 0,
          opacity: 1,
          ease: "power3.out",
          delay: 0.3
        }
      );
    }
    
    // Reset and animate heading
    if (heading) {
      gsap.fromTo(heading,
        { y: 50, opacity: 0 },
        {
          duration: 1.2,
          y: 0,
          opacity: 1,
          ease: "power3.out",
          delay: 0.5
        }
      );
    }
  }
};

// Initialize hero animations when slider is ready
setTimeout(() => {
  heroTextAnimation();
  
  // Re-animate on slider change using Owl Carousel events
  const slider = document.querySelector(".home-slider");
  if (slider && typeof jQuery !== 'undefined') {
    jQuery(slider).on('changed.owl.carousel', function(event) {
      heroTextAnimation();
    });
  }
}, 800);

// Featured section animations
gsap.from(".featured-menus", {
  scrollTrigger: {
    trigger: ".featured",
    start: "top 80%",
    end: "bottom 20%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 60,
  opacity: 0,
  stagger: 0.2,
  ease: "power3.out"
});

// Featured images hover effect
document.querySelectorAll(".featured-menus").forEach((item) => {
  const img = item.querySelector(".menu-img");
  
  item.addEventListener("mouseenter", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1.1,
      ease: "power2.out"
    });
  });
  
  item.addEventListener("mouseleave", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1,
      ease: "power2.out"
    });
  });
});

// ============================================
// ABOUT SECTION ANIMATIONS
// ============================================

gsap.from(".intro_subtitle", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  x: -50,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".intro_title h2", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%",
    toggleActions: "play none none reverse",
    onEnter: () => {
      document.querySelector(".intro_title h2")?.classList.add("animated");
    }
  },
  duration: 1.2,
  x: -50,
  opacity: 0,
  ease: "power3.out",
  delay: 0.2
});

gsap.from(".intro_text", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out",
  delay: 0.4
});

gsap.from(".intro_image", {
  scrollTrigger: {
    trigger: ".intro",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1.2,
  scale: 0.8,
  opacity: 0,
  stagger: 0.2,
  ease: "power3.out",
  delay: 0.6
});

// ============================================
// COUNTER SECTION ANIMATIONS
// ============================================

gsap.from(".counter-wrap", {
  scrollTrigger: {
    trigger: "#section-counter",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 50,
  opacity: 0,
  stagger: 0.15,
  ease: "power3.out"
});

// Counter number animation with GSAP
const animateCounters = () => {
  const counters = document.querySelectorAll(".number");
  
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-number"));
    const obj = { value: 0 };
    
    ScrollTrigger.create({
      trigger: counter,
      start: "top 80%",
      onEnter: () => {
        gsap.to(obj, {
          value: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            counter.textContent = Math.ceil(obj.value);
          }
        });
      }
    });
  });
};

animateCounters();

// ============================================
// GALLERY SECTION ANIMATIONS
// ============================================

gsap.from("#gallery .heading-section h2", {
  scrollTrigger: {
    trigger: "#gallery",
    start: "top 80%",
    toggleActions: "play none none reverse",
    onEnter: () => {
      document.querySelector("#gallery .heading-section h2")?.classList.add("animated");
    }
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

// Gallery images reveal animation
gsap.from(".gallery__pic", {
  scrollTrigger: {
    trigger: "#gallery .container-fluid",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  scale: 0.8,
  opacity: 0,
  stagger: {
    amount: 0.6,
    grid: "auto",
    from: "start"
  },
  ease: "power3.out"
});

// Gallery image hover effects
document.querySelectorAll(".gallery__pic").forEach((pic) => {
  const img = pic.querySelector("img");
  
  pic.addEventListener("mouseenter", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1.15,
      ease: "power2.out"
    });
    gsap.to(pic, {
      duration: 0.3,
      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      ease: "power2.out"
    });
  });
  
  pic.addEventListener("mouseleave", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1,
      ease: "power2.out"
    });
    gsap.to(pic, {
      duration: 0.3,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      ease: "power2.out"
    });
  });
});

// ============================================
// MENU SECTION ANIMATIONS
// ============================================

gsap.from("#menu .heading-section h2", {
  scrollTrigger: {
    trigger: "#menu",
    start: "top 80%",
    toggleActions: "play none none reverse",
    onEnter: () => {
      document.querySelector("#menu .heading-section h2")?.classList.add("animated");
    }
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".heading-menu", {
  scrollTrigger: {
    trigger: "#menu",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 30,
  opacity: 0,
  stagger: 0.2,
  ease: "power3.out"
});

gsap.from(".menus", {
  scrollTrigger: {
    trigger: "#menu",
    start: "top 70%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  x: -50,
  opacity: 0,
  stagger: 0.1,
  ease: "power3.out"
});

// Menu items hover effects
document.querySelectorAll(".menus").forEach((menu) => {
  menu.addEventListener("mouseenter", () => {
    gsap.to(menu, {
      duration: 0.4,
      x: 10,
      ease: "power2.out"
    });
    gsap.to(menu.querySelector(".menu-img"), {
      duration: 0.4,
      scale: 1.05,
      ease: "power2.out"
    });
  });
  
  menu.addEventListener("mouseleave", () => {
    gsap.to(menu, {
      duration: 0.4,
      x: 0,
      ease: "power2.out"
    });
    gsap.to(menu.querySelector(".menu-img"), {
      duration: 0.4,
      scale: 1,
      ease: "power2.out"
    });
  });
});

// ============================================
// TESTIMONIAL SECTION ANIMATIONS
// ============================================

gsap.from(".heading-section-white", {
  scrollTrigger: {
    trigger: "#testimonial",
    start: "top 80%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".testimony-wrap", {
  scrollTrigger: {
    trigger: "#testimonial",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  scale: 0.9,
  opacity: 0,
  stagger: 0.15,
  ease: "power3.out"
});

// ============================================
// CHEF SECTION ANIMATIONS
// ============================================

gsap.from("#chef .heading-section h2", {
  scrollTrigger: {
    trigger: "#chef",
    start: "top 80%",
    toggleActions: "play none none reverse",
    onEnter: () => {
      document.querySelector("#chef .heading-section h2")?.classList.add("animated");
    }
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".staff", {
  scrollTrigger: {
    trigger: "#chef",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1.2,
  y: 60,
  opacity: 0,
  stagger: 0.2,
  ease: "power3.out"
});

// Chef card hover effects
document.querySelectorAll(".staff").forEach((staff) => {
  const img = staff.querySelector(".img");
  
  staff.addEventListener("mouseenter", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1.1,
      ease: "power2.out"
    });
    gsap.to(staff, {
      duration: 0.4,
      y: -10,
      ease: "power2.out"
    });
  });
  
  staff.addEventListener("mouseleave", () => {
    gsap.to(img, {
      duration: 0.6,
      scale: 1,
      ease: "power2.out"
    });
    gsap.to(staff, {
      duration: 0.4,
      y: 0,
      ease: "power2.out"
    });
  });
});

// ============================================
// ORDER SECTION ANIMATIONS
// ============================================

gsap.from("#order .heading-section", {
  scrollTrigger: {
    trigger: "#order",
    start: "top 80%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from("#order .form-group", {
  scrollTrigger: {
    trigger: "#order",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 0.8,
  x: -30,
  opacity: 0,
  stagger: 0.1,
  ease: "power3.out"
});

// Form input focus animations
document.querySelectorAll("#order input, #order select").forEach((input) => {
  input.addEventListener("focus", () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1.02,
      ease: "power2.out"
    });
  });
  
  input.addEventListener("blur", () => {
    gsap.to(input, {
      duration: 0.3,
      scale: 1,
      ease: "power2.out"
    });
  });
});

// Button hover effect
const orderButton = document.querySelector("#order .btn-primary");
if (orderButton) {
  orderButton.addEventListener("mouseenter", () => {
    gsap.to(orderButton, {
      duration: 0.3,
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(200, 169, 126, 0.4)",
      ease: "power2.out"
    });
  });
  
  orderButton.addEventListener("mouseleave", () => {
    gsap.to(orderButton, {
      duration: 0.3,
      scale: 1,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      ease: "power2.out"
    });
  });
}

// ============================================
// BLOG SECTION ANIMATIONS
// ============================================

gsap.from("#blog .heading-section h2", {
  scrollTrigger: {
    trigger: "#blog",
    start: "top 80%",
    toggleActions: "play none none reverse",
    onEnter: () => {
      document.querySelector("#blog .heading-section h2")?.classList.add("animated");
    }
  },
  duration: 1,
  y: 30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".single-cat-widget", {
  scrollTrigger: {
    trigger: "#blog",
    start: "top 75%",
    toggleActions: "play none none reverse"
  },
  duration: 1.2,
  y: 60,
  opacity: 0,
  stagger: 0.2,
  ease: "power3.out"
});

// Blog card hover effects
document.querySelectorAll(".single-cat-widget").forEach((widget) => {
  widget.addEventListener("mouseenter", () => {
    gsap.to(widget, {
      duration: 0.5,
      y: -15,
      scale: 1.02,
      ease: "power2.out"
    });
  });
  
  widget.addEventListener("mouseleave", () => {
    gsap.to(widget, {
      duration: 0.5,
      y: 0,
      scale: 1,
      ease: "power2.out"
    });
  });
});

// ============================================
// FOOTER ANIMATIONS
// ============================================

gsap.from(".ftco-footer-widget", {
  scrollTrigger: {
    trigger: ".ftco-footer",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  duration: 1,
  y: 40,
  opacity: 0,
  stagger: 0.15,
  ease: "power3.out"
});

gsap.from(".open-hours li", {
  scrollTrigger: {
    trigger: ".ftco-footer",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  duration: 0.8,
  y: 20,
  opacity: 0,
  stagger: 0.08,
  ease: "power2.out"
});

gsap.from(".thumb-menu.img", {
  scrollTrigger: {
    trigger: ".ftco-footer",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  duration: 0.8,
  scale: 0.95,
  opacity: 0,
  stagger: 0.08,
  ease: "power2.out"
});

gsap.from(".subscribe-form .form-control", {
  scrollTrigger: {
    trigger: ".ftco-footer",
    start: "top 85%",
    toggleActions: "play none none reverse"
  },
  duration: 0.8,
  y: 20,
  opacity: 0,
  stagger: 0.08,
  ease: "power2.out"
});

gsap.from(".developer-credit", {
  scrollTrigger: {
    trigger: ".ftco-footer",
    start: "bottom bottom"
  },
  duration: 1,
  y: 20,
  opacity: 0,
  ease: "power3.out"
});

// ============================================
// NAVBAR SCROLL ANIMATIONS
// ============================================

let lastScroll = 0;
const navbar = document.querySelector(".ftco_navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;
  
  if (window.innerWidth > 991) {
    // Desktop behavior
    if (currentScroll > 150) {
      if (!navbar.classList.contains("scrolled")) {
        gsap.to(navbar, {
          duration: 0.5,
          top: 0,
          paddingTop: 15,
          paddingBottom: 15,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          ease: "power2.out"
        });
        navbar.classList.add("scrolled");
      }
    } else {
      if (navbar.classList.contains("scrolled")) {
        gsap.to(navbar, {
          duration: 0.5,
          top: 20,
          paddingTop: 20,
          paddingBottom: 20,
          backgroundColor: "transparent",
          backdropFilter: "blur(0px)",
          ease: "power2.out"
        });
        navbar.classList.remove("scrolled");
      }
    }
  } else {
    // Mobile behavior - always show background
    if (currentScroll > 50) {
      if (!navbar.classList.contains("scrolled")) {
        navbar.classList.add("scrolled");
      }
    }
  }
  
  lastScroll = currentScroll;
});

// Navbar link hover effects (desktop only)
if (window.innerWidth > 991) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      gsap.to(link, {
        duration: 0.3,
        y: -2,
        ease: "power2.out"
      });
    });
    
    link.addEventListener("mouseleave", () => {
      gsap.to(link, {
        duration: 0.3,
        y: 0,
        ease: "power2.out"
      });
    });
  });
}

// ============================================
// HAMBURGER MENU ANIMATIONS
// ============================================

const hamburger = document.querySelector(".hamburger-menu");
const navCollapse = document.querySelector("#ftco-nav");
const navLinks = document.querySelectorAll(".navbar-nav .nav-item");

// Hamburger toggle animation
if (hamburger) {
  // Listen to Bootstrap collapse events
  if (navCollapse) {
    navCollapse.addEventListener("show.bs.collapse", function() {
      hamburger.classList.add("active");
      // Animate menu items in
      gsap.fromTo(navLinks, 
        { x: -30, opacity: 0 },
        {
          duration: 0.5,
          x: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.1
        }
      );
    });
    
    navCollapse.addEventListener("hide.bs.collapse", function() {
      hamburger.classList.remove("active");
      // Animate menu items out
      gsap.to(navLinks, {
        duration: 0.3,
        x: -30,
        opacity: 0,
        stagger: 0.05,
        ease: "power2.in"
      });
    });
  }
  
  // Close menu when clicking on a link (mobile)
  if (window.innerWidth <= 991) {
    navLinks.forEach((link) => {
      const anchor = link.querySelector("a");
      if (anchor) {
        anchor.addEventListener("click", () => {
          setTimeout(() => {
            if (hamburger && typeof jQuery !== 'undefined') {
              jQuery(navCollapse).collapse('hide');
            }
          }, 300);
        });
      }
    });
  }
  
  // Close menu when clicking outside (mobile)
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 991) {
      if (hamburger && navCollapse && 
          !hamburger.contains(e.target) && 
          !navCollapse.contains(e.target) && 
          navCollapse.classList.contains("show")) {
        if (typeof jQuery !== 'undefined') {
          jQuery(navCollapse).collapse('hide');
        }
      }
    }
  });
}

// Hamburger hover effect
if (hamburger && window.innerWidth > 991) {
  hamburger.addEventListener("mouseenter", () => {
    gsap.to(hamburger, {
      duration: 0.3,
      scale: 1.1,
      ease: "power2.out"
    });
  });
  
  hamburger.addEventListener("mouseleave", () => {
    gsap.to(hamburger, {
      duration: 0.3,
      scale: 1,
      ease: "power2.out"
    });
  });
}

const setActiveNav = (hash) => {
  const items = document.querySelectorAll(".navbar-nav .nav-item");
  items.forEach((li) => li.classList.remove("active"));
  const link = document.querySelector(`.navbar-nav a[href="${hash}"]`);
  if (link && link.parentElement) {
    link.parentElement.classList.add("active");
  }
};

ScrollTrigger.create({
  trigger: "body",
  start: "top top",
  end: "top+=200 top",
  onEnter: () => setActiveNav("#"),
  onEnterBack: () => setActiveNav("#")
});

["#about","#gallery","#menu","#testimonial","#chef","#order","#blog"].forEach((id) => {
  const el = document.querySelector(id);
  if (el) {
    ScrollTrigger.create({
      trigger: el,
      start: "top center",
      end: "bottom center",
      onEnter: () => setActiveNav(id),
      onEnterBack: () => setActiveNav(id)
    });
  }
});

// ============================================
// SMOOTH SCROLL ANIMATIONS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    
    if (target) {
      const targetPosition = target.offsetTop - 80;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// PARALLAX EFFECTS
// ============================================

gsap.utils.toArray(".slider-item").forEach((item) => {
  gsap.to(item, {
    scrollTrigger: {
      trigger: item,
      start: "top top",
      end: "bottom top",
      scrub: true
    },
    y: 100,
    ease: "none"
  });
});

gsap.utils.toArray(".ftco-section").forEach((sec) => {
  const h2 = sec.querySelector(".heading-section h2");
  if (h2) {
    gsap.from(h2, {
      scrollTrigger: {
        trigger: sec,
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      duration: 1,
      y: 30,
      opacity: 0,
      ease: "power3.out"
    });
  }
});

// ============================================
// CURSOR FOLLOW EFFECT (Premium Touch - Desktop Only)
// ============================================

if (window.innerWidth > 768) {
  const cursor = document.createElement("div");
  cursor.className = "gsap-cursor";
  cursor.style.cssText = `
    width: 20px;
    height: 20px;
    border: 2px solid #c8a97e;
    border-radius: 50%;
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    display: none;
    transition: transform 0.1s ease;
    mix-blend-mode: difference;
  `;

  document.body.appendChild(cursor);

  document.addEventListener("mousemove", (e) => {
    cursor.style.display = "block";
    gsap.to(cursor, {
      duration: 0.3,
      x: e.clientX - 10,
      y: e.clientY - 10,
      ease: "power2.out"
    });
  });

  // Cursor hover effects on interactive elements
  const interactiveElements = document.querySelectorAll(
    "a, button, .nav-link, .featured-menus, .gallery__pic, .menus, .staff, .single-cat-widget"
  );

  interactiveElements.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursor, {
        duration: 0.3,
        scale: 1.5,
        ease: "power2.out"
      });
    });
    
    el.addEventListener("mouseleave", () => {
      gsap.to(cursor, {
        duration: 0.3,
        scale: 1,
        ease: "power2.out"
      });
    });
  });
}

// ============================================
// LOADING ANIMATION
// ============================================

const loader = document.querySelector(".gsap-loader");

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  
  // Hide loader with animation
  if (loader) {
    gsap.to(loader, {
      duration: 0.8,
      opacity: 0,
      ease: "power2.out",
      onComplete: () => {
        loader.classList.add("hidden");
      }
    });
  }
  
  // Fade in page content
  gsap.from("body", {
    duration: 0.5,
    opacity: 0,
    ease: "power2.out",
    delay: 0.3
  });
});

// ============================================
// RESPONSIVE ADJUSTMENTS
// ============================================

// Reduce animation intensity on mobile for better performance
if (window.innerWidth < 768) {
  gsap.config({
    force3D: false
  });
  
  // Disable parallax on mobile
  ScrollTrigger.getAll().forEach(trigger => {
    if (trigger.vars && trigger.vars.scrub) {
      trigger.kill();
    }
  });
}
