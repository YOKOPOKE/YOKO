// Init AOS with Mirror enabled for re-animation on scroll
AOS.init({
    once: false, // Allows repeating
    mirror: true, // Animates when scrolling back up
    offset: 40,   // Trigger sooner (less scrolling needed)
    duration: 600, // Faster animations (snappier)
    throttleDelay: 99, // Improve scroll performance
    disableMutationObserver: true, // Performance boost restored
});

// --- 3D TILT INIT ---
function initTilt() {
    // Optimization: ONLY apply to the Hero Image, NOT every single ingredient card.
    // Applying to 50+ cards was causing the lag.
    if (typeof VanillaTilt !== 'undefined') {
        const heroImage = document.querySelector("#hero-image-container");
        if (heroImage) {
            VanillaTilt.init(heroImage, {
                max: 10,
                speed: 400,
                glare: true,
                "max-glare": 0.4,
                gyroscope: false
            });
        }
    }
}

// --- MENU DATA ---
const menu = {
    bases: [
        { id: 'b1', name: 'Arroz Gohan', icon: '🍚' },
        { id: 'b2', name: 'Arroz Integral', icon: '🌾' },
        { id: 'b3', name: 'Quinoa Mix', icon: '🥣' },
        { id: 'b4', name: 'Lechuga', icon: '🥬' }
    ],
    proteins: [
        { id: 'p1', name: 'Salmón', price: 0, icon: '🐟' },
        { id: 'p2', name: 'Atún', price: 0, icon: '🐟' },
        { id: 'p3', name: 'Pollo Teriyaki', price: 0, icon: '🍗' },
        { id: 'p4', name: 'Camarón', price: 20, icon: '🦐' },
        { id: 'p5', name: 'Tofu', price: 0, icon: '🧊' }
    ],
    mixins: [
        { name: 'Pepino', icon: '🥒' },
        { name: 'Edamame', icon: '🫛' },
        { name: 'Zanahoria', icon: '🥕' },
        { name: 'Piña', icon: '🍍' },
        { name: 'Mango', icon: '🥭' },
        { name: 'Aguacate', icon: '🥑' },
        { name: 'Elote', icon: '🌽' },
        { name: 'Cebolla', icon: '🧅' }
    ],
    sauces: [
        { name: 'Ponzu', icon: '🍋' },
        { name: 'Spicy Mayo', icon: '🌶️' },
        { name: 'Anguila', icon: '🍯' },
        { name: 'Soya Limón', icon: '🥢' },
        { name: 'Chipotle', icon: '🔥' }
    ],
    toppings: [
        { name: 'Ajonjolí', icon: '🌰' },
        { name: 'Nori', icon: '🍙' },
        { name: 'Cebolla Crispy', icon: '🧅' },
        { name: 'Ajo Crispy', icon: '🧄' },
        { name: 'Cacahuate', icon: '🥜' }
    ]
};

// --- PRODUCT CONFIGURATION ---
const PRODUCT_TYPES = {
    BOWL: 'bowl',
    BURGER: 'burger'
};

const SIZE_CONFIG = {
    small: {
        name: 'Pequeño',
        basePrice: 120,
        maxProteins: 1,
        mixins: 3,
        sauces: 2,
        priceMixin: 10,
        priceSauce: 10
    },
    medium: {
        name: 'Mediano',
        basePrice: 170,
        maxProteins: 1,
        mixins: 4,
        sauces: 2,
        priceMixin: 10,
        priceSauce: 10
    },
    large: {
        name: 'Grande',
        basePrice: 220,
        maxProteins: 2,
        mixins: 5,
        sauces: 3,
        priceMixin: 10,
        priceSauce: 10
    },
    regular: {
        name: 'Regular',
        basePrice: 150,
        maxProteins: 1,
        mixins: 3,
        sauces: 2,
        priceMixin: 10,
        priceSauce: 10
    }
};

// Burger-specific menu
const burgerMenu = {
    bases: [
        { id: 'b1', name: 'Pan de Arroz', icon: '🍙' },
        { id: 'b2', name: 'Alga Nori Crocante', icon: '🌿' }
    ],
    proteins: [
        { id: 'p1', name: 'Salmón Ahumado', price: 0, icon: '🐟' },
        { id: 'p2', name: 'Camarón Tempura', price: 20, icon: '🦐' },
        { id: 'p3', name: 'Pollo Katsu', price: 0, icon: '🍗' },
        { id: 'p4', name: 'Atún Sellado', price: 0, icon: '🐟' }
    ],
    mixins: [
        { name: 'Aguacate', icon: '🥑' },
        { name: 'Pepino', icon: '🥒' },
        { name: 'Zanahoria', icon: '🥕' },
        { name: 'Cebolla Morada', icon: '🧅' },
        { name: 'Queso Crema', icon: '🧀' },
        { name: 'Mango', icon: '🥭' },
        { name: 'Lechuga', icon: '🥬' },
        { name: 'Tomate', icon: '🍅' }
    ],
    sauces: [
        { name: 'Spicy Mayo', icon: '🌶️' },
        { name: 'Anguila', icon: '🍯' },
        { name: 'Teriyaki', icon: '🍯' },
        { name: 'Wasabi Mayo', icon: '🔥' },
        { name: 'Chipotle', icon: '🌶️' }
    ],
    toppings: [
        { name: 'Ajonjolí', icon: '🌰' },
        { name: 'Nori Crispy', icon: '🍙' },
        { name: 'Cebolla Crispy', icon: '🧅' },
        { name: 'Tempura Flakes', icon: '✨' },
        { name: 'Masago', icon: '🥚' }
    ]
};

// Current product selection (Bowl pre-selected to match UI)
let currentProduct = {
    type: 'bowl',    // 'bowl' | 'burger' - Bowl pre-selected
    size: null,      // 'small' | 'medium' | 'large' | 'regular'
    basePrice: 170,
    limits: {
        mixins: 4,
        sauces: 2,
        priceMixin: 10,
        priceSauce: 10
    }
};

const LIMITS = {
    mixins: 4,
    sauces: 2,
    priceMixin: 10, // Costo extra por mixin
    priceSauce: 10  // Costo extra por salsa
};

let currentOrder = {
    base: null,
    proteins: [],
    mixins: [],
    sauces: [],
    toppings: []
};

/* End of initial currentOrder */

const BASE_PRICE = 170;

// --- PRODUCT SELECTION FUNCTIONS ---
function selectProductType(type) {
    currentProduct.type = type;

    // Update UI
    const bowlCard = document.getElementById('product-card-bowl');
    const burgerCard = document.getElementById('product-card-burger');

    if (type === 'bowl') {
        bowlCard.classList.add('border-yoko-primary');
        bowlCard.classList.remove('border-transparent');
        burgerCard.classList.add('border-transparent');
        burgerCard.classList.remove('border-yoko-primary');
    } else {
        burgerCard.classList.add('border-yoko-primary');
        burgerCard.classList.remove('border-transparent');
        bowlCard.classList.add('border-transparent');
        bowlCard.classList.remove('border-yoko-primary');
    }

    playSound('pop');
}

function selectSize(event, size) {
    event.stopPropagation(); // Prevent card click

    currentProduct.size = size;
    const config = SIZE_CONFIG[size];
    currentProduct.basePrice = config.basePrice;
    currentProduct.limits = {
        mixins: config.mixins,
        sauces: config.sauces,
        priceMixin: config.priceMixin,
        priceSauce: config.priceSauce
    };

    // Clear all size buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('border-yoko-primary', 'bg-green-50');
        btn.classList.add('border-transparent', 'bg-gray-100');
    });

    // Highlight selected
    event.currentTarget.classList.add('border-yoko-primary', 'bg-green-50');
    event.currentTarget.classList.remove('border-transparent', 'bg-gray-100');

    // Enable start button
    const startBtn = document.getElementById('start-builder-btn');
    startBtn.disabled = false;
    startBtn.classList.remove('bg-gray-400', 'cursor-not-allowed', 'opacity-50');
    startBtn.classList.add('bg-yoko-primary', 'hover:bg-yoko-dark', 'cursor-pointer');

    playSound('pop');
}

function startBuilder() {
    if (!currentProduct.type || !currentProduct.size) {
        showToast('Selecciona un producto y tamaño', '⚠️');
        return;
    }

    // Hide selector, show builder
    document.getElementById('product-selector').classList.add('hidden');
    document.getElementById('arma-tu-bowl').classList.remove('hidden');

    // Update builder title
    const config = SIZE_CONFIG[currentProduct.size];
    const productName = currentProduct.type === 'bowl' ? 'Poke Bowl' : 'Sushi Burger';
    document.getElementById('builder-title').textContent = `Arma tu ${productName} ${config.name}`;

    // Load menu based on product type
    loadProductMenu();

    // Initialize wizard
    currentStep = 0;
    updateWizardUI();

    // Scroll to builder
    document.getElementById('arma-tu-bowl').scrollIntoView({ behavior: 'smooth' });

    showToast(`${productName} ${config.name} - $${config.basePrice}`, '✅');
}

function loadProductMenu() {
    // This function will dynamically load ingredients for burger if needed
    // For now, we'll use the existing menu for bowls and burgerMenu for burgers
    const activeMenu = currentProduct.type === 'burger' ? burgerMenu : menu;

    // Re-generate wizard steps with the appropriate menu
    // This is handled automatically since we reference the global menu object
}

// --- PERSISTENCE ---
function saveOrderToStorage() {
    localStorage.setItem('yoko_order', JSON.stringify(currentOrder));
    localStorage.setItem('yoko_step', currentStep);
}

function loadOrderFromStorage() {
    const savedOrder = localStorage.getItem('yoko_order');
    const savedStep = localStorage.getItem('yoko_step');

    if (savedOrder) {
        try {
            currentOrder = JSON.parse(savedOrder);
            // Re-render UI based on loaded data
            updateUIState();
            renderSummary();

            // Restore checkbox states/* No change needed here, just verifying logic structure */render)
            // Ideally we re-check boxes after rendering builder
        } catch (e) {
            console.error('Error loading order', e);
        }
    }

    if (savedStep) {
        currentStep = parseInt(savedStep, 10);
        // Ensure bounds
        if (isNaN(currentStep)) currentStep = 0;
    }
}

function initBuilder() {
    loadOrderFromStorage(); // Load data before rendering

    // Select the correct menu based on product type
    const activeMenu = currentProduct.type === 'burger' ? burgerMenu : menu;

    // Render Bases
    const basesContainer = document.getElementById('bases-options');
    if (basesContainer) {
        basesContainer.innerHTML = activeMenu.bases.map(b => `
        <label class="cursor-pointer group h-full block">
            <input type="radio" name="base" class="sr-only ingredient-radio"
                ${currentOrder.base === b.name ? 'checked' : ''}
            onchange="updateOrder('base', '${b.name}', 0, this); flyToCart('${b.icon}', this.parentElement)">
            <div class="bg-white/70 backdrop-blur-md border border-white/50 rounded-xl p-2 lg:p-4 text-center h-full flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:bg-white/90 hover:scale-105 shadow-sm">
                <span class="text-3xl lg:text-4xl mb-1 lg:mb-2 transition-transform group-hover:scale-110 duration-300 drop-shadow-sm">${b.icon}</span>
                <span class="text-xs lg:text-sm font-bold text-gray-800 leading-tight">${b.name}</span>
            </div>
        </label>
`).join('');
    }

    // Render Proteins
    const proteinsContainer = document.getElementById('proteins-options');
    if (proteinsContainer) {
        proteinsContainer.innerHTML = activeMenu.proteins.map(p => {
            const isChecked = currentOrder.proteins.some(i => i.name === p.name);
            return `
        <label class="cursor-pointer group h-full block">
            <input type="checkbox" name="protein" class="sr-only ingredient-checkbox"
            ${isChecked ? 'checked' : ''}
            onchange="if(this.checked) { updateOrder('proteins', '${p.name}', ${p.price}, this); flyToCart('${p.icon}', this.parentElement); } else { flyBackToCard('${p.name}', '${p.icon}', this.parentElement); setTimeout(() => updateOrder('proteins', '${p.name}', ${p.price}, this), 200); }">
            <div class="bg-white/70 backdrop-blur-md border border-white/50 rounded-xl p-2 lg:p-4 text-center h-full flex flex-col items-center justify-center relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:bg-white/90 hover:scale-105 shadow-sm">
                <span class="text-3xl lg:text-4xl mb-1 lg:mb-2 transition-transform group-hover:scale-110 duration-300 drop-shadow-sm">${p.icon}</span>
                <span class="text-xs lg:text-sm font-bold text-gray-800 leading-tight">${p.name}</span>
                ${p.price > 0 ? `<span class="text-[10px] lg:text-xs text-yoko-accent font-bold mt-0.5 lg:mt-1">+ $${p.price}</span>` : ''}
                <i class="fa-solid fa-check-circle text-yoko-accent absolute top-1 right-1 lg:top-2 lg:right-2 opacity-0 check-icon transition text-xs lg:text-base"></i>
            </div>
        </label>
`}).join('');
    }

    // Generic Render for simple lists
    const renderSimple = (id, items, type) => {
        const container = document.getElementById(id);
        if (container) {
            container.innerHTML = items.map(item => {
                const isChecked = currentOrder[type].includes(item.name);
                return `
        <label class="cursor-pointer group h-full block">
            <input type="checkbox" name="${type}" value="${item.name}" class="sr-only ingredient-checkbox ${type}-checkbox"
            ${isChecked ? 'checked' : ''}
            onchange="if(this.checked) { updateOrder('${type}', '${item.name}', 0, this); flyToCart('${item.icon}', this.parentElement); } else { flyBackToCard('${item.name}', '${item.icon}', this.parentElement); setTimeout(() => updateOrder('${type}', '${item.name}', 0, this), 200); }">
            <div class="bg-white/70 backdrop-blur-md border border-white/50 rounded-xl p-2 lg:p-4 flex flex-col items-center justify-center gap-0.5 lg:gap-1 relative overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:bg-white/90 hover:scale-105 shadow-sm">
                <span class="text-2xl lg:text-3xl transition-transform group-hover:scale-110 duration-300 drop-shadow-sm">${item.icon}</span>
                <span class="text-xs lg:text-sm font-bold text-gray-800 leading-tight text-center">${item.name}</span>
                <i class="fa-solid fa-check-circle text-yoko-accent absolute top-1 right-1 opacity-0 check-icon text-[10px] lg:text-sm transition"></i>
            </div>
        </label>
`}).join('');
        }
    };


    renderSimple('mixins-options', activeMenu.mixins, 'mixins');
    renderSimple('sauces-options', activeMenu.sauces, 'sauces');
    renderSimple('toppings-options', activeMenu.toppings, 'toppings');

    // Refresh UI to match loaded state
    updateWizardUI(); // Will set step to loaded step

    // User Request: Always start at top of page on reload
    window.scrollTo(0, 0);
}

// --- FLY TO CART ANIMATION ---
// --- FLY TO CART ANIMATION (GPU ACCELERATED) ---
function flyToCart(textOrIcon, startElement) {
    // Disabled for performance optimization - causes lag on interactions
    return;

    if (!startElement) return;

    // Create flying element
    const flyer = document.createElement('div');
    flyer.innerHTML = textOrIcon;
    flyer.className = 'fixed z-[9999] pointer-events-none text-4xl lg:text-5xl drop-shadow-2xl';

    // STARTING POSITION
    const rect = startElement.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    // Force hardware acceleration layer immediately
    flyer.style.left = '0px';
    flyer.style.top = '0px';
    // Combine positioning translate with centering translate
    flyer.style.transform = `translate3d(${startX}px, ${startY}px, 0) translate(-50%, -50%) scale(1)`;
    // Transition only transform and opacity (cheap properties)
    flyer.style.transition = 'transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 1.2s ease';
    flyer.style.willChange = 'transform, opacity'; // Hint to browser

    document.body.appendChild(flyer);

    // TARGET POSITION
    let targetElement = document.getElementById('total-price');
    if (window.innerWidth < 1024) {
        targetElement = document.getElementById('mobile-total') || targetElement;
    }

    if (targetElement) {
        const targetRect = targetElement.getBoundingClientRect();
        const targetX = targetRect.left + targetRect.width / 2;
        const targetY = targetRect.top + targetRect.height / 2;

        // Animate
        requestAnimationFrame(() => {
            // Use translate3d for GPU path
            flyer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(0.3)`;
            flyer.style.opacity = '0';
        });
    }

    // Cleanup
    setTimeout(() => {
        flyer.remove();
    }, 1200);
}

// --- FLY BACK TO CARD ANIMATION (GPU ACCELERATED) ---
function flyBackToCard(itemName, icon, cardElement) {
    if (!cardElement) return;

    // 1. Find start position
    let summaryTag = document.querySelector(`#live-summary [data-name="${itemName}"]`);
    // Note: If the tag was just removed from DOM by React-like logic, this might fail to find it.
    // However, since we call this BEFORE updateOrder usually (or concurrently), it might still be there.
    // In our inline calls: "flyBack...; setTimeout(updateOrder...)" -> So tag IS there.

    if (!summaryTag && window.innerWidth < 1024) {
        summaryTag = document.querySelector(`#mobile-live-summary [data-name="${itemName}"]`);
    }

    let startX, startY;

    if (summaryTag) {
        const rect = summaryTag.getBoundingClientRect();
        startX = rect.left + rect.width / 2;
        startY = rect.top + rect.height / 2;
    } else {
        // Fallback
        const panel = document.getElementById('desktop-summary-panel') || document.getElementById('mobile-sticky');
        if (panel) {
            const rect = panel.getBoundingClientRect();
            startX = rect.left + 50;
            startY = rect.top + 100;
        } else {
            startX = window.innerWidth;
            startY = window.innerHeight / 2;
        }
    }

    // Create Flyer
    const flyer = document.createElement('div');
    flyer.innerHTML = icon;
    flyer.className = 'fixed z-[9999] pointer-events-none text-2xl drop-shadow-lg';

    // Initial State
    flyer.style.left = '0px';
    flyer.style.top = '0px';
    flyer.style.transform = `translate3d(${startX}px, ${startY}px, 0) translate(-50%, -50%) scale(0.5)`;

    flyer.style.transition = 'transform 1.0s cubic-bezier(0.4, 0, 0.2, 1), opacity 1.0s ease';
    flyer.style.willChange = 'transform, opacity';
    flyer.style.opacity = '1';

    document.body.appendChild(flyer);

    // Target Position
    const targetRect = cardElement.getBoundingClientRect();
    const targetX = targetRect.left + targetRect.width / 2;
    const targetY = targetRect.top + targetRect.height / 2;

    requestAnimationFrame(() => {
        flyer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(1.5)`;
        flyer.style.opacity = '0';
    });

    setTimeout(() => {
        flyer.remove();
    }, 1000);
}

function updateOrder(type, value, price = 0, event) { // Added event param if possible, or use global logic
    // Helper to find clicked element if event not passed directly (onchange limitations)
    // We will assume 'this' context isn't easily passed in inline HTML, 
    // but we can try to find the label that correlates or just pass the event in new HTML generation.
    // For now, let's keep it simple or update HTML generation to pass 'this'.
    // LIMITATION: inline onclick="updateOrder(...)" doesn't pass element easily without `this`.
    // Strategy: We will update HTML generation to pass `this` in next step.

    if (type === 'base') {
        currentOrder.base = value;
        playSound('pop');
    } else {
        const arr = currentOrder[type];
        const index = arr.findIndex(i => typeof i === 'object' ? i.name === value : i === value);

        if (index > -1) {
            // Removing item
            arr.splice(index, 1);
        } else {
            // Adding item 
            if (type === 'proteins') {
                arr.push({ name: value, price: price });
                // Check limit (assuming 1 protein included, or check specific logic)
                // If price is applied (price > 0), warn user.
                if (price > 0) {
                    showToast(`Proteína extra: +$${price}`, '💰');
                } else {
                    showToast(`Agregada: ${value} `, '🐟');
                }
                playSound('pop');
            } else {
                arr.push(value);
                const iconMap = { mixins: '🥗', sauces: '🍯', toppings: '🥜' };
                // Check Limits
                let limit = 99;
                let cost = 0;
                if (type === 'mixins') { limit = LIMITS.mixins; cost = LIMITS.priceMixin; }
                if (type === 'sauces') { limit = LIMITS.sauces; cost = LIMITS.priceSauce; }

                if (arr.length > limit && cost > 0) {
                    showToast(`Costo extra: +$${cost}`, '💰');
                } else {
                    showToast(`Agregado: ${value} `, iconMap[type] || '✅');
                }
                playSound('pop');
            }
        }
    }

    // Optimize: Use requestAnimationFrame to batch DOM updates
    if (updateOrder.rafId) {
        cancelAnimationFrame(updateOrder.rafId);
    }

    updateOrder.rafId = requestAnimationFrame(() => {
        saveOrderToStorage(); // PERSISTENCE SAVE
        updateUIState();

        if (typeof updateWizardUI === 'function') {
            validateStep(); // Check validity
            updateWizardUI(); // Refresh visual state (buttons)
            renderSummary(); // Re-render summary
        } else {
            renderSummary();
        }

        updateOrder.rafId = null;
    });
}

// --- WIZARD LOGIC ---
let currentStep = 0;
const totalSteps = 5;

function updateWizardUI() {
    // Hide all steps first
    for (let i = 0; i < totalSteps; i++) {
        const el = document.getElementById(`step-${i}`);
        if (el) {
            el.classList.add('hidden', 'opacity-0', 'translate-x-10');
            el.classList.remove('block', 'opacity-100', 'translate-x-0');
        }

        // Update labels
        const label = document.getElementById(`step-label-${i}`);
        if (label) {
            if (i === currentStep) {
                label.classList.add('text-yoko-accent');
                label.classList.remove('text-gray-400');
            } else if (i < currentStep) {
                label.classList.add('text-green-600'); // Completed color
                label.classList.remove('text-yoko-accent', 'text-gray-400');
            } else {
                label.classList.add('text-gray-400');
                label.classList.remove('text-yoko-accent', 'text-green-600');
            }
        }
    }

    // Show current step
    const currentEl = document.getElementById(`step-${currentStep}`);
    if (currentEl) {
        currentEl.classList.remove('hidden');
        // Small delay for animation
        setTimeout(() => {
            currentEl.classList.remove('opacity-0', 'translate-x-10');
            currentEl.classList.add('opacity-100', 'translate-x-0');
        }, 50);
    }

    // Button States
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (prevBtn) {
        if (currentStep === 0) {
            prevBtn.disabled = true;
            prevBtn.classList.add('opacity-50', 'cursor-not-allowed');
        } else {
            prevBtn.disabled = false;
            prevBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        }
    }

    if (nextBtn) {
        if (currentStep === totalSteps - 1) {
            // Final Step Logic
            const hasToppings = currentOrder.toppings.length > 0;

            if (hasToppings) {
                if (window.innerWidth < 1024) {
                    // Mobile: Show "Ver Resumen" with Pop
                    nextBtn.innerHTML = 'Ver Resumen <i class="fa-solid fa-receipt ml-2"></i>';
                    nextBtn.classList.remove('bg-gray-400', 'opacity-0', 'pointer-events-none');
                    nextBtn.classList.add('pop-in', 'bg-yoko-accent', 'pointer-events-auto');
                } else {
                    // Desktop: HIDE BUTTON COMPLETELY (User explicitly requested removal)
                    nextBtn.classList.remove('animate-pulse', 'bg-yoko-accent', 'opacity-100', 'pointer-events-auto', 'pop-in', 'bg-yoko-primary');
                    nextBtn.classList.add('bg-gray-400', 'opacity-0', 'pointer-events-none');
                }
            } else {
                // Hide Button Completely if no toppings (User Request)
                nextBtn.classList.remove('animate-pulse', 'bg-yoko-accent', 'opacity-100', 'pointer-events-auto', 'pop-in', 'bg-yoko-primary');
                nextBtn.classList.add('bg-gray-400', 'opacity-0', 'pointer-events-none');
            }
            // Both actions go to summary/cart (once visible)
            nextBtn.onclick = () => scrollToSummaryMove();
        } else {
            nextBtn.innerHTML = 'Siguiente <i class="fa-solid fa-arrow-right ml-2"></i>';
            nextBtn.onclick = () => changeStep(1);
            nextBtn.classList.remove('animate-pulse');
        }
    }

    updateProgressBar();
    validateStep();
}

function changeStep(direction) {
    if (direction === 1 && !validateStep(true)) return; // Block if invalid

    currentStep += direction;
    if (currentStep < 0) currentStep = 0;
    if (currentStep >= totalSteps) currentStep = totalSteps - 1;

    saveOrderToStorage(); // Save new step position
    updateWizardUI();

    // Auto scroll to top of wizard on mobile
    const wizardTop = document.getElementById('navbar').offsetHeight;
    /* window.scrollTo({ top: wizardTop + 200, behavior: 'smooth' }); */
}

function validateStep(shake = false) {
    let isValid = true;
    let msg = '';

    if (currentStep === 0 && !currentOrder.base) {
        isValid = false;
        msg = 'Selecciona una base para continuar';
    } else if (currentStep === 1 && currentOrder.proteins.length === 0) {
        isValid = false;
        msg = 'Selecciona al menos una proteína';
    } else if (currentStep === 4 && currentOrder.toppings.length === 0) {
        // Strict Validation for Toppings (Final Step)
        isValid = false;
        msg = 'Selecciona al menos un topping para finalizar';
    }

    const nextBtn = document.getElementById('next-btn');
    if (!isValid) {
        if (nextBtn) {
            nextBtn.disabled = true;
            nextBtn.classList.add('opacity-50', 'cursor-not-allowed', 'bg-gray-400');
            nextBtn.classList.remove('bg-yoko-primary', 'hover:bg-yoko-dark');
        }
        if (shake && nextBtn) {
            nextBtn.classList.add('animate-pulse'); // Simple shake feedback
            setTimeout(() => nextBtn.classList.remove('animate-pulse'), 500);
            showToast(msg, '⚠️');
        }
    } else {
        if (nextBtn) {
            nextBtn.disabled = false;
            nextBtn.classList.remove('opacity-50', 'cursor-not-allowed', 'bg-gray-400');
            nextBtn.classList.add('bg-yoko-primary', 'hover:bg-yoko-dark');
        }
    }
    return isValid;
}

// Legacy scrollToSummaryMove removed (Duplicate)

function updateProgressBar() {
    // Progress based on current STEP now (Max 100%)
    let progress = Math.min(100, ((currentStep + 1) / totalSteps) * 100);
    const bar = document.getElementById('builder-progress');
    if (bar) bar.style.width = `${progress}%`;
}

function updateUIState() {
    // Update Counts
    const mixinsCount = document.getElementById('mixins-count');
    if (mixinsCount) mixinsCount.innerText = `${currentOrder.mixins.length} `;

    const saucesCount = document.getElementById('sauces-count');
    if (saucesCount) saucesCount.innerText = `${currentOrder.sauces.length} `;

    // NOTE: Removed logic that disabled checkboxes
}

function renderSummary() {
    // Use product-specific base price
    let total = currentProduct.basePrice || BASE_PRICE;
    let missing = [];

    // Helper to find icon
    const getIcon = (type, name) => {
        const item = menu[type].find(i => i.name === name);
        return item ? item.icon : '•';
    };

    let html = '';

    // --- BASE ---
    if (currentOrder.base) {
        const icon = getIcon('bases', currentOrder.base);
        html += `
            <div class="flex items-center justify-between py-1 border-b border-white/10">
                <div class="flex items-center gap-2">
                    <span class="text-lg">${icon}</span>
                    <div>
                        <span class="text-[10px] text-yoko-accent font-bold uppercase tracking-wider block leading-none mb-0.5">Base</span>
                        <div class="font-bold leading-none text-xs text-white/90">${currentOrder.base}</div>
                    </div>
                </div>
            </div>`;
    } else {
        missing.push('Base');
        html += `
            <div class="flex items-center justify-between py-1 border-b border-white/10 opacity-50 border-dashed">
                <div class="flex items-center gap-2">
                    <span class="text-lg grayscale">🍚</span>
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider block leading-none mb-0.5">Base</span>
                        <div class="text-[10px] italic leading-none">Sin seleccionar</div>
                    </div>
                </div>
            </div>`;
    }

    // --- PROTEINS ---
    if (currentOrder.proteins.length > 0) {
        let count = currentOrder.proteins.length;

        let proteinRows = '';
        currentOrder.proteins.forEach((p, idx) => {
            let cost = p.price;
            if (idx > 0) cost += 45;
            total += cost;
            const icon = getIcon('proteins', p.name);
            const priceTag = cost > 0 ? `<span class="text-xs text-yoko-accent font-bold ml-auto">+$${cost}</span>` : '';

            proteinRows += `
                <div class="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition mb-1">
                    <div class="w-8 h-8 rounded-full bg-blue-500/20 text-blue-200 flex items-center justify-center text-sm shrink-0">
                        ${icon}
                    </div>
                    <span class="font-medium text-sm text-white/90">${p.name}</span>
                    ${priceTag}
                </div>`;
        });

        html += `
            <div class="py-2 border-b border-white/10">
                <div class="flex items-center gap-2 mb-2">
                    <span class="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Proteínas</span>
                    <span class="text-[10px] bg-blue-500 text-white px-1.5 rounded-full shadow-sm">${count}</span>
                </div>
                <div class="space-y-0.5">
                    ${proteinRows}
                </div>
            </div>`;
    } else {
        missing.push('Proteína');
    }

    // --- MIXINS / SAUCES / TOPPINGS GENERATOR ---
    const renderSection = (title, type, limit, pricePerExtra, masterIcon, colorClass) => {
        if (currentOrder[type].length > 0) {
            const count = currentOrder[type].length;
            const extra = Math.max(0, count - limit);
            const extraCost = extra * pricePerExtra;
            total += extraCost;

            let rows = '';
            currentOrder[type].forEach(name => {
                const icon = getIcon(type, name);
                rows += `
                <div class="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition mb-1">
                    <div class="w-8 h-8 rounded-full ${colorClass} flex items-center justify-center text-sm shrink-0">
                        ${icon}
                    </div>
                    <span class="font-medium text-sm text-white/90">${name}</span>
                </div>`;
            });

            html += `
                <div class="py-2 border-b border-white/10">
                    <div class="flex justify-between items-center mb-2">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">${title}</span>
                            <span class="text-[10px] bg-white/20 text-white px-1.5 rounded-full shadow-sm">${count}</span>
                        </div>
                        ${extraCost > 0 ? `<span class="text-xs text-yoko-accent font-bold px-2 py-0.5 bg-black/20 rounded">Total Extras: +$${extraCost}</span>` : ''}
                    </div>
                    <div class="space-y-0.5">
                        ${rows}
                    </div>
                </div>`;
        }
    };

    renderSection('Mixins', 'mixins', LIMITS.mixins, LIMITS.priceMixin, '🥗', 'bg-green-500/20 text-green-200');
    renderSection('Salsas', 'sauces', LIMITS.sauces, LIMITS.priceSauce, '🍯', 'bg-yellow-500/20 text-yellow-200');
    renderSection('Toppings', 'toppings', 99, 0, '🥜', 'bg-orange-500/20 text-orange-200');

    // Empty State for Content
    if (!currentOrder.base && currentOrder.proteins.length === 0) {
        html = `
            <div class="flex flex-col items-center justify-center h-40 text-gray-400 opacity-60">
                <i class="fa-solid fa-bowl-food text-4xl mb-3"></i>
                <p>Tu bowl está vacío</p>
            </div>`;
    }


    // SMART SUMMARY FEEDBACK
    const statusDiv = document.getElementById('order-status');
    const orderBtn = document.getElementById('desktop-order-btn');
    const mobileOrderBtn = document.querySelector('#mobile-sticky button');

    // ... (rest of validation logic same as before, essentially) ...
    // Re-implementing compact validation logic to ensure it works with new flow

    if (missing.length > 0) {
        if (statusDiv) {
            statusDiv.className = 'mb-4 bg-orange-500/20 text-orange-200 px-3 py-2 rounded-lg text-xs font-bold border border-orange-500/30 flex items-center gap-2';
            statusDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>Falta: ${missing.join(', ')}</span>`;
        }
        if (orderBtn) {
            orderBtn.disabled = true;
            orderBtn.classList.add('bg-gray-500', 'cursor-not-allowed', 'opacity-70');
            orderBtn.classList.remove('bg-yoko-accent', 'hover:bg-white', 'hover:text-yoko-accent');
        }
        if (mobileOrderBtn) {
            mobileOrderBtn.disabled = true;
            mobileOrderBtn.innerHTML = `Falta ${missing[0]} <i class="fa-solid fa-circle-exclamation ml-1"></i>`;
            mobileOrderBtn.classList.add('bg-gray-500', 'cursor-not-allowed', 'opacity-80', 'text-xs');
            mobileOrderBtn.classList.remove('bg-yoko-accent', 'hover:bg-white', 'hover:text-yoko-accent', 'font-bold');
        }
    } else {
        if (statusDiv) {
            statusDiv.className = 'mb-4 bg-green-500/20 text-green-200 px-3 py-2 rounded-lg text-xs font-bold border border-green-500/30 flex items-center gap-2';
            statusDiv.innerHTML = `<i class="fa-solid fa-check-circle"></i> <span>¡Listo!</span>`;
        }
        if (orderBtn) {
            orderBtn.disabled = false;
            orderBtn.onclick = scrollToSummaryMove; // Go to checkout logic
            orderBtn.innerHTML = `Finalizar Pedido <i class="fa-solid fa-arrow-right ml-2"></i>`;
            orderBtn.classList.remove('bg-gray-500', 'cursor-not-allowed', 'opacity-70');
            orderBtn.classList.add('bg-yoko-accent', 'hover:bg-white', 'hover:text-yoko-accent');
        }
        if (mobileOrderBtn) {
            mobileOrderBtn.disabled = false;
            // Mobile sticky usually just toggles summary, but inside summary it goes to checkout.
            // But the sticky itself is the trigger.
            mobileOrderBtn.innerHTML = `Ver Resumen <i class="fa-solid fa-receipt ml-1"></i>`;
            mobileOrderBtn.classList.remove('bg-gray-500', 'cursor-not-allowed', 'opacity-80', 'text-xs');
            mobileOrderBtn.classList.add('bg-yoko-accent', 'hover:bg-white', 'hover:text-yoko-accent', 'font-bold');
        }
    }

    const liveSummary = document.getElementById('live-summary');
    if (liveSummary) liveSummary.innerHTML = html;

    const mobileLiveSummary = document.getElementById('mobile-live-summary');
    if (mobileLiveSummary) mobileLiveSummary.innerHTML = html; // Sync mobile

    // Update Totals
    const totalEls = document.querySelectorAll('#total-price, #mobile-total');
    totalEls.forEach(el => {
        // Pop animation
        el.classList.remove('pop-price');
        void el.offsetWidth; // trigger reflow
        el.classList.add('pop-price');
        el.innerText = `$${total} `;
    });
}


function sendWhatsAppOrder() {
    // CONFETTI CELEBRATION
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2F5233', '#FF6B6B', '#D4AF37', '#ffffff'] // Brand colors
    });

    setTimeout(() => {
        const totalPrice = document.getElementById('total-price');
        const total = totalPrice ? totalPrice.innerText : '$0';

        let text = `🧾 *NUEVO PEDIDO - YOKO POKE HOUSE* 🧾\n\n`;
        text += `_Hola, quiero pedir un Bowl personalizado:_\n\n`;

        if (currentOrder.base) {
            text += `🍚 *BASE*\n  • ${currentOrder.base}\n\n`;
        }

        if (currentOrder.proteins.length) {
            text += `🐟 *PROTEÍNAS*\n`;
            currentOrder.proteins.forEach(p => {
                let costInfo = p.price > 0 ? ` (+$${p.price})` : '';
                text += `  • ${p.name}${costInfo}\n`;
            });
            text += `\n`;
        }

        if (currentOrder.mixins.length) {
            text += `🥗 *MIXINS (${currentOrder.mixins.length})*\n`;
            currentOrder.mixins.forEach(m => {
                text += `  • ${m}\n`;
            });
            text += `\n`;
        }

        if (currentOrder.sauces.length) {
            text += `🍯 *SALSAS (${currentOrder.sauces.length})*\n`;
            currentOrder.sauces.forEach(s => {
                text += `  • ${s}\n`;
            });
            text += `\n`;
        }

        if (currentOrder.toppings.length) {
            text += `🥜 *TOPPINGS*\n`;
            currentOrder.toppings.forEach(t => {
                text += `  • ${t}\n`;
            });
            text += `\n`;
        }

        text += `--------------------------------\n`;
        text += `💰 *TOTAL: ${total}*\n`;
        text += `📍 *UBICACIÓN:* Comitán`;

        window.open(`https://wa.me/5219631371902?text=${encodeURIComponent(text)}`, '_blank');
    }, 1500); // Wait 1.5s for confetti before opening WhatsApp
}

function orderSignature(name, price) {
    let text = `🧾 *NUEVO PEDIDO - YOKO POKE HOUSE* 🧾\n\n`;
    text += `Hola, quiero pedir un Signature Bowl:\n\n`;
    text += `🥣 *${name.toUpperCase()}*\n`;
    text += `💰 *PRECIO:* $${price}\n\n`;
    text += `📍 *UBICACIÓN:* Comitán`;
    window.open(`https://wa.me/5219631371902?text=${encodeURIComponent(text)}`, '_blank');
}

function scrollToBuilder() {
    const builderSection = document.getElementById('arma-tu-bowl');
    if (builderSection) builderSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToSummaryMove() {
    if (window.innerWidth < 1024) {
        toggleMobileCart();
    } else {
        const summaryPanel = document.getElementById('desktop-summary-panel');
        if (summaryPanel) summaryPanel.scrollIntoView({ behavior: 'smooth' });
    }
}

// --- CHECKOUT LOGIC ---
let deliveryMethod = 'pickup'; // Default

function openCheckout() {
    renderCheckoutSummary();
    const view = document.getElementById('checkout-view');
    view.classList.remove('hidden');
    // Force reflow
    void view.offsetWidth;
    view.classList.remove('translate-x-full');

    // Push State for Back Button handling
    history.pushState({ page: 'checkout' }, 'Checkout', '#checkout');
}

function goBackToBuilder() {
    const view = document.getElementById('checkout-view');
    view.classList.add('translate-x-full');
    setTimeout(() => {
        view.classList.add('hidden');
    }, 300);

    // Remove hash if present
    if (window.location.hash === '#checkout') {
        history.back();
    }
}

// Handle Browser Back Button
window.onpopstate = function (event) {
    const view = document.getElementById('checkout-view');
    if (view && !view.classList.contains('hidden')) {
        // Close manually without calling history.back() again
        view.classList.add('translate-x-full');
        setTimeout(() => {
            view.classList.add('hidden');
        }, 300);
    }
};

function scrollToSummaryMove() {
    // Overriding old behavior: Go Straight to Checkout
    openCheckout();
}

// Override Mobile Sticky Button
function toggleMobileSummary() {
    openCheckout();
}

function setDeliveryMethod(method) {
    deliveryMethod = method;
    const btnPickup = document.getElementById('btn-pickup');
    const btnDelivery = document.getElementById('btn-delivery');
    const deliveryFields = document.getElementById('delivery-fields');

    if (method === 'pickup') {
        // UI Tabs
        btnPickup.classList.add('bg-white', 'text-yoko-dark', 'shadow-sm');
        btnPickup.classList.remove('text-gray-500');

        btnDelivery.classList.remove('bg-white', 'text-yoko-dark', 'shadow-sm');
        btnDelivery.classList.add('text-gray-500');

        // Hide Fields
        deliveryFields.classList.add('hidden');
    } else {
        // UI Tabs
        btnDelivery.classList.add('bg-white', 'text-yoko-dark', 'shadow-sm');
        btnDelivery.classList.remove('text-gray-500');

        btnPickup.classList.remove('bg-white', 'text-yoko-dark', 'shadow-sm');
        btnPickup.classList.add('text-gray-500');

        // Show Fields
        deliveryFields.classList.remove('hidden');
    }
}

function renderCheckoutSummary() {
    const summaryContainer = document.getElementById('checkout-summary');
    const totalEl = document.getElementById('checkout-total');
    const totalFooterEl = document.getElementById('checkout-total-footer');
    const totalPrice = document.getElementById('total-price').innerText;

    totalEl.innerText = totalPrice;
    if (totalFooterEl) totalFooterEl.innerText = totalPrice; // Sync footer total

    let html = '';

    // Helper to get icon
    const getIcon = (type, name) => {
        const item = menu[type].find(i => i.name === name);
        return item ? item.icon : '•';
    };

    // Base with icon
    if (currentOrder.base) {
        const icon = getIcon('bases', currentOrder.base);
        html += `
            <div class="flex items-center gap-2 py-1.5 border-b border-gray-100">
                <span class="text-lg">${icon}</span>
                <div class="flex-1">
                    <span class="text-xs text-gray-400 uppercase tracking-wide block">Base</span>
                    <span class="font-bold text-sm">${currentOrder.base}</span>
                </div>
            </div>`;
    }

    // Proteins with icons
    if (currentOrder.proteins.length) {
        html += `<div class="py-1.5 border-b border-gray-100">
            <span class="text-xs text-gray-400 uppercase tracking-wide block mb-1">Proteínas</span>
            <div class="space-y-1">`;
        currentOrder.proteins.forEach(p => {
            const icon = getIcon('proteins', p.name);
            html += `
                <div class="flex items-center gap-2">
                    <span class="text-base">${icon}</span>
                    <span class="font-semibold text-sm">${p.name}</span>
                </div>`;
        });
        html += `</div></div>`;
    }

    // Mixins with icons
    if (currentOrder.mixins.length) {
        html += `<div class="py-1.5 border-b border-gray-100">
            <span class="text-xs text-gray-400 uppercase tracking-wide block mb-1">Mixins</span>
            <div class="flex flex-wrap gap-2">`;
        currentOrder.mixins.forEach(name => {
            const icon = getIcon('mixins', name);
            html += `<span class="bg-green-50 text-green-700 px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                        ${icon} ${name}
                    </span>`;
        });
        html += `</div></div>`;
    }

    // Sauces with icons
    if (currentOrder.sauces.length) {
        html += `<div class="py-1.5 border-b border-gray-100">
            <span class="text-xs text-gray-400 uppercase tracking-wide block mb-1">Salsas</span>
            <div class="flex flex-wrap gap-2">`;
        currentOrder.sauces.forEach(name => {
            const icon = getIcon('sauces', name);
            html += `<span class="bg-yellow-50 text-yellow-700 px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                        ${icon} ${name}
                    </span>`;
        });
        html += `</div></div>`;
    }

    // Toppings with icons
    if (currentOrder.toppings.length) {
        html += `<div class="py-1.5">
            <span class="text-xs text-gray-400 uppercase tracking-wide block mb-1">Toppings</span>
            <div class="flex flex-wrap gap-2">`;
        currentOrder.toppings.forEach(name => {
            const icon = getIcon('toppings', name);
            html += `<span class="bg-orange-50 text-orange-700 px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                        ${icon} ${name}
                    </span>`;
        });
        html += `</div></div>`;
    }

    summaryContainer.innerHTML = html;
}

function submitOrder() {
    // 1. Validate Form
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();

    if (!name || !phone) {
        showToast('Por favor, ingresa tu Nombre y Teléfono', '📋');
        return;
    }

    let address = '';
    let refs = '';

    if (deliveryMethod === 'delivery') {
        address = document.getElementById('cust-address').value.trim();
        const neighborhood = document.getElementById('cust-neighborhood').value.trim();
        refs = document.getElementById('cust-refs').value.trim();

        if (!address || !neighborhood) {
            showToast('Ingresa la Dirección de entrega', '📍');
            return;
        }
        address = `${address}, ${neighborhood}`;
    }

    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

    // 2. Build Message
    const totalPrice = document.getElementById('total-price').innerText;

    let text = `🧾 *NUEVO PEDIDO - YOKO POKE HOUSE* 🧾\n\n`;

    // Product Info
    const productName = currentProduct.type === 'bowl' ? 'Poke Bowl' : 'Sushi Burger';
    const sizeName = SIZE_CONFIG[currentProduct.size]?.name || 'Mediano';
    const productIcon = currentProduct.type === 'bowl' ? '🥣' : '🍔';
    text += `${productIcon} *PRODUCTO:* ${productName} ${sizeName}\n`;
    text += `💵 *PRECIO BASE:* $${currentProduct.basePrice}\n\n`;

    // Customer Info
    text += `👤 *CLIENTE:* ${name}\n`;
    text += `📱 *TEL:* ${phone}\n`;
    text += `🚚 *ENTREGA:* ${deliveryMethod === 'delivery' ? 'A DOMICILIO 🛵' : 'RECOGER EN SUCURSAL 🏪'}\n`;

    if (deliveryMethod === 'delivery') {
        text += `📍 *DIRECCIÓN:* ${address}\n`;
        if (refs) text += `ℹ️ *REF:* ${refs}\n`;
    }

    text += `💳 *PAGO:* ${paymentMethod}\n\n`;

    text += `--------------------------------\n`;
    text += `🥣 *DETALLE DEL PEDIDO:*\n\n`;

    if (currentOrder.base) text += `🍚 *BASE:* ${currentOrder.base}\n`;

    if (currentOrder.proteins.length) {
        text += `🐟 *PROTEÍNAS:*\n`;
        currentOrder.proteins.forEach(p => {
            let costInfo = p.price > 0 ? ` (+ $${p.price})` : '';
            text += `   • ${p.name}${costInfo}\n`;
        });
    }

    if (currentOrder.mixins.length) text += `🥗 *MIXINS:* ${currentOrder.mixins.join(', ')}\n`;
    if (currentOrder.sauces.length) text += `🍯 *SALSAS:* ${currentOrder.sauces.join(', ')}\n`;
    if (currentOrder.toppings.length) text += `🥜 *TOPPINGS:* ${currentOrder.toppings.join(', ')}\n`;

    text += `\n💰 *TOTAL A PAGAR: ${totalPrice}*`;

    // 3. Send
    window.open(`https://wa.me/5219631371902?text=${encodeURIComponent(text)}`, '_blank');

    // 4. Reset App after delay
    setTimeout(() => {
        resetApp();
    }, 2000);
}

// Reset Application State
function resetApp() {
    // 1. Reset Data
    currentOrder = {
        base: null,
        proteins: [],
        mixins: [],
        sauces: [],
        toppings: []
    };
    currentStep = 0;

    // Reset product selection
    currentProduct = {
        type: null,
        size: null,
        basePrice: 170,
        limits: {
            mixins: 4,
            sauces: 2,
            priceMixin: 10,
            priceSauce: 10
        }
    };

    // 2. Clear Storage
    localStorage.removeItem('yoko_order');
    localStorage.removeItem('yoko_step');

    // 3. Reset UI - Form
    document.getElementById('cust-name').value = '';
    document.getElementById('cust-phone').value = '';
    document.getElementById('cust-address').value = '';
    document.getElementById('cust-neighborhood').value = '';
    document.getElementById('cust-refs').value = '';

    // 4. Reset UI - Views
    goBackToBuilder(); // Close checkout

    // Hide builder, show product selector
    document.getElementById('arma-tu-bowl').classList.add('hidden');
    document.getElementById('product-selector').classList.remove('hidden');

    // Reset product selection UI
    document.querySelectorAll('.product-card').forEach(card => {
        card.classList.remove('border-yoko-primary');
        card.classList.add('border-transparent');
    });
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('border-yoko-primary', 'bg-green-50');
        btn.classList.add('border-transparent', 'bg-gray-100');
    });
    const startBtn = document.getElementById('start-builder-btn');
    startBtn.disabled = true;
    startBtn.classList.add('bg-gray-400', 'cursor-not-allowed', 'opacity-50');
    startBtn.classList.remove('bg-yoko-primary', 'hover:bg-yoko-dark', 'cursor-pointer');

    updateUIState();   // Clear checkboxes
    renderSummary();   // Clear sticky summary
    updateWizardUI();  // Reset wizard progress bar to step 0

    // 5. Scroll to product selector
    document.getElementById('product-selector').scrollIntoView({ behavior: 'smooth' });

    showToast('Pedido Enviado. ¡Gracias!', '✅');
}

// --- HELPER FUNCTIONS FOR CART/EDIT ---

// Edit Action: Close cart/checkout and jump to step
function editItem(stepIndex) {
    goBackToBuilder();

    // Jump to step
    currentStep = stepIndex;
    updateWizardUI();

    // Scroll to wizard
    setTimeout(() => {
        const wizard = document.getElementById('step-0').parentElement;
        if (wizard) wizard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// Remove Action: Remove specific item
function removeItem(type, name) {
    const arr = currentOrder[type];
    const index = arr.indexOf(name);
    if (index > -1) {
        arr.splice(index, 1);
        saveOrderToStorage();
        updateUIState(); // Update checkboxes in BG
        renderSummary(); // Update passive summary
        if (document.getElementById('checkout-view').classList.contains('hidden') === false) {
            renderCheckoutSummary();
        }
        playSound('pop');
        showToast('Eliminado', '🗑️');
    }
}

// Mobile Menu Logic
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        mobileMenuBtn.classList.add('active'); // Animate hamburger
    });
}

const closeMenu = () => {
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (mobileMenuBtn) mobileMenuBtn.classList.remove('active'); // Reset hamburger
}

if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', closeMenu);
}

// --- NAVBAR SCROLL EFFECT ---
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const navbar = document.getElementById('main-nav');

    // Add shadow effect when scrolled
    if (scrolled > 50) {
        navbar?.classList.add('scrolled');
    } else {
        navbar?.classList.remove('scrolled');
    }

    // Parallax effect
    document.querySelectorAll('.parallax-element').forEach(el => {
        const speed = el.getAttribute('data-speed');
        if (speed) {
            el.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });

    // Scroll Spy active state
    updateActiveLink();

    lastScroll = scrolled;
});

// --- SCROLL SPY ---
function updateActiveLink() {
    const sections = ['inicio', 'menu', 'ubicacion'];
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    let current = '';

    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const sectionTop = element.offsetTop;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section;
            }
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-yoko-accent');
        link.classList.remove('text-yoko-dark'); // Re-add default if needed
        link.classList.add('text-yoko-dark');

        // Reset the underline overlay width
        const span = link.querySelector('span');
        if (span) span.style.width = '0';

        if (link.getAttribute('href') === `#${current}`) {
            link.classList.remove('text-yoko-dark');
            link.classList.add('text-yoko-accent');
            if (span) span.style.width = '100%';
        }
    });
}

// --- AUDIO SYSTEM (Procedural / No Assets) ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'pop') {
        // Soft Pop (Sine wave, quick decay)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
        gainNode.gain.setValueAtTime(0.3, now); // Low volume
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.15);
    } else if (type === 'click') {
        // High click
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.1);
    } else if (type === 'success') {
        // Celebration Chord (Arpeggio)
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C Major
        notes.forEach((freq, i) => {
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.type = 'sine';
            osc2.connect(gain2);
            gain2.connect(audioCtx.destination);

            const start = now + (i * 0.05);
            osc2.frequency.value = freq;
            gain2.gain.setValueAtTime(0, start);
            gain2.gain.linearRampToValueAtTime(0.2, start + 0.05);
            gain2.gain.exponentialRampToValueAtTime(0.01, start + 0.4);

            osc2.start(start);
            osc2.stop(start + 0.5);
        });
    }
}

// --- INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
    initBuilder();
    updateActiveLink();

    // Defer Tilt init slightly to ensure DOM is ready
    setTimeout(initTilt, 100);

    // Add sound to native buttons
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => playSound('click'));
    });

    // --- SPLASH SCREEN LOGIC ---
    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) {
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.remove(); // Remove from DOM after fade out
                // Force AOS refresh to ensure positions are recalculated after splash removal
                setTimeout(() => AOS.refresh(), 100);
            }, 700);
        }
    }, 2000); // Show splash for 2s

    // --- BUTTON RIPPLE EFFECT ---
    const buttons = document.querySelectorAll('button, .btn-ripple');
    buttons.forEach(btn => {
        btn.classList.add('relative', 'overflow-hidden'); // Ensure container style
        btn.addEventListener('click', function (e) {
            const rect = e.target.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// --- SCROLL PROGRESS & RIPPLE EFFECTS ---
window.addEventListener('scroll', () => {
    const totalHeight = document.body.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    const bar = document.getElementById('scroll-progress');
    if (bar) bar.style.width = `${progress}%`;
});

// --- TOAST NOTIFICATION SYSTEM ---
function showToast(message, icon = '✅') {
    // Create toast container if not exists
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        // Mobile: Fixed top center (below nav), Desktop: Bottom Right
        container.className = 'fixed top-24 left-1/2 -translate-x-1/2 lg:top-auto lg:left-auto lg:bottom-6 lg:right-6 lg:translate-x-0 z-[9999] flex flex-col gap-3 w-max max-w-[90vw] pointer-events-none';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    // Premium dark toast with gradient and glow
    toast.className = 'toast-notification show shadow-2xl bg-gradient-to-r from-yoko-dark to-neutral-800 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3 transform transition-all duration-300 pointer-events-auto border border-white/10';
    toast.style.animation = 'slideInUp 0.3s ease-out';

    toast.innerHTML = `
        <span class="text-2xl shrink-0">${icon}</span>
        <span class="font-semibold text-sm leading-tight">${message}</span>
    `;

    container.appendChild(toast);

    // Remove after 2.5s
    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

