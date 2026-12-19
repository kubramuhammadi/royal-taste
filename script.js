
// =========================================
// ROYAL TASTE - COMPLETE JAVASCRIPT
// =========================================


// =========================================
// 1. FOOD PRICES
// =========================================

const foodPrices = {
    "Qabuli Pulao": [
        { people: "One Person", price: 12, drink: 15 },
        { people: "Two Persons", price: 14, drink: 17 },
        { people: "Four Persons", price: 18, drink: 21 }
    ],

    "Afghan Mantu": [
        { people: "One Person", price: 10, drink: 13 },
        { people: "Two Persons", price: 12, drink: 15 },
        { people: "Four Persons", price: 14, drink: 17 }
    ],

    "Afghan Kabab": [
        { people: "One Person", price: 14, drink: 17 },
        { people: "Two Persons", price: 16, drink: 19 },
        { people: "Four Persons", price: 18, drink: 21 }
    ],

    "Afghan Bolani": [
        { people: "One Person", price: 8, drink: 11 },
        { people: "Two Persons", price: 10, drink: 13 },
        { people: "Four Persons", price: 12, drink: 15 }
    ]
};


// =========================================
// 2. LANGUAGE
// =========================================

const languageSelect = document.getElementById("language-select");

const translations = {

    en: {
        navHome: "Home",
        navAbout: "About",
        navMenu: "Menu",
        navReservation: "Reservation",
        navContact: "Contact",

        welcome: "WELCOME TO ROYAL TASTE",
        heroTitle: "Experience The Authentic Taste Of Afghanistan",
        heroDescription: "Discover the rich flavors of Afghan cuisine. Fresh ingredients, traditional recipes, and unforgettable moments.",
        explore: "Explore Menu",
        discover: "Discover More",

        aboutSubtitle: "OUR STORY",
        aboutTitle: "Discover The Royal Taste Of Afghanistan",
        aboutText1: "At Royal Taste, we celebrate the rich traditions of Afghan cuisine. Every dish is prepared with love, fresh ingredients and authentic recipes.",
        aboutText2: "From delicious Kabuli Pulao to traditional Afghan kebabs, every bite tells a story.",
        aboutButton: "Discover More",

        menuSubtitle: "OUR SPECIAL MENU",
        menuTitle: "Discover Our Delicious Food",
        menuDescription: "Traditional Afghan flavors made with love.",

        foodName1: "Qabuli Pulao",
        foodDescription1: "Traditional Afghan rice with tender meat, carrots and raisins.",
        foodName2: "Afghan Mantu",
        foodDescription2: "Delicious Afghan dumplings filled with seasoned meat.",
        foodName3: "Afghan Kabab",
        foodDescription3: "Traditional Afghan kebab with delicious spices.",
        foodName4: "Afghan Bolani",
        foodDescription4: "Traditional Afghan flatbread filled with potatoes and herbs.",

        order: "Order Now",
        details: "View Details",
        chooseServing: "Choose Your Serving",
        onePerson: "One Person",
        twoPersons: "Two Persons",
        fourPersons: "Four Persons",
        withoutDrink: "Without Drink",
        withDrink: "With Drink",

        orderTitle: "Place Your Order",
        servingLabel: "Choose Serving:",
        drinkLabel: "Drink:",
        priceLabel: "Price:",
        addCart: "Add to Cart",

        cartTitle: "My Shopping Cart",
        emptyCart: "Your cart is empty.",
        remove: "Remove",
        total: "Total:",
        customerInfo: "Customer Information",
        customerName: "Your Full Name",
        customerPhone: "Phone Number",
        customerAddress: "Delivery Address",
        checkout: "Confirm Order",

        reservationSubtitle: "BOOK YOUR TABLE",
        reservationTitle: "Make A Reservation",
        reservationDescription: "Reserve your table and enjoy authentic Afghan food.",
        reservationButton: "Book A Table",
        reservationName: "Your Name",
        reservationEmail: "Your Email",
        reservationGuests: "Number of Guests",

        reviewsSubtitle: "TESTIMONIALS",
        reviewsTitle: "What Our Customers Say",
        reviewsDescription: "Our customers are part of our royal family.",

        footerSubtitle: "Authentic Afghan Cuisine",
        footerDescription: "Experience the rich flavors and traditions of Afghanistan.",
        quickLinks: "Quick Links",
        footerContact: "Contact Us",
        phone: "Phone: +93 700 000 000",
        email: "Email: info@royaltaste.com",
        location: "Location: Kabul, Afghanistan",

        searchPlaceholder: "Search for your favorite food...",
        searchButton: "Search",
        clear: "Clear",
        noFood: "Sorry! No food found.",

        contactMessage: "Your message has been received successfully!",
        reservationMessage: "Your reservation request has been received!",
        addedMessage: "Food added to your cart!",

        emptyAlert: "Your cart is empty!",
        fillForm: "Please complete all customer information.",
        confirmTitle: "Order Summary",
        nameLabel: "Name:",
        phoneLabel: "Phone:",
        addressLabel: "Address:",
        confirmQuestion: "Do you confirm your order?",
        confirmed: "Your order is confirmed! Demo only: it has not been sent to a restaurant.",

        copyright: "© 2026 ROYAL TASTE. All Rights Reserved.",
        darkMode: "🌙 Dark Mode",
        lightMode: "☀️ Light Mode"
    },

    fa: {
        navHome: "خانه",
        navAbout: "درباره ما",
        navMenu: "منو",
        navReservation: "رزرو میز",
        navContact: "تماس با ما",

        welcome: "به رستورانت رویال تیست خوش آمدید",
        heroTitle: "طعم اصیل افغانستان را تجربه کنید",
        heroDescription: "با طعم‌های غنی غذاهای افغانی آشنا شوید؛ مواد تازه، دستورهای سنتی و لحظات فراموش‌نشدنی.",
        explore: "دیدن منو",
        discover: "بیشتر بدانید",

        aboutSubtitle: "داستان ما",
        aboutTitle: "طعم سلطنتی افغانستان را کشف کنید",
        aboutText1: "در رویال تیست، ما سنت‌های غنی غذاهای افغانی را گرامی می‌داریم. هر غذا با عشق، مواد تازه و دستورهای اصیل آماده می‌شود.",
        aboutText2: "از قابلی پلو خوشمزه تا کباب‌های سنتی افغانی، هر لقمه داستانی دارد.",
        aboutButton: "بیشتر بدانید",

        menuSubtitle: "منوی ویژه ما",
        menuTitle: "غذاهای خوشمزه ما را کشف کنید",
        menuDescription: "طعم‌های سنتی افغانستان با عشق آماده شده‌اند.",

        foodName1: "قابلی پلو",
        foodDescription1: "برنج سنتی افغانی با گوشت نرم، هویج و کشمش.",
        foodName2: "منتو افغانی",
        foodDescription2: "منتوهای خوشمزه افغانی با گوشت مزه‌دار.",
        foodName3: "کباب افغانی",
        foodDescription3: "کباب سنتی افغانی با ادویه‌های خوشمزه.",
        foodName4: "بولانی افغانی",
        foodDescription4: "نان سنتی افغانی پرشده با کچالو و سبزی تازه.",

        order: "سفارش دهید",
        details: "دیدن جزئیات",
        chooseServing: "تعداد نفرات را انتخاب کنید",
        onePerson: "یک نفر",
        twoPersons: "دو نفر",
        fourPersons: "چهار نفر",
        withoutDrink: "بدون نوشیدنی",
        withDrink: "همراه نوشیدنی",

        orderTitle: "سفارش غذا",
        servingLabel: "تعداد نفرات:",
        drinkLabel: "نوشیدنی:",
        priceLabel: "قیمت:",
        addCart: "اضافه کردن به سبد خرید",

        cartTitle: "سبد خرید من",
        emptyCart: "سبد خرید خالی است.",
        remove: "حذف",
        total: "مجموع:",
        customerInfo: "اطلاعات مشتری",
        customerName: "نام کامل شما",
        customerPhone: "شماره تماس",
        customerAddress: "آدرس تحویل",
        checkout: "تأیید سفارش",

        reservationSubtitle: "میز خود را رزرو کنید",
        reservationTitle: "رزرو میز",
        reservationDescription: "میز خود را رزرو کنید و از غذاهای اصیل افغانی لذت ببرید.",
        reservationButton: "رزرو میز",
        reservationName: "نام شما",
        reservationEmail: "ایمیل شما",
        reservationGuests: "تعداد مهمانان",

        reviewsSubtitle: "نظر مشتریان",
        reviewsTitle: "مشتریان ما چه می‌گویند؟",
        reviewsDescription: "مشتریان ما بخشی از خانواده سلطنتی ما هستند.",

        footerSubtitle: "غذاهای اصیل افغانی",
        footerDescription: "طعم‌های غنی و سنت‌های افغانستان را تجربه کنید.",
        quickLinks: "لینک‌های سریع",
        footerContact: "تماس با ما",
        phone: "تلفن: +93 700 000 000",
        email: "ایمیل: info@royaltaste.com",
        location: "موقعیت: کابل، افغانستان",

        searchPlaceholder: "غذای مورد علاقه خود را جست‌وجو کنید...",
        searchButton: "جست‌وجو",
        clear: "پاک کردن",
        noFood: "ببخشید! غذایی پیدا نشد.",

        contactMessage: "پیام شما با موفقیت دریافت شد!",
        reservationMessage: "درخواست رزرو شما دریافت شد!",
        addedMessage: "غذا به سبد خرید اضافه شد!",

        emptyAlert: "سبد خرید شما خالی است!",
        fillForm: "لطفاً تمام معلومات مشتری را تکمیل کنید.",
        confirmTitle: "خلاصه سفارش",
        nameLabel: "نام:",
        phoneLabel: "شماره تماس:",
        addressLabel: "آدرس:",
        confirmQuestion: "آیا سفارش خود را تأیید می‌کنید؟",
        confirmed: "سفارش شما تأیید شد! این نسخه آزمایشی است و سفارش به رستورانت ارسال نشده است.",

        copyright: "© ۲۰۲۶ رویال تیست. تمام حقوق محفوظ است.",
        darkMode: "🌙 حالت تاریک",
        lightMode: "☀️ حالت روشن"
    }
};


// =========================================
// 3. HELPER FUNCTIONS
// =========================================

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function setPlaceholder(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.placeholder = value;
    }
}


// =========================================
// 4. SHOPPING CART VARIABLES
// =========================================

let cart = [];

const cartToggle = document.getElementById("cart-toggle");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const customerForm = document.getElementById("customer-form");


// =========================================
// 5. CHANGE LANGUAGE
// =========================================

function changeLanguage(lang) {

    const t = translations[lang];

    if (!t) return;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

    // NAVIGATION

    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(function(link) {

        const href = link.getAttribute("href");

        const navMap = {
            "#home": t.navHome,
            "#about": t.navAbout,
            "#menu": t.navMenu,
            "#reservation": t.navReservation,
            "#contact-form-section": t.navContact
        };

        if (navMap[href]) {
            link.textContent = navMap[href];
        }
    });

    // HERO

    setText("hero-welcome", t.welcome);
    setText("hero-title", t.heroTitle);
    setText("hero-description", t.heroDescription);
    setText("explore-btn", t.explore);
    setText("discover-btn", t.discover);

    // ABOUT

    setText("about-subtitle", t.aboutSubtitle);
    setText("about-title", t.aboutTitle);
    setText("about-text1", t.aboutText1);
    setText("about-text2", t.aboutText2);
    setText("about-btn", t.aboutButton);

    // MENU

    setText("menu-subtitle", t.menuSubtitle);
    setText("menu-title", t.menuTitle);
    setText("menu-description", t.menuDescription);

    for (let i = 1; i <= 4; i++) {

        setText("food-name-" + i, t["foodName" + i]);
        setText("food-description-" + i, t["foodDescription" + i]);
    }

    document.querySelectorAll(".food-order-btn").forEach(function(button) {
        button.textContent = t.order;
    });

    document.querySelectorAll(".details-btn").forEach(function(button) {
        button.textContent = t.details;
    });

    // SEARCH

    setPlaceholder("food-search", t.searchPlaceholder);
    setText("no-food-found", t.noFood);

    const searchButtons = document.querySelectorAll(".food-search button");

    if (searchButtons[0]) searchButtons[0].textContent = t.searchButton;
    if (searchButtons[1]) searchButtons[1].textContent = t.clear;

    // FOOD DETAILS

    setText("modal-serving-title", t.chooseServing);

    // ORDER MODAL

    const orderContent = document.querySelector(".order-modal-content");

    if (orderContent) {

        const title = orderContent.querySelector("h2");

        if (title) title.textContent = t.orderTitle;

        const labels = orderContent.querySelectorAll("label");

        if (labels[0]) labels[0].textContent = t.servingLabel;
        if (labels[1]) labels[1].textContent = t.drinkLabel;

        const selects = orderContent.querySelectorAll("select");

        if (selects[0]) {
            selects[0].options[0].textContent = t.onePerson;
            selects[0].options[1].textContent = t.twoPersons;
            selects[0].options[2].textContent = t.fourPersons;
        }

        if (selects[1]) {
            selects[1].options[0].textContent = t.withoutDrink;
            selects[1].options[1].textContent = t.withDrink;
        }

        const priceElement = document.getElementById("order-price");

        if (priceElement && priceElement.parentElement) {
            priceElement.parentElement.firstChild.textContent = t.priceLabel + " $";
        }

        setText("add-to-cart", t.addCart);
    }

    // RESERVATION

    setText("reservation-subtitle", t.reservationSubtitle);
    setText("reservation-title", t.reservationTitle);
    setText("reservation-description", t.reservationDescription);
    setText("reservation-button", t.reservationButton);

    setPlaceholder("reservation-name", t.reservationName);
    setPlaceholder("reservation-email", t.reservationEmail);
    setPlaceholder("reservation-guests", t.reservationGuests);

    // REVIEWS

    setText("reviews-subtitle", t.reviewsSubtitle);
    setText("reviews-title", t.reviewsTitle);
    setText("reviews-description", t.reviewsDescription);

    // FOOTER

    setText("footer-subtitle", t.footerSubtitle);
    setText("footer-description", t.footerDescription);
    setText("quick-links-title", t.quickLinks);
    setText("footer-contact-title", t.footerContact);
    setText("footer-phone", t.phone);
    setText("footer-email", t.email);
    setText("footer-location", t.location);

    const copyright = document.querySelector(".footer-bottom p");

    if (copyright) {
        copyright.textContent = t.copyright;
    }

    // HEADER BUTTONS

    const headerOrder = document.querySelector(".order-btn");

    if (headerOrder) {
        headerOrder.textContent = t.order;
    }

    // CART

    setText("cart-title", t.cartTitle);
    setText("customer-info-title", t.customerInfo);
    setText("checkout-btn", t.checkout);

    setPlaceholder("customer-name", t.customerName);
    setPlaceholder("customer-phone", t.customerPhone);
    setPlaceholder("customer-address", t.customerAddress);

    renderCart();

    updateThemeButton();
}


// LANGUAGE SELECTOR

if (languageSelect) {

    languageSelect.addEventListener("change", function() {
        changeLanguage(languageSelect.value);
    });

}


// =========================================
// 6. DARK MODE
// =========================================

const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("website-theme") === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {

    if (!themeToggle) return;

    const lang = languageSelect ? languageSelect.value : "en";
    const t = translations[lang];

    themeToggle.textContent =
        document.body.classList.contains("dark-mode")
        ? t.lightMode
        : t.darkMode;
}

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        const dark = document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "website-theme",
            dark ? "dark" : "light"
        );

        updateThemeButton();
    });
}


// =========================================
// 7. FOOD SEARCH
// =========================================

const foodSearch = document.getElementById("food-search");
const foodCards = document.querySelectorAll(".food-card");
const noFoodFound = document.getElementById("no-food-found");
const clearSearch = document.getElementById("clear-search");

if (foodSearch) {

    foodSearch.addEventListener("input", function() {

        const searchText = foodSearch.value.toLowerCase().trim();

        let found = false;

        foodCards.forEach(function(card) {

            const name = card.querySelector("h3").textContent.toLowerCase();

            const match = name.includes(searchText);

            card.style.display = match ? "" : "none";

            if (match) found = true;
        });

        if (noFoodFound) {
            noFoodFound.style.display = found ? "none" : "block";
        }
    });
}

if (clearSearch && foodSearch) {

    clearSearch.addEventListener("click", function() {

        foodSearch.value = "";

        foodCards.forEach(function(card) {
            card.style.display = "";
        });

        if (noFoodFound) {
            noFoodFound.style.display = "none";
        }
    });
}


// =========================================
// 8. FOOD DETAILS MODAL
// =========================================

const foodModal = document.getElementById("food-modal");
const closeModal = document.getElementById("close-modal");
const modalFoodName = document.getElementById("modal-food-name");
const modalPrices = document.getElementById("modal-prices");

document.querySelectorAll(".details-btn").forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const card = button.closest(".food-card");

        if (!card || !foodModal || !modalFoodName || !modalPrices) return;

        const foodName = card.dataset.food;
        const prices = foodPrices[foodName];

        const lang = languageSelect ? languageSelect.value : "en";
        const t = translations[lang];

        modalFoodName.textContent = card.querySelector("h3").textContent;

        modalPrices.innerHTML = "";

        if (prices) {

            prices.forEach(function(item) {

                const people = {
                    "One Person": t.onePerson,
                    "Two Persons": t.twoPersons,
                    "Four Persons": t.fourPersons
                };

                const option = document.createElement("div");

                option.className = "food-option";

                const personText = document.createElement("span");
                personText.textContent = people[item.people];

                const withoutText = document.createElement("span");
                withoutText.textContent = t.withoutDrink + ": $" + item.price;

                const withText = document.createElement("span");
                withText.textContent = t.withDrink + ": $" + item.drink;

                option.appendChild(personText);
                option.appendChild(withoutText);
                option.appendChild(withText);

                modalPrices.appendChild(option);
            });
        }

        foodModal.style.display = "flex";
    });
});

if (closeModal && foodModal) {

    closeModal.addEventListener("click", function() {
        foodModal.style.display = "none";
    });

    foodModal.addEventListener("click", function(event) {

        if (event.target === foodModal) {
            foodModal.style.display = "none";
        }
    });
}


// =========================================
// 9. ORDER SYSTEM
// =========================================

const orderModal = document.getElementById("order-modal");
const orderFoodName = document.getElementById("order-food-name");
const orderServing = document.getElementById("order-serving");
const orderDrink = document.getElementById("order-drink");
const orderPrice = document.getElementById("order-price");
const closeOrderModal = document.getElementById("close-order-modal");
const addToCart = document.getElementById("add-to-cart");

let selectedFood = "";

document.querySelectorAll(".food-order-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".food-card");

        if (!card || !orderModal) return;

        selectedFood = card.dataset.food;

        orderFoodName.textContent = card.querySelector("h3").textContent;

        orderServing.value = "One Person";
        orderDrink.value = "no";

        updateOrderPrice();

        orderModal.style.display = "flex";
    });
});

function updateOrderPrice() {

    const prices = foodPrices[selectedFood];

    if (!prices) return;

    const selectedOption = prices.find(function(item) {
        return item.people === orderServing.value;
    });

    if (!selectedOption) return;

    orderPrice.textContent =
        orderDrink.value === "yes"
        ? selectedOption.drink
        : selectedOption.price;
}

if (orderServing) {
    orderServing.addEventListener("change", updateOrderPrice);
}

if (orderDrink) {
    orderDrink.addEventListener("change", updateOrderPrice);
}

if (closeOrderModal && orderModal) {

    closeOrderModal.addEventListener("click", function() {
        orderModal.style.display = "none";
    });

    orderModal.addEventListener("click", function(event) {

        if (event.target === orderModal) {
            orderModal.style.display = "none";
        }
    });
}


// =========================================
// 10. SHOPPING CART
// =========================================

function renderCart() {

    if (!cartItems || !cartCount || !cartTotal) return;

    const lang = languageSelect ? languageSelect.value : "en";
    const t = translations[lang];

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.textContent = t.emptyCart;

    } else {

        cart.forEach(function(item) {

            total += item.price;

            const div = document.createElement("div");

            div.style.padding = "12px";
            div.style.marginBottom = "10px";
            div.style.background = "white";
            div.style.borderRadius = "8px";

            const info = document.createElement("p");

            info.textContent =
                item.name + " | " +
                item.people + " | $" +
                item.price;

            const removeButton = document.createElement("button");

            removeButton.textContent = t.remove;

            removeButton.style.marginTop = "8px";
            removeButton.style.padding = "6px 12px";
            removeButton.style.cursor = "pointer";

            removeButton.addEventListener("click", function() {

                cart = cart.filter(function(cartItem) {
                    return cartItem.id !== item.id;
                });

                renderCart();
            });

          const img = document.createElement("img");

img.src = item.image;
img.alt = item.name;

img.style.width = "85px";
img.style.height = "85px";
img.style.objectFit = "cover";
img.style.borderRadius = "10px";

div.style.display = "flex";
div.style.alignItems = "center";
div.style.gap = "15px";

div.appendChild(img);
div.appendChild(info);
div.appendChild(removeButton);

            cartItems.appendChild(div);
        });
    }

    cartCount.textContent = cart.length;
    cartTotal.textContent = total;
}


// ADD FOOD TO CART

if (addToCart) {

    addToCart.addEventListener("click", function() {

        const lang = languageSelect ? languageSelect.value : "en";
        const t = translations[lang];

      const foodCard = document.querySelector(
    '.food-card[data-food="' + selectedFood + '"]'
);

const foodImage = foodCard
    ? foodCard.querySelector("img").src
    : "";

cart.push({

    id: Date.now() + Math.random(),

    name: orderFoodName.textContent,

    image: foodImage,

    people: orderServing.options[
        orderServing.selectedIndex
    ].textContent,

    price: Number(orderPrice.textContent)
});
        renderCart();

        alert(t.addedMessage);

        orderModal.style.display = "none";
    });
}


// OPEN CART

if (cartToggle && cartModal) {

    cartToggle.addEventListener("click", function() {

        renderCart();

        cartModal.style.display = "flex";
    });
}


// CLOSE CART

if (closeCart && cartModal) {

    closeCart.addEventListener("click", function() {
        cartModal.style.display = "none";
    });

    cartModal.addEventListener("click", function(event) {

        if (event.target === cartModal) {
            cartModal.style.display = "none";
        }
    });
}


// =========================================
// 11. CUSTOMER CHECKOUT
// =========================================

if (customerForm) {

    customerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const lang = languageSelect ? languageSelect.value : "en";
        const t = translations[lang];

        if (cart.length === 0) {
            alert(t.emptyAlert);
            return;
        }

        const name = document.getElementById("customer-name").value.trim();

        const phone = document.getElementById("customer-phone").value.trim();

        const address = document.getElementById("customer-address").value.trim();

        if (!name || !phone || !address) {
            alert(t.fillForm);
            return;
        }

        const total = cart.reduce(function(sum, item) {
            return sum + item.price;
        }, 0);

        let orderSummary = "";

        cart.forEach(function(item, index) {

            orderSummary +=
                (index + 1) + ". " +
                item.name + " - " +
                item.people + " - $" +
                item.price + "\n";
        });

        const message =
            t.confirmTitle + "\n\n" +
            orderSummary + "\n" +
            t.nameLabel + " " + name + "\n" +
            t.phoneLabel + " " + phone + "\n" +
            t.addressLabel + " " + address + "\n" +
            t.total + " $" + total + "\n\n" +
            t.confirmQuestion;

        const confirmed = confirm(message);

        if (confirmed) {

            alert(t.confirmed);

            cart = [];

            renderCart();

            customerForm.reset();

            cartModal.style.display = "none";
        }
    });
}


// =========================================
// 12. RESERVATION FORM
// =========================================

const reservationForm = document.querySelector(".reservation-form");

if (reservationForm) {

    reservationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const lang = languageSelect ? languageSelect.value : "en";
        const t = translations[lang];

        alert(t.reservationMessage);

        reservationForm.reset();
    });
}


// =========================================
// 13. CONTACT FORM
// =========================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const lang = languageSelect ? languageSelect.value : "en";
        const t = translations[lang];

        alert(t.contactMessage);

        contactForm.reset();
    });
}


// =========================================
// 14. BACK TO TOP
// =========================================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", function() {

        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =========================================
// 15. START WEBSITE
// =========================================

if (languageSelect) {
    changeLanguage(languageSelect.value);
}

renderCart();

updateThemeButton();


// =====================================
// WHATSAPP ORDER
// =====================================

const whatsappButton = document.getElementById("whatsapp-order");

if (whatsappButton) {

    whatsappButton.addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const address = document.getElementById("customer-address").value.trim();

        if (!name || !phone || !address) {
            alert("Please enter your name, phone number and address.");
            return;
        }

        let message = "Hello ROYAL TASTE! I want to order:\n\n";

        cart.forEach(function(item, index) {

            message +=
                (index + 1) + ". " +
                item.name + " - " +
                item.people + " - $" +
                item.price + "\n";
        });

        const total = cart.reduce(function(sum, item) {
            return sum + item.price;
        }, 0);

        message +=
            "\nName: " + name +
            "\nPhone: " + phone +
            "\nAddress: " + address +
            "\nTotal: $" + total;

        const whatsappNumber = "93700000000";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    });
}