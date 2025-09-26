document.addEventListener('DOMContentLoaded', () => {

    // --- Language Translation Functionality (Updated) ---
    const translations = {
        en: {
            navHome: "Home",
            navCategories: "Categories",
            navProducts: "Products",
            navTestimonials: "Testimonials",
            navAbout: "About",
            navContact: "Contact",
            settingsTitle: "Settings",
            themeTitle: "Theme",
            themeDark: "Dark Mode",
            themeLight: "Light Mode",
            languageTitle: "Language",
            logoutLink: "Logout",
            heroTitle: "Shop Smarter, Live Better",
            heroSubtitle: "Discover the best deals on the latest electronics, fashion, and more.",
            searchPlaceholder: "Search for products...",
            heroButton: "Shop Now",
            catTitle: "Shop by Category",
            catElectronics: "Electronic devices", 
            catFashion: "Fashion",
            catHome: "Home Goods",
            catFood: "Kitchenware",
            prodTitle: "New trending Products",
            // Featured Product Names - Keys MUST match HTML/Product Data's expectation for the first 8 products.
            prodName1: "Smartphone", 
            prodName2: "Smartwatch", 
            prodName3: "Pro Running Shoes", 
            prodName4: "Classic hand Bags", 
            prodName5: "Deluxe Coffee Maker", 
            prodName6: "Luxurry cars", 
            prodName7: "Desktop", 
            prodName8: "Women suit", 
            // Used in search/view-more to display the category cards' text
            prodButton: "Add to Cart",
            testTitle: "What Our Customers Say",
            testText1: "\"The products are high quality and the shipping was incredibly fast! A fantastic shopping experience.\"",
            testName1: "- Andra Keza",
            testText2: "\"I love the variety of products. The customer service team was very helpful with my order.\"",
            testName2: "- Big Sam",
            videoTitle: "Why Shop with Us?",
            aboutTitle: "About TriBuy",
            aboutText: "TriBuy is a modern e-commerce platform dedicated to providing a seamless shopping experience. Our mission is to connect customers with quality products from around the world at competitive prices. We believe in customer satisfaction and building trust through transparency and reliable service. Our team works tirelessly to source the best products and ensure a smooth delivery process, all while offering unparalleled support.",
            contactTitle: "Get in Touch",
            contactNamePlaceholder: "Your Name",
            contactEmailPlaceholder: "Your Email",
            contactMessagePlaceholder: "Your Message",
            contactButton: "Send Message",
            footerTitle: "TriBuy🛒",
            footerSubtitle: "Shop Smarter, Live Better.",
            footerLinksTitle: "Quick Links",
            footerLink1: "About Us",
            footerLink2: "Privacy Policy",
            footerLink3: "Terms of Service",
            footerContactTitle: "Contact Us",
            footerAddress: "Kigali-City, Rwanda",
            footerMapTitle: "Our Location",
            footerCopyright: "© 2025 TriBuy🛒. powed by NEXØD",
            viewMoreBtn: "View More",
            cartMessage: "You have a new item in your cart!",
            mockUpAlert: "This is a mock-up. Functionality requires a backend server."
        },
        fr: {
            navHome: "Accueil",
            navCategories: "Catégories",
            navProducts: "Produits",
            navTestimonials: "Témoignages",
            navAbout: "À Propos",
            navContact: "Contact",
            settingsTitle: "Paramètres",
            themeTitle: "Thème",
            themeDark: "Mode Sombre",
            themeLight: "Mode Clair",
            languageTitle: "Langue",
            logoutLink: "Déconnexion",
            heroTitle: "Achetez Mieux, Vivez Mieux",
            heroSubtitle: "Découvrez les meilleures offres sur les derniers produits électroniques, la mode, et plus encore.",
            searchPlaceholder: "Rechercher des produits...",
            heroButton: "Acheter Maintenant",
            catTitle: "Acheter par Catégorie",
            catElectronics: "Appareils électroniques", 
            catFashion: "Mode",
            catHome: "Articles de Maison",
            catFood: "Ustensiles de Cuisine",
            prodTitle: "Nouveaux Produits Tendances", 
            // Featured Product Names (translated)
            prodName1: "Smartphone", 
            prodName2: "Montre Connectée", 
            prodName3: "Chaussures de Course Pro", 
            prodName4: "Sacs à Main Classiques", 
            prodName5: "Cafetière de Luxe",
            prodName6: "Voitures de Luxe", 
            prodName7: "Ordinateur de Bureau",
            prodName8: "Tailleur Femme",
            prodButton: "Ajouter au Panier",
            testTitle: "Ce que disent nos clients",
            testText1: "\"Les produits sont de haute qualité et l'expédition a été incroyablement rapide! Une expérience de shopping fantastique.\"",
            testName1: "- Andra Keza",
            testText2: "\"J'adore la variété des produits. L'équipe du service client a été très utile avec ma commande.\"",
            testName2: "- Big Sam",
            videoTitle: "Pourquoi nous choisir?",
            aboutTitle: "À Propos de TriBuy",
            aboutText: "TriBuy est une plateforme de commerce électronique moderne dédiée à offrir une expérience d'achat fluide. Notre mission est de connecter les clients avec des produits de qualité du monde entier à des prix compétitifs. Nous croyons en la satisfaction client et en l'établissement de la confiance grâce à la transparence et à un service fiable. Notre équipe travaille sans relâche pour trouver les meilleurs produits et assurer un processus de livraison sans heurts, tout en offrant un soutien inégalé.",
            contactTitle: "Contactez-nous",
            contactNamePlaceholder: "Votre Nom",
            contactEmailPlaceholder: "Votre E-mail",
            contactMessagePlaceholder: "Votre Message",
            contactButton: "Envoyer un message",
            footerTitle: "TriBuy🛒",
            footerSubtitle: "Achetez Mieux, Vivez Mieux.",
            footerLinksTitle: "Liens Rapides",
            footerLink1: "À Propos de Nous",
            footerLink2: "Politique de Confidentialité",
            footerLink3: "Conditions d'Utilisation",
            footerContactTitle: "Contactez-nous",
            footerAddress: "Ville de Kigali, Rwanda",
            footerMapTitle: "Notre Emplacement",
            footerCopyright: "© 2025 TriBuy🛒. propulsé par NEXØD",
            viewMoreBtn: "Voir Plus",
            cartMessage: "Vous avez un nouvel article dans votre panier !",
            mockUpAlert: "Ceci est une maquette. La fonctionnalité nécessite un serveur dorsal."
        },
        sw: {
            navHome: "Mwanzo",
            navCategories: "Kategoria",
            navProducts: "Bidhaa",
            navTestimonials: "Maoni",
            navAbout: "Kuhusu",
            navContact: "Wasiliana Nasi",
            settingsTitle: "Mipangilio",
            themeTitle: "Mandhari",
            themeDark: "Hali ya Giza",
            themeLight: "Hali ya Mwangaza",
            languageTitle: "Lugha",
            logoutLink: "Toka",
            heroTitle: "Nunua Smart, Ishi Vizuri",
            heroSubtitle: "Gundua ofa bora zaidi kwenye vifaa vya kielektroniki, mitindo, na zaidi.",
            searchPlaceholder: "Tafuta bidhaa...",
            heroButton: "Nunua Sasa",
            catTitle: "Nunua kwa Kategoria",
            catElectronics: "Vifaa vya Elektroniki",
            catFashion: "Mitindo",
            catHome: "Vifaa vya Nyumbani",
            catFood: "Vyombo vya Jikoni",
            prodTitle: "Bidhaa Mpya Zinazovuma", 
            // Featured Product Names (translated)
            prodName1: "Simu Mahiri", 
            prodName2: "Saa Mahiri", 
            prodName3: "Viatu vya Kukimbia vya Kitaalamu", 
            prodName4: "Mabegi ya Mkono ya Kawaida", 
            prodName5: "Mashine ya Kahawa ya Kifahari",
            prodName6: "Magari ya Kifahari", 
            prodName7: "Kompjuta ya Dawati",
            prodName8: "Suti ya Wanawake",
            prodButton: "Ongeza kwenye Kikapu",
            testTitle: "Wateja Wetu Wanasema Nini",
            testText1: "\"Bidhaa ni za ubora wa juu na usafirishaji ulikuwa wa haraka sana! Uzoefu mzuri wa ununuzi.\"",
            testName1: "- Andra Keza",
            testText2: "\"Napenda anuwai ya bidhaa. Timu ya huduma kwa wateja ilinisaidia sana na agizo langu.\"",
            testName2: "- Big Sam",
            videoTitle: "Kwa Nini Ununue Nasi?",
            aboutTitle: "Kuhusu TriBuy",
            aboutText: "TriBuy ni jukwaa la kisasa la biashara ya mtandaoni lililojitolea kutoa uzoefu wa ununuzi usio na mshono. Dhamira yetu ni kuwaunganisha wateja na bidhaa bora kutoka kote ulimwenguni kwa bei za ushindani. Tunaamini katika kuridhika kwa wateja na kujenga uaminifu kupitia uwazi na huduma ya kuaminika. Timu yetu inafanya kazi bila kuchoka kupata bidhaa bora zaidi na kuhakikisha mchakato wa utoaji laini, huku tukitoa msaada usio na kifani.",
            contactTitle: "Wasiliana Nasi",
            contactNamePlaceholder: "Jina Lako",
            contactEmailPlaceholder: "Barua Pepe Yako",
            contactMessagePlaceholder: "Ujumbe Wako",
            contactButton: "Tuma Ujumbe",
            footerTitle: "TriBuy🛒",
            footerSubtitle: "Nunua Smart, Ishi Vizuri.",
            footerLinksTitle: "Viungo vya Haraka",
            footerLink1: "Kuhusu Sisi",
            footerLink2: "Sera ya Faragha",
            footerLink3: "Masharti ya Huduma",
            footerContactTitle: "Wasiliana Nasi",
            footerAddress: "Jiji la Kigali, Rwanda",
            footerMapTitle: "Eneo Letu",
            footerCopyright: "© 2025 TriBuy🛒. Imetengenezwa na NEXØD",
            viewMoreBtn: "Onyesha Zaidi",
            cartMessage: "Una bidhaa mpya kwenye kikapu chako!",
            mockUpAlert: "Hii ni mfano tu. Utendaji unahitaji seva ya nyuma."
        },
        rw: {
            navHome: "Ahabanza",
            navCategories: "Ibyiciro",
            navProducts: "Ibicuruzwa",
            navTestimonials: "Ibyavuzwe",
            navAbout: "Kuri twe",
            navContact: "Twandikire",
            settingsTitle: "Imiterere",
            themeTitle: "Insanganyamatsiko",
            themeDark: "Uburyo bwijimye",
            themeLight: "Uburyo bwa kera",
            languageTitle: "Ururimi",
            logoutLink: "Gusohoka",
            heroTitle: "Gura neza, ubuzima bwawe burusheho kuba bwiza",
            heroSubtitle: "Gura neza kandi ubone amafaranga make ku by'amashanyarazi bigezweho, imyambaro, n'ibindi byinshi.",
            searchPlaceholder: "Shakisha ibicuruzwa...",
            heroButton: "Gura nonaha",
            catTitle: "Gura mu byiciro",
            catElectronics: "Ibikoresho by'amashanyarazi",
            catFashion: "Imyambaro",
            catHome: "Ibicuruzwa byo mu rugo",
            catFood: "Ibikoresho byo mu Jikoni",
            prodTitle: "Ibicuruzwa bishya bigezweho", 
            // Featured Product Names (translated)
            prodName1: "Telefoni Ngendanwa", 
            prodName2: "Isaha ya Smart", 
            prodName3: "Inkweto zo Kwiruka za Pro", 
            prodName4: "Amabegi y'Intoki ya Classic", 
            prodName5: "Imashini ikora Ikawa Nziza",
            prodName6: "Iimodoka za Luxury", 
            prodName7: "Mudastari wo ku Meza",
            prodName8: "Kotege y'Abagore",
            prodButton: "Ongeraho ku Igikapu",
            testTitle: "Ibyavuzwe n'abakiriya bacu",
            testText1: "\"Ibicuruzwa birizewe kandi byasohotse vuba cyane! Uburyo bwo kugura bugezweho.",
            testName1: "-Andra Keza",
            testText2: "\"Nakunze ibicuruzwa bitandukanye. Itsinda ry'abasigira abakiriya ryanyfashije cyane kuko rinyoboye kugura neza.\"",
            testName2: "- Big Sam ",
            videoTitle: "Kuki ugura muri twe?",
            aboutTitle: "Kuri TriBuy",
            aboutText: "TriBuy ni urubuga rushya rwa e-commerce rwishyira mu murongo wo gutanga serivisi yizewe yo kugura. Intego yacu ni uguuza abakiriya bacu ibicuruzwa bifite ubuziranenge bivuye ku isi hose ku giciro cyiza cyane. Twizeye ko abakiriya bacu bazishima kandi ko bazizera ibikorwa byacu. Itsinda ryacu rikorana umwete kugirango ribone ibicuruzwa byiza kandi riza iby'amashyaka y'abakiriya buri gihe.",
            contactTitle: "Twandikire",
            contactNamePlaceholder: "Amazina yawe",
            contactEmailPlaceholder: "Email yawe",
            contactMessagePlaceholder: "Ubutumwa bwawe",
            contactButton: "Ohereza ubutumwa",
            footerTitle: "TriBuy🛒",
            footerSubtitle: "Gura neza, ubuzima bwawe burusheho kuba bwiza.",
            footerLinksTitle: "Aho ushobora gusura",
            footerLink1: "Kuri twe",
            footerLink2: "Politiki y'Ibanga",
            footerLink3: "Amategeko y'Uburyo bwo Gukoresha",
            footerContactTitle: "Twandikire",
            footerAddress: "Kigali-City, Rwanda",
            footerMapTitle: "Aho dukorera",
            footerCopyright: "© 2025 TriBuy🛒. Bikozwe na NEXØD",
            viewMoreBtn: "Reba byinshi",
            cartMessage: "Ufite ikintu gishya mu Igikapu cyawe!",
            mockUpAlert: "Uru ni urupapuro rwa mbere gusa. Ibyifuzo byawe bikeneye seriveri."
        }
    };

    // --- Header Scroll Effect ---
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'var(--bg-light-color)';
        } else {
            header.style.backgroundColor = 'var(--bg-color)';
        }
    });

    // --- Scroll-triggered Animations ---
    const animatedElements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2,
    });

    animatedElements.forEach(element => {
        element.classList.add('hidden');
        observer.observe(element);
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Back to Top Button Logic ---
    const backToTopButton = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Dark/Light Theme Switcher ---
    const settingsIcon = document.getElementById('settings-icon');
    const settingsMenu = document.getElementById('settings-menu');
    const darkModeIcon = document.getElementById('dark-mode-icon');
    const lightModeIcon = document.getElementById('light-mode-icon');

    settingsIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsMenu.style.display = settingsMenu.style.display === 'none' ? 'block' : 'none';
        document.getElementById('cart-message').style.display = 'none'; // Close cart message if open
        document.getElementById('search-overlay').style.display = 'none'; // Close search overlay if open
        document.getElementById('view-more-overlay').style.display = 'none'; // Close new overlay
    });
    document.body.addEventListener('click', () => {
        settingsMenu.style.display = 'none';
    });

    darkModeIcon.addEventListener('click', () => {
        document.body.classList.add('light-mode');
        darkModeIcon.style.display = 'none';
        lightModeIcon.style.display = 'flex';
    });

    lightModeIcon.addEventListener('click', () => {
        document.body.classList.remove('light-mode');
        darkModeIcon.style.display = 'flex';
        lightModeIcon.style.display = 'none';
    });

    // --- Mobile Menu Toggle ---
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.querySelector('.navbar');
    menuIcon.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // --- Hero Title Auto-Typing Effect (Twice) ---
    const heroTitle = document.getElementById('hero-title');
    const typingSpeed = 90;
    let i = 0;
    let loopCount = 0;
    const maxLoops = Infinity; // Number of times to repeat
    let currentText = '';

    function typeWriter() {
        if (loopCount < maxLoops) {
            if (i < currentText.length) {
                heroTitle.textContent += currentText.charAt(i);
                i++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                // End of a loop, reset for the next one
                heroTitle.classList.add('typing-done');
                setTimeout(() => {
                    heroTitle.textContent = '';
                    heroTitle.classList.remove('typing-done');
                    i = 0;
                    loopCount++;
                    if (loopCount < maxLoops) {
                        setTimeout(typeWriter, 1000); // 1-second pause between loops
                    }
                }, 2000); // 2-second pause before erasing and restarting
            }
        } else {
            heroTitle.classList.add('typing-done');
        }
    }

    // --- Cart Message Dropdown ---
    const cartIcon = document.getElementById('cart-icon');
    const cartMessage = document.getElementById('cart-message');
    const closeCartMessage = cartMessage.querySelector('.close-icon');

    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // Prevents body click from closing it immediately
        cartMessage.style.display = 'flex';
        settingsMenu.style.display = 'none'; // Close settings menu if open
        document.getElementById('search-overlay').style.display = 'none'; // Close search overlay if open
        document.getElementById('view-more-overlay').style.display = 'none'; // Close new overlay
    });

    closeCartMessage.addEventListener('click', () => {
        cartMessage.style.display = 'none';
    });

    // Close cart message if user clicks anywhere else
    document.body.addEventListener('click', (e) => {
        if (!cartMessage.contains(e.target) && e.target.id !== 'cart-icon' && !e.target.closest('#cart-icon')) {
            cartMessage.style.display = 'none';
        }
    });

    // --- Product Data ---
    const productData = [
        // Featured Products (names now match the updated translations for consistency)
          { id: 'prod-1', nameKey: 'prodName1', name: 'Hoodies', price: '45,000Frw', image: 'images/Hoodie1.jpg', category: 'fashion' },
        { id: 'prod-2', nameKey: 'prodName2', name: 'Smartwatch ', price: '120,000Frw', image: 'images/wach2.jpg', category: 'electronics' },
        { id: 'prod-3', nameKey: 'prodName3', name: 'Classic boots', price: '45,000Frw', image: 'images/wsho1.jpg', category: 'fashion' },
        { id: 'prod-4', nameKey: 'prodName4', name: 'Travelling Bag', price: '300,000Frw', image: 'images/bag7.jpg', category: 'fashion' },
        { id: 'prod-5', nameKey: 'prodName5', name: 'Towels', price: '45,000Frw', image: 'images/Towel1.jpg', category: 'fashion' },
        { id: 'prod-6', nameKey: 'prodName6', name: 'Home fumes devices', price: '35,000Frw', image: 'images/homefumes1.jpg', category: 'electronics' },
        { id: 'prod-7', nameKey: 'prodName7', name: 'Headsets', price: '40,000Frw', image: 'images/hdset1.jpg', category: 'electronics' },
        { id: 'prod-8', nameKey: 'prodName8', name: 'Women night cloths', price: '30,000Frw', image: 'images/robe4.jpg', category: 'fashion' },


        // The rest of the product data remains as it was, using their original names for search/category pages.
        { id: 'prod-9', nameKey: 'prodName9', name: 'wireless headphones', price: '40,000Frw', image: 'images/neckear1.jpg', category: 'electronics' },
        { id: 'prod-10', nameKey: 'prodName10', name: 'microphone ', price: '60,000Frw', image: 'images/mic1.jpg', category: 'electronics' },
        { id: 'prod-11', nameKey: 'prodName11', name: 'power back', price: '50,000Frw', image: 'images/pow1.jpg', category: 'electronics' },
        { id: 'prod-12', nameKey: 'prodName12', name: 'camera', price: '350,00Frw', image: 'images/cam1.jpg', category: 'electronics' },
        { id: 'prod-13', nameKey: 'prodName13', name: 'camera', price: '350,000Frw', image: 'images/cam2.jpg', category: 'electronics' },
        { id: 'prod-14', nameKey: 'prodName14', name: 'Beanie cap', price: '9,000Frw', image: 'images/cap2.jpg', category: 'fashion' },
        { id: 'prod-15', nameKey: 'prodName15', name: 'trendy cap', price: '15,000Frw', image: 'images/cap1.jpg', category: 'fashion' },
        { id: 'prod-16', nameKey: 'prodName16', name: 'Shemagh cap', price: '45,000Frw', image: 'images/cap3.jpg', category: 'fashion' },
        { id: 'prod-17', nameKey: 'prodName17', name: 'Arm Bracelets', price: '12,800Frw', image: 'images/bras1.jpg', category: 'fashion' },
        { id: 'prod-18', nameKey: 'prodName18', name: 'Arm Bracelets', price: '110,000Frw', image: 'images/bras3.jpg', category: 'fashion' },
        { id: 'prod-19', nameKey: 'prodName19', name: 'women bagChloe Drew Bag', price: '26,000Frw', image: 'images/bag1.jpg', category: 'fashion' },
        { id: 'prod-20', nameKey: 'prodName20', name: 'back Bag', price: '30,000Frw', image: 'images/bag5.jpg', category: 'fashion' },
        { id: 'prod-21', nameKey: 'prodName21', name: 'back Bag', price: '35,000Frw', image: 'images/bag6.jpg', category: 'fashion' },
        { id: 'prod-22', nameKey: 'prodName22', name: 'Men soes', price: '10,000Frw', image: 'images/sand4.jpg', category: 'fashion' },


        // Other products (used in category pages and search)
        { name: 'Flat TV', price: '400,000Frw', image: 'images/tv1.jpg', category: 'electronics' },
        { name: 'Wireless Headphones', price: '46,000Frw', image: 'images/hdset2.jpg', category: 'electronics' },
        { name: 'Gaming Console', price: '140,067,000Frw', image: 'images/gm1.jpg', category: 'electronics' },
        { name: '4K Smart TV', price: '600,000Frw', image: 'images/tv2.jpg', category: 'electronics' },
        { name: 'Portable Speaker', price: '302,000Frw', image: 'images/spek1.jpg', category: 'electronics' },
        { name: 'Portable Speaker', price: '150.000Frw', image: 'images/spek2.jpg', category: 'electronics' },
        { name: 'smart phone', price: '990.000Frw', image: 'images/tab1.jpg', category: 'electronics' },
        { name: 'Min fan', price: '25,000Frw', image: 'images/fresh1.jpg', category: 'electronics' },
        { name: 'Wireless Mouse', price: '35,000Frw', image: 'images/ma1.jpg', category: 'electronics' },
        { name: 'Wireless Keyboard', price: '40,000Frw', image: 'images/key1.jpg', category: 'electronics' },
        { name: 'Home fumes device', price: '39,000Frw', image: 'images/homefumes2.jpg', category: 'electronics' },
        { name: 'smart phone', price: '600,000Frw', image: 'images/Google Pixel 7 pro.jpg', category: 'electronics' },
        { name: 'Vaccum cleaner', price: '75,000Frw', image: 'images/vac1.jpg', category: 'electronics' },



        { name: 'Leather Jacket', price: '30,000Frw', image: 'images/lath1.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t1.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t2.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t3.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t4.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t5.jpg', category: 'fashion' },
        { name: 'Casual-tshirts', price: '18,000Frw', image: 'images/t6.jpg', category: 'fashion' },
        { name: 'men trouser', price: '16,000Frw', image: 'images/tra1.jpg', category: 'fashion' },
        { name: 'men trouser', price: '16,000Frw', image: 'images/tra2.jpg', category: 'fashion' },
        { name: 'women trousers', price: '14,000Frw', image: 'images/tra3.jpg', category: 'fashion' },
        { name: 'Women pants', price: '14,000Frw', image: 'images/tru3.jpg', category: 'fashion' },
        { name: 'Sport snakers', price: '47,000Frw', image: 'images/shoe2.jpg', category: 'fashion' },
        { name: 'men shoes', price: '65,000Frw', image: 'images/shoe4.jpg', category: 'fashion' },
        { name: 'Classic women shoe', price: '138,000Frw', image: 'images/wsho4.jpg', category: 'fashion' },
        { name: 'sandals', price: '45,000Frw', image: 'images/sand2.jpg', category: 'fashion' },
        { name: 'Women suits', price: '120,000Frw', image: 'images/sut1.jpg', category: 'fashion' },
        { name: 'Women suits', price: '130,000Frw', image: 'images/sut4.jpg', category: 'fashion' },
        { name: 'Classic Women dress', price: '100,000Frw', image: 'images/dres3.jpg', category: 'fashion' },
        { name: 'Men suits', price: '170,000Frw', image: 'images/msut1.jpg', category: 'fashion' },
        { name: 'Men suits', price: '180,000Frw', image: 'images/msut4.jpg', category: 'fashion' },
        { name: 'Men suits', price: '185,000Frw', image: 'images/msut6.jpg', category: 'fashion' },
        { name: 'Bags', price: '30,000Frw', image: 'images/bag4.jpg', category: 'fashion' },
        { name: 'Glasses', price: '18,300Frw', image: 'images/glass1.jpg', category: 'fashion' },
        { name: 'Glasses', price: '17,300Frw', image: 'images/glass2.jpg', category: 'fashion' },
        { name: 'Glasses', price: '15,500Frw', image: 'images/glass3.jpg', category: 'fashion' },
        { name: 'Glasses', price: '17,000Frw', image: 'images/glass4.jpg', category: 'fashion' },
        { name: 'Glasses', price: '18,000Frw', image: 'images/glass5.jpg', category: 'fashion' },
        { name: 'Necklase', price: '20,000Frw', image: 'images/neck1.jpg', category: 'fashion' },
        { name: 'Necklase', price: '25,000Frw', image: 'images/neck2.jpg', category: 'fashion' },
        { name: 'Sandal', price: '40,000Frw', image: 'images/sand3.jpg', category: 'fashion' },
        { name: 'blacelets', price: '150,000Frw', image: 'images/neck5.jpg', category: 'fashion' },
        { name: 'Necklase', price: '21,000Frw', image: 'images/neck6.jpg', category: 'fashion' },
        { name: 'Necklase', price: '20,000Frw', image: 'images/neck3.jpg', category: 'fashion' },
        { name: 'Necklase', price: '22,000Frw', image: 'images/neck4.jpg', category: 'fashion' },
        { name: 'Men pajamas', price: '18,000Frw', image: 'images/mencloth1.jpg', category: 'fashion' },
        { name: 'Men pajamas', price: '18,000Frw', image: 'images/mencloths2.jpg', category: 'fashion' },
        { name: 'Pajamas', price: '25,000Frw', image: 'images/Hooded Pajamas.jpg', category: 'fashion' },
        { name: 'Girls pajamas', price: '17,000Frw', image: 'images/girlcloth3.jpg', category: 'fashion' },
        { name: 'Girls pajamas', price: '18,00Frw', image: 'images/girlcloth4.jpg', category: 'fashion' },
        { name: 'Girls pajamas', price: '17,000Frw', image: 'images/girlcloth5.jpg', category: 'fashion' },
        { name: 'Bath slippers', price: '10,000Frw', image: 'images/slippers5.jpg', category: 'fashion' },
        { name: 'Room slippers', price: '16,000Frw', image: 'images/slippers1.jpg', category: 'fashion' },
        { name: 'Room slippers', price: '17,000Frw', image: 'images/slippers2.jpg', category: 'fashion' },
        { name: 'Kids slippers', price: '15,000Frw', image: 'images/slippers3.jpg', category: 'fashion' },
        { name: 'Room slippers', price: '15,000Frw', image: 'images/slippers4.jpg', category: 'fashion' },
        { name: 'Bath robes', price: '10,000Frw', image: 'images/robe1.jpg', category: 'fashion' },
        { name: 'Bath robes', price: '10,000Frw', image: 'images/robe2.jpg', category: 'fashion' },
        { name: 'Bath robes', price: '10,000Frw', image: 'images/robe3.jpg', category: 'fashion' },
        { name: 'Bath robes', price: '10,000Frw', image: 'images/robe4.jpg', category: 'fashion' },
        { name: 'Asymmetrical girl outfit', price: '15,000Frw', image: 'images/gilr1.jpg', category: 'fashion' },
        { name: 'Asymmetrical girl outfit', price: '16,000Frw', image: 'images/gilr2.jpg', category: 'fashion' },
        { name: 'Jacket', price: '37,000Frw', image: 'images/jacket.jpg', category: 'fashion' },
        { name: 'Hoodie', price: '40,000Frw', image: 'images/Hoodie2.jpg', category: 'fashion' },
        { name: 'Boy clothes', price: '60,000Frw', image: 'images/boy.jpg', category: 'fashion' },
        { name: 'Girl clothes', price: '70,000Frw', image: 'images/gir.jpg', category: 'fashion' },
        { name: 'Kids shoes', price: '29,000Frw', image: 'images/kidshoe.jpg', category: 'fashion' },
        { name: 'Dulag', price: '8,000Frw', image: 'images/dul1.jpg', category: 'fashion' },
        { name: ' Swoosh Headband', price: '9,000Frw', image: 'images/dul3.jpg', category: 'fashion' },



        { name: 'Condiment Cup Organizer', price: '48,000Frw', image: 'images/cuph1.jpg', category: 'home' },
        { name: 'Office desk', price: '120,000Frw', image: 'images/cupb1.jpg', category: 'home' },
        { name: 'Wide robe', price: '450,000Frw', image: 'images/cup2.jpg', category: 'home' },
        { name: 'Office desk', price: '290,000Frw', image: 'images/cupb2.jpg', category: 'home' },
        { name: 'Mosquito net', price: '70,000Frw', image: 'images/net1.jpg', category: 'home' },
        { name: 'Mosquito net', price: '73,000Frw', image: 'images/net2.jpg', category: 'home' },
        { name: 'cupboard', price: '100,000Frw', image: 'images/cup1.jpg', category: 'home' },
        { name: 'Mosquito net', price: '85,000Frw', image: 'images/net3.jpg', category: 'home' },
        { name: 'Mosquito net', price: '80,000Frw', image: 'images/net4.jpg', category: 'home' },
        { name: 'Bed Sheets', price: '38,500Frw', image: 'images/beds1.jpg', category: 'home' },
        { name: 'Bed Sheets', price: '35,000Frw', image: 'images/beds2.jpg', category: 'home' },
        { name: 'Computer Desk with Keyboard Tray', price: '95,000Frw', image: 'images/compd1.jpg', category: 'home' },
        { name: 'Smart Lights', price: '40,800Frw', image: 'images/bedl1.jpg', category: 'home' },
        { name: 'Curtains', price: '25,000Frw', image: 'images/cut1.jpg', category: 'home' },
        { name: 'Curtains', price: '25,000Frw', image: 'images/cut2.jpg', category: 'home' },
        { name: 'bed', price: '480,000Frw', image: 'images/bed1.jpg', category: 'home' },
        { name: 'bed', price: '210,000Frw', image: 'images/bed2.jpg', category: 'home' },
        { name: 'bed', price: '350,000Frw', image: 'images/bed3.jpg', category: 'home' },
        { name: 'Design Wall Shelf ', price: '55,000Frw', image: 'images/bothold.jpg', category: 'home' },
        { name: 'Shoe organizer', price: '45,000Frw', image: 'images/shoehold1.jpg', category: 'home' },
        { name: 'bedshits', price: '80,000Frw', image: 'images/bed4.jpg', category: 'home' },
        { name: 'Saloon rug', price: '150,000Frw', image: 'images/homerug3.jpg', category: 'home' },
        { name: 'Saloon rug', price: '110,000Frw', image: 'images/homerug4.jpg', category: 'home' },
        { name: 'Saloon welcome rug', price: '40,000Frw', image: 'images/homerug1.jpg', category: 'home' },



        { name: 'coffee mashine', price: '120,000Frw', image: 'images/coffe1.jpg', category: 'food' },
        { name: 'coffee mashine', price: '130,000Frw', image: 'images/coffe2.jpg', category: 'food' },
        { name: 'coffee mashine', price: '150,000Frw', image: 'images/coffe3.jpg', category: 'food' },
        { name: 'cups', price: '15,000Frw', image: 'images/cups1.jpg', category: 'food' },
        { name: 'cups', price: '16,000Frw', image: 'images/cups2.jpg', category: 'food' },
        { name: 'FLyer mashine', price: '250,000Frw', image: 'images/fly1.jpg', category: 'food' },
        { name: 'source pan', price: '30,000Frw', image: 'images/sos1.jpg', category: 'food' },
        { name: 'source pan', price: '30,000Frw', image: 'images/sos2.jpg', category: 'food' },
        { name: 'Water bottles', price: '20,000Frw', image: 'images/bot1.jpg', category: 'food' },
        { name: 'Specialty Tea bottle', price: '20,000Frw', image: 'images/bot2.jpg', category: 'food' },
        { name: 'Pesto Sauce', price: '120,000Frw', image: 'images/brend1.jpg', category: 'food' },
        { name: 'Cookware', price: '97,000Frw', image: 'images/kit1.png', category: 'food' },
        { name: 'Fridge', price: '19,200Frw', image: 'images/kit2.jpg', category: 'food' },
        { name: 'Water dispenser', price: '55,000Frw', image: 'images/kit3.jpg', category: 'food' },
        { name: 'Plates', price: '30,000Frw', image: 'images/kit4.jpg', category: 'food' },
    ];

    // --- Search Overlay Functionality ---
    const headerSearchIcon = document.getElementById('header-search-icon');
    const headerSearchInput = document.querySelector('.search-container input');
    const heroSearchInput = document.getElementById('hero-search-input');
    const heroSearchIcon = document.getElementById('hero-search-icon');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearchOverlay = searchOverlay.querySelector('.close-btn');
    const searchResultsGrid = document.getElementById('search-results-grid');

    function displaySearchResults(query) {
        searchResultsGrid.innerHTML = '';
        const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';

        const filteredProducts = productData.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.category.toLowerCase().includes(query.toLowerCase())
        );

        if (filteredProducts.length > 0) {
            filteredProducts.forEach(product => {
                const productDiv = document.createElement('div');
                productDiv.classList.add('search-item');

                // Buttons in search overlay intentionally use href="#" and trigger mock-up alert
                productDiv.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <h4 class="search-item-name">${product.name}</h4>
                    <p class="search-item-price">${product.price}</p>
                    <a href="#" class="add-to-cart">${translations[savedLanguage].prodButton}</a>
                `;
                searchResultsGrid.appendChild(productDiv);
            });
        } else {
            searchResultsGrid.innerHTML = `<p style="text-align:center; width:100%; color: var(--text-color);">No products found for "${query}".</p>`;
        }

        searchOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Bind search function to both inputs and icons
    headerSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && headerSearchInput.value.trim() !== '') {
            displaySearchResults(headerSearchInput.value.trim());
        }
    });
    headerSearchIcon.addEventListener('click', () => {
        if (headerSearchInput.value.trim() !== '') {
            displaySearchResults(headerSearchInput.value.trim());
        }
    });

    heroSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && heroSearchInput.value.trim() !== '') {
            displaySearchResults(heroSearchInput.value.trim());
        }
    });
    heroSearchIcon.addEventListener('click', () => {
        if (heroSearchInput.value.trim() !== '') {
            displaySearchResults(heroSearchInput.value.trim());
        }
    });

    closeSearchOverlay.addEventListener('click', () => {
        searchOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // --- View More Overlay for Featured Products ---
    const featuredViewMoreBtn = document.getElementById('featured-view-more-btn');
    const viewMoreOverlay = document.getElementById('view-more-overlay');
    const viewMoreCloseBtn = viewMoreOverlay.querySelector('.close-btn');
    const viewMoreGrid = document.getElementById('view-more-grid');

    featuredViewMoreBtn.addEventListener('click', () => {
        viewMoreGrid.innerHTML = '';
        const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';
        // Display the first 8 products (which are the featured ones)
        const initialFeatured = productData.slice(0, 8);

        initialFeatured.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('view-more-item');

            // Look up the translated name for featured products
            const productName = translations[savedLanguage][product.nameKey] || product.name;

            // Buttons in view-more overlay intentionally use href="#" and trigger mock-up alert
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${productName}">
                <h4 class="view-more-item-name">${productName}</h4>
                <p class="view-more-item-price">${product.price}</p>
                <a href="#" class="add-to-cart">${translations[savedLanguage].prodButton}</a>
            `;
            viewMoreGrid.appendChild(productDiv);
        });

        viewMoreOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        settingsMenu.style.display = 'none';
        cartMessage.style.display = 'none';
        searchOverlay.style.display = 'none';
    });

    viewMoreCloseBtn.addEventListener('click', () => {
        viewMoreOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    function updateContent(language) {
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[language][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[language][key];
                } else if (element.classList.contains('product-name')) {
                    // Special case for featured product names in the main grid
                    const prodKey = element.getAttribute('data-key');
                    element.textContent = translations[language][prodKey];
                }
                else {
                    element.textContent = translations[language][key];
                }
            }
        });

        // Update placeholder text in specific sections if needed
        document.querySelector('.hero-search-bar-container input').placeholder = translations[language].searchPlaceholder;
        document.querySelector('.search-container input').placeholder = translations[language].searchPlaceholder;

        // Update the cart message span content (it's inside a p tag in HTML)
        const cartMessageP = document.getElementById('cart-message').querySelector('p');
        if (cartMessageP) {
            cartMessageP.innerHTML = translations[language].cartMessage;
        }

        // Update the footer copyright to match the content in translations
        const footerBottom = document.querySelector('.footer-bottom');
        if (footerBottom) {
            footerBottom.textContent = translations[language].footerCopyright;
        }
    }

    // Set up language switchers
    document.querySelectorAll('.language-options .icon-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            updateContent(lang);
            localStorage.setItem('websiteLanguage', lang);

            // Restart the typing animation
            heroTitle.textContent = '';
            i = 0;
            loopCount = 0;
            currentText = translations[lang].heroTitle;
            typeWriter();
        });
    });

    // Load saved language or default to English
    const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';
    updateContent(savedLanguage);

    // Initial call to start the typing effect on page load
    const initialLanguage = localStorage.getItem('websiteLanguage') || 'en';
    currentText = translations[initialLanguage].heroTitle;
    typeWriter();


    // --- Category Page Logic ---
    const categoryPage = document.getElementById('category-page');
    const closeIcon = document.getElementById('close-icon');
    const categoryTitle = document.getElementById('category-page-title');
    const categoryList = document.getElementById('category-item-list');
    const showMoreBtn = document.getElementById('show-more-btn');

    const categoryItemsData = {
        electronics: productData.filter(p => p.category === 'electronics'),
        fashion: productData.filter(p => p.category === 'fashion'),
        home: productData.filter(p => p.category === 'home'),
        food: productData.filter(p => p.category === 'food'),
    };

    let currentCategory = '';
    let itemsShown = 3;
    const itemsPerPage = 3;

    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';
            currentCategory = card.getAttribute('data-category');

            const categoryKeys = {
                'electronics': 'catElectronics',
                'fashion': 'catFashion',
                'home': 'catHome',
                'food': 'catFood'
            };
            categoryTitle.textContent = translations[savedLanguage][categoryKeys[currentCategory]];

            const items = categoryItemsData[currentCategory];
            itemsShown = itemsPerPage;
            loadCategoryItems(items, itemsShown);

            categoryPage.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Disable background scrolling
        });
    });

    closeIcon.addEventListener('click', () => {
        categoryPage.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable background scrolling
    });

    showMoreBtn.addEventListener('click', () => {
        itemsShown += itemsPerPage;
        const items = categoryItemsData[currentCategory];
        loadCategoryItems(items, itemsShown);
    });

    // **FIX APPLIED HERE:** Ensure the dynamically generated "Add to Cart" button in the Category Page has the WhatsApp link.
    function loadCategoryItems(items, count) {
        categoryList.innerHTML = '';
        const itemsToDisplay = items.slice(0, count);
        const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';

        itemsToDisplay.forEach(item => {
            const itemHTML = `
                <div class="category-item">
                    <img src="${item.image}" alt="${item.name}">
                    <h4 class="category-item-name">${item.name}</h4>
                    <p class="category-item-price">${item.price}</p>
                    <a href="https://wa.me/2507857611924" data-key="prodButton" class="add-to-cart">${translations[savedLanguage].prodButton}</a>
                </div>
            `;
            categoryList.innerHTML += itemHTML;
        });

        if (count >= items.length) {
            showMoreBtn.style.display = 'none';
        } else {
            showMoreBtn.style.display = 'block';
        }
    }

    // --- Placeholder Alert and WhatsApp Functionality Fix (Modified) ---
    document.addEventListener('click', (e) => {
        const target = e.target;
        
        // Check if the click is on an add to cart button
        if (target.classList.contains('add-to-cart')) {
            
            // 1. WhatsApp Action for Main Grid and Category Page:
            // If the button is NOT inside the Search Overlay or View More Overlay, 
            // we allow the default link action (the WhatsApp link).
            if (!target.closest('#search-overlay') && !target.closest('#view-more-overlay')) {
                // Do NOT call e.preventDefault() here. Let the browser follow the WhatsApp link.
                
                // Show the cart message (original site behavior)
                cartMessage.style.display = 'flex';
                setTimeout(() => {
                    cartMessage.style.display = 'none';
                }, 3000); 
                
                return; // Exit the function to let the default action proceed (to WhatsApp).
            }
            
            // 2. Mock-up Logic for Overlays (Search and View More):
            // If the button IS inside an overlay, prevent default action and show alert.
            if (target.closest('#search-overlay') || target.closest('#view-more-overlay')) {
                e.preventDefault();
                const savedLanguage = localStorage.getItem('websiteLanguage') || 'en';
                alert(translations[savedLanguage].mockUpAlert);
            }
        }
    });

});