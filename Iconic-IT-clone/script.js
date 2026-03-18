// Product Data
const products = [
   {
            id: 1,
            brand: "HP",
            name: "HP 240 G10 Laptop",
            specs: ["Intel Core i5-13th Gen", "16GB RAM", "512GB SSD", "14\" FHD Display", "Intel Iris Xe Graphics", "Windows 11 Home"],
            badge: "Best Seller",
            category: "new-laptops",
            image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRZTWJf4rsS-RvV6-ovaL92S79DurMo-eQAdgT3Yo_vh8B0Dfo"
        },
        {
            id: 2,
            brand: "Dell",
            name: "Dell Latitude 5450 Laptop",
            specs: ["Intel Core i7-13th Gen", "16GB RAM", "512GB SSD", "14\" FHD Display", "Intel Arc Graphics", "Windows 11 Pro"],
            badge: "Premium",
            category: "new-laptops",
            image: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/latitude-notebooks/latitude-14-5450-laptop/mg/notebook-latitude-14-5450nt-gallery-6.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=553&qlt=100,1&resMode=sharp2&size=553,402&chrss=full"
        },
        {
            id: 3,
            brand: "Lenovo",
            name: "Lenovo Legion Pro 7i Gen 10",
            specs: ["Intel core Ultra 9 275HX", "upto 64GB RAM", "upto 2TB SSD", "16\" 240Hz refresh rate", "Backlit Keyboard", "Windows 11 Home"],
            badge: "Power Performer",
            category: "new-laptops",
            image: "https://cdn.mos.cms.futurecdn.net/S2awnLAmBMX5ZNzeteiwpP.jpg"
        },
        {
            id: 4,
            brand: "Samsung",
            name: "Samsung Galaxy Tab S11 Ultra",
            specs: ["MediaTek Dimensity 9400+", "16GB RAM", "upto 1TB SSD", "14.6\" 120Hz refresh rate", "13MP + 8MP rear Cameras", "single 12MP ultra-wide front camera"," hexagon-shaped S Pen"],
            badge: "New",
            category: "new-laptops",
            image: "https://images.indianexpress.com/2025/09/WABeta-7.jpg?w=1200"
        },
        {
            id: 5,
            brand: "Microsoft",
            name: "Microsoft Surface Laptop 7th Edition",
            specs: ["Snapdragon X Plus", "16GB RAM", "1TB SSD", "15\" ", "120Hz dynamic refresh rate", "precision haptic touchpad"],
            badge: "Copilot Key",
            category: "new-laptops",
            image: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/surface-laptop-7th-edition-non-color-og-twitter-image?scl=1"
        },
        {
            id: 6,
            brand: "Apple",
            name: "MacBook Air M2",
            specs: ["Apple M2 Chip", "8GB Unified Memory", "256GB SSD", "13.6\" Liquid Retina", "18hr Battery Life", "macOS Ventura"],
            badge: "Premium",
            category: "new-laptops",
            image: "https://image.sggp.org.vn/w1000/Uploaded/2026/yfsgf/2022_07_30/acc89nhchucca3pmacc80nhicc80nh2022-07-30lucc81c200843_LOAJ.png.webp"
        },
        {
            id: 7,
            brand: "HP",
            name: "HP Victus Gaming Laptop",
            specs: ["Intel Core i5-12th Gen", "16GB RAM", "512GB SSD", "15.6\" FHD 144Hz", "NVIDIA RTX 3050", "Windows 11 Home"],
            badge: "Gaming",
            category: "new-laptops",
            image: "https://in-media.apjonlinecdn.com/catalog/product/C/9/C91SXPA-3_T1762275242.png"
        },
        {
            id: 8,
            brand: "Acer",
            name: "Acer Aspire 7 Gaming",
            specs: ["Intel Core i5-12th Gen", "8GB RAM", "512GB SSD", "15.6\" FHD Display", "NVIDIA GTX 1650", "Windows 11 Home"],
            badge: "Gaming",
            category: "new-laptops",
            image: "https://laptopmedia.com/wp-content/uploads/2023/03/4-8.jpg"
        },
        {
            id: 9,
            brand: "HP",
            name: "HPE DL380",
            specs: ["Intel Xeon-Silver Gen11 ", "32GB RAM", "1TB SSD", "96W SS Battery","3 Years NBD Support" ],
            badge: "Hot Deal",
            category: "new-laptops",
            image: "https://assets.ext.hpe.com/is/image/hpedam/s00012714?$zoom$"
        }
];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Remove loader
    setTimeout(() => {
        gsap.to('.loader', {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                document.querySelector('.loader').style.display = 'none';
                initAnimations();
            }
        });
    }, 2000);

    // Create particles
    createParticles();
    
    // Render products
    renderProducts();
    
    // Initialize cursor
    initCursor();
});

// Create Particles
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        container.appendChild(particle);
    }
}

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    products.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.badge}</span>
                
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-specs">
                    ${product.specs.map(spec => `<span class="spec-tag">${spec}</span>`).join('')}
                </div>
            </div>
        `;
        grid.appendChild(card);
        
        // Animate in
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power3.out"
        });
    });
}

// GSAP Animations
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero animations
    gsap.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out"
    });

    gsap.to('.hero h1', {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 0.4,
        ease: "power3.out"
    });

    gsap.to('.hero p', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "power3.out"
    });

    gsap.to('.hero-buttons', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.8,
        ease: "power3.out"
    });

    gsap.to('.hero-image', {
        opacity: 1,
        x: 0,
        duration: 1.2,
        delay: 0.5,
        ease: "power3.out"
    });

    gsap.to('.scroll-indicator', {
        opacity: 1,
        duration: 1,
        delay: 1.5
    });

    // Scroll triggers
    gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out"
        });
    });

    gsap.from('.about-image', {
        scrollTrigger: {
            trigger: '.about',
            start: "top 70%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.about-content > *', {
        scrollTrigger: {
            trigger: '.about-content',
            start: "top 70%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
    });

    gsap.utils.toArray('.contact-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            x: -30,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out"
        });
    });

    // Navbar scroll effect
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: '.navbar' }
    });
}

// Custom Cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX - 10,
                y: e.clientY - 10,
                duration: 0.1
            });
            
            gsap.to(follower, {
                x: e.clientX - 20,
                y: e.clientY - 20,
                duration: 0.3
            });
        });

        document.querySelectorAll('a, button, .product-card, .service-card').forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(cursor, { scale: 1.5, opacity: 0.5 });
                gsap.to(follower, { scale: 1.5, opacity: 0.2 });
            });
            
            el.addEventListener('mouseleave', () => {
                gsap.to(cursor, { scale: 1, opacity: 1 });
                gsap.to(follower, { scale: 1, opacity: 1 });
            });
        });
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    // Toggle active classes
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}


// Handle Contact Form
function handleSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Regex patterns
    const namePattern = /^[A-Za-z\s]{4,}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;

    // NAME VALIDATION
    if (!namePattern.test(name)) {
        alert("Name must contain only letters and be at least 4 characters long.");
        return;
    }

    // EMAIL VALIDATION
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // PHONE VALIDATION
    if (!phonePattern.test(phone)) {
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    // MESSAGE VALIDATION
    if (message.length < 5) {
        alert("Message must be at least 5 characters long.");
        return;
    }

    // WhatsApp message
    const text =
`*New Costumer Enquiry - ICONIC IT*

Name: ${name}
Email: ${email}
Phone: ${phone}
Message:${message}`;

    const encodedText = encodeURIComponent(text);

    const url = `https://wa.me/918951819665?text=${encodedText}`;

    window.open(url, "_blank");

    // Reset form
    document.getElementById("contactForm").reset();
}



// Handle Newsletter
function handleNewsletter(e) {
    e.preventDefault();

    const emailInput = document.getElementById("Email");
    const btn = document.getElementById("newsletterBtn");
    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    btn.classList.add("loading");
    btn.disabled = true;

    const subject = "Customer Requirement - ICONIC IT";
    const body = `Hello ICONIC IT,

    My Email: ${email}

    I would like to know more about your products and services.
    Please contact Me,
    
    Thank You.`;

    const mailtoLink =
        `mailto:shobha@iconic-it.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
        window.location.href = mailtoLink;

        btn.classList.remove("loading");
        btn.disabled = false;
        emailInput.value = "";
    }, 900);
}





// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: { y: target, offsetY: 80 },
                ease: "power3.inOut"
            });
            
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Parallax effect for hero shapes
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        gsap.to(shape, {
            x: x * speed,
            y: y * speed,
            duration: 1,
            ease: "power2.out"
        });
    });
});


