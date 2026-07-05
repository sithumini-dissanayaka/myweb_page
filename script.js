
// ===========================
// DOM Elements
// ===========================
const sections = document.querySelectorAll("section, footer");
const navLinks = document.querySelectorAll(".nav-links a");
const navbar = document.getElementById("navbar");
const topBtn = document.getElementById("topBtn");
const loader = document.getElementById("loader");
const searchIcon = document.getElementById("searchIcon");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const modal = document.getElementById("infoModal");
const lightbox = document.getElementById("lightbox");
const newsletterForm = document.getElementById("newsletterForm");

// ===========================
// Loader
// ===========================
window.addEventListener("load", function () {
    if (loader) {
        setTimeout(() => {
            loader.classList.add("hidden");
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 800);
    }
});


// ===========================
// Active Navigation Link on Scroll
// ===========================
window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    // Highlight Contact when scrolled near the bottom of the page
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 60) {
        current = "footer";
    }

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

    // Navbar scroll effect
    if (navbar) {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    // Back to top button
    if (topBtn) {
        if (window.scrollY > 400) {
            topBtn.style.display = "block";
            topBtn.style.opacity = "1";
        } else {
            topBtn.style.opacity = "0";
            setTimeout(() => {
                if (window.scrollY <= 400) {
                    topBtn.style.display = "none";
                }
            }, 300);
        }
    }
});
// ===========================
// Scroll Reveal Animation
// ===========================
const reveals = document.querySelectorAll(".reveal");

const revealSections = () => {
    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealSections);
revealSections();

// ===========================
// Back To Top Button
// ===========================
if (topBtn) {
    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===========================
// Mobile Menu Toggle
// ===========================
if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle("active");
        menuToggle.classList.toggle("fa-bars");
        menuToggle.classList.toggle("fa-times");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            menuToggle.classList.remove("fa-times");
            menuToggle.classList.add("fa-bars");
        });
    });

    document.addEventListener("click", (e) => {
        if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.remove("active");
            menuToggle.classList.remove("fa-times");
            menuToggle.classList.add("fa-bars");
        }
    });
}


// ===========================
// Search Icon - Cool Dropdown Search
// ===========================
if (searchIcon) {
    // Create search overlay
    const searchOverlay = document.createElement('div');
    searchOverlay.id = 'searchOverlay';
    searchOverlay.innerHTML = `
        <div class="search-box">
            <div class="search-input-wrapper">
                <i class="fas fa-search"></i>
                <input type="text" id="searchInput" placeholder="Search for marine life, zones, threats..." autofocus>
                <button id="searchCloseBtn"><i class="fas fa-times"></i></button>
            </div>
            <div class="search-suggestions" id="searchSuggestions">
                <div class="suggestion-item" data-target="#marine-life">🐋 Marine Life</div>
                <div class="suggestion-item" data-target="#ocean-zones">🌊 Ocean Zones</div>
                <div class="suggestion-item" data-target="#ocean-threats">⚠️ Ocean Threats</div>
                <div class="suggestion-item" data-target="#gallery">📸 Gallery</div>
                <div class="suggestion-item" data-target="#about">📖 About Ocean</div>
                <div class="suggestion-item" data-target="#footer">📞 Contact</div>
            </div>
            <div class="search-results" id="searchResults"></div>
        </div>
    `;
    document.body.appendChild(searchOverlay);

    const searchInput = document.getElementById('searchInput');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchResults = document.getElementById('searchResults');
    const searchSuggestions = document.getElementById('searchSuggestions');

    // Open search
    searchIcon.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => {
            searchInput.focus();
        }, 300);
        document.body.style.overflow = 'hidden';
    });

    // Close search
    function closeSearch() {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        searchSuggestions.style.display = 'flex';
        document.body.style.overflow = 'auto';
    }

    searchCloseBtn.addEventListener('click', closeSearch);

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            closeSearch();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearch();
        }
    });

    // Search functionality
    const searchData = [
        { name: 'Blue Whale', category: 'Marine Life', target: '#marine-life', icon: '🐋' },
        { name: 'Dolphin', category: 'Marine Life', target: '#marine-life', icon: '🐬' },
        { name: 'Shark', category: 'Marine Life', target: '#marine-life', icon: '🦈' },
        { name: 'Sea Turtle', category: 'Marine Life', target: '#marine-life', icon: '🐢' },
        { name: 'Jellyfish', category: 'Marine Life', target: '#marine-life', icon: '🪼' },
        { name: 'Clownfish', category: 'Marine Life', target: '#marine-life', icon: '🐠' },
        { name: 'Sunlight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '☀️' },
        { name: 'Twilight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌅' },
        { name: 'Midnight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌙' },
        { name: 'Abyssal Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌊' },
        { name: 'Hadal Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🏔️' },
        { name: 'Plastic Pollution', category: 'Threats', target: '#ocean-threats', icon: '♻️' },
        { name: 'Climate Change', category: 'Threats', target: '#ocean-threats', icon: '🌡️' },
        { name: 'Overfishing', category: 'Threats', target: '#ocean-threats', icon: '🎣' },
        { name: 'About Ocean', category: 'General', target: '#about', icon: '📖' },
        { name: 'Gallery', category: 'General', target: '#gallery', icon: '📸' },
        { name: 'Contact', category: 'General', target: '#footer', icon: '📞' },
    ];

    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        const queryLower = query.toLowerCase();
        
        if (query === '') {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
            searchSuggestions.style.display = 'flex';
            return;
        }

        const results = searchData.filter(item => 
            item.name.toLowerCase().includes(queryLower) ||
            item.category.toLowerCase().includes(queryLower)
        );

        // Fetch Google web results
        let googleResults = googleMockResults[query];
        if (!googleResults) {
            // Find key case-insensitively
            const foundKey = Object.keys(googleMockResults).find(key => key.toLowerCase() === queryLower);
            if (foundKey) {
                googleResults = googleMockResults[foundKey];
            } else {
                googleResults = generateFallbackResults(query);
            }
        }
        
        let localHtml = "";
        if (results.length > 0) {
            localHtml = `
                <div class="search-section-title">Local Pages</div>
                <div class="local-search-list">
                    ${results.map(item => `
                        <div class="search-result-item" data-target="${item.target}">
                            <span class="result-icon">${item.icon}</span>
                            <div class="result-info">
                                <span class="result-name">${item.name}</span>
                                <span class="result-category">${item.category}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            localHtml = `
                <div class="search-no-result-local">
                    <p>No local matches for "<strong>${query}</strong>"</p>
                </div>
            `;
        }

        let webHtml = "";
        if (googleResults && googleResults.length > 0) {
            const displayResults = googleResults.slice(0, 2); // show top 2 in the overlay
            webHtml = `
                <div class="search-section-title">Google Web Results</div>
                <div class="web-search-list">
                    ${displayResults.map(res => `
                        <div class="search-web-result-item" data-url="${res.url}">
                            <div class="web-res-header">
                                <span class="web-res-title">${res.title}</span>
                                <span class="web-res-url">${res.displayUrl}</span>
                            </div>
                            <p class="web-res-snippet">${res.snippet}</p>
                        </div>
                    `).join('')}
                    <div class="search-web-result-more" data-query="${query.replace(/"/g, '&quot;')}">
                        See all Google results for "${query}" ↗
                    </div>
                </div>
            `;
        }

        searchSuggestions.style.display = 'none';
        searchResults.style.display = 'block';
        searchResults.innerHTML = localHtml + webHtml;

        // Register handlers for local results
        document.querySelectorAll('.search-result-item').forEach(el => {
            el.addEventListener('click', function() {
                const target = this.dataset.target;
                closeSearch();
                setTimeout(() => {
                    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
                }, 300);
            });
        });

        // Register handlers for web results
        document.querySelectorAll('.search-web-result-item').forEach(el => {
            el.addEventListener('click', function() {
                const url = this.dataset.url;
                window.open(url, '_blank');
            });
        });

        // Register handler for "See all Google results"
        document.querySelectorAll('.search-web-result-more').forEach(el => {
            el.addEventListener('click', function() {
                const q = this.dataset.query;
                closeSearch();
                setTimeout(() => {
                    openModal(q, `Google Search results for "${q}"`, 'google');
                }, 300);
            });
        });
    });

    // Click on suggestion
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const target = this.dataset.target;
            closeSearch();
            setTimeout(() => {
                document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        });
    });
}
// ===========================
// Theme Toggle (Light/Dark Mode)
// ===========================
if (themeToggle) {
    const savedTheme = localStorage.getItem("oceanTheme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.classList.remove("fa-moon");
        themeToggle.classList.add("fa-sun");
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.classList.remove("fa-moon");
            themeToggle.classList.add("fa-sun");
            localStorage.setItem("oceanTheme", "light");
        } else {
            themeToggle.classList.remove("fa-sun");
            themeToggle.classList.add("fa-moon");
            localStorage.setItem("oceanTheme", "dark");
        }
    });
}

// ===========================
// Modal System & Google Search Results
// ===========================
let currentModalQuery = "";

// Mock Database of Real Google Search Results for Ocean Explorer elements
const googleMockResults = {
    "Blue Whale": [
        {
            title: "Blue Whale | Species | WWF - World Wildlife Fund",
            url: "https://www.worldwildlife.org/species/blue-whale",
            displayUrl: "https://www.worldwildlife.org › species › blue-whale",
            snippet: "The blue whale is the largest animal on the planet, weighing up to 200 tons and stretching up to 100 feet. Learn about its habitat, threats, and conservation status."
        },
        {
            title: "Blue Whale Facts and Photos - National Geographic",
            url: "https://www.nationalgeographic.com/animals/mammals/facts/blue-whale",
            displayUrl: "https://www.nationalgeographic.com › animals › mammals › blue-whale",
            snippet: "Blue whales are the largest animals ever known to have lived on Earth. These magnificent marine mammals rule the oceans and communicate with loud, low-frequency songs."
        },
        {
            title: "Blue whale - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Blue_whale",
            displayUrl: "https://en.wikipedia.org › wiki › Blue_whale",
            snippet: "The blue whale (Balaenoptera musculus) is a marine mammal and the largest animal known to have ever existed. It belongs to the baleen whale suborder..."
        }
    ],
    "Dolphin": [
        {
            title: "Dolphins | Species | WWF - World Wildlife Fund",
            url: "https://www.worldwildlife.org/species/dolphin",
            displayUrl: "https://www.worldwildlife.org › species › dolphin",
            snippet: "Dolphins are marine mammals closely related to whales and porpoises. Learn about their intelligence, communication, and the threats they face from human activities."
        },
        {
            title: "Dolphin - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Dolphin",
            displayUrl: "https://en.wikipedia.org › wiki › Dolphin",
            snippet: "Dolphins are a widely distributed and diverse group of aquatic marine mammals. They are highly social, living in pods, and exhibit exceptional intelligence."
        },
        {
            title: "Dolphin Facts, Information, and Photos - National Geographic",
            url: "https://www.nationalgeographic.com/animals/mammals/facts/dolphins",
            displayUrl: "https://www.nationalgeographic.com › animals › mammals › dolphins",
            snippet: "Dolphins are famous for their playful behaviour and high intelligence. Discover facts about their communication, echo-location, and social pods."
        }
    ],
    "Shark": [
        {
            title: "Sharks | Species | WWF - World Wildlife Fund",
            url: "https://www.worldwildlife.org/species/shark",
            displayUrl: "https://www.worldwildlife.org › species › shark",
            snippet: "Sharks play a critical role in keeping our oceans healthy. Learn about their evolution, different species, and why their conservation is vital for marine ecosystems."
        },
        {
            title: "Shark - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Shark",
            displayUrl: "https://en.wikipedia.org › wiki › Shark",
            snippet: "Sharks are a group of elasmobranch fish characterized by a cartilaginous skeleton, five to seven gill slits on the sides of the head, and pectoral fins."
        },
        {
            title: "Shark Facts - NOAA Fisheries",
            url: "https://www.fisheries.noaa.gov/feature-story/12-shark-facts-that-may-surprise-you",
            displayUrl: "https://www.fisheries.noaa.gov › feature-story › shark-facts",
            snippet: "From their incredible senses to their prehistoric ancestry, discover 12 facts that show sharks are some of the most fascinating creatures in the ocean."
        }
    ],
    "Sea Turtle": [
        {
            title: "Sea Turtles | Species | WWF - World Wildlife Fund",
            url: "https://www.worldwildlife.org/species/sea-turtle",
            displayUrl: "https://www.worldwildlife.org › species › sea-turtle",
            snippet: "Sea turtles have played a vital role in maintaining the health of the world's oceans for over 100 million years. Explore turtle species, nesting habits, and threats."
        },
        {
            title: "Sea turtle - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Sea_turtle",
            displayUrl: "https://en.wikipedia.org › wiki › Sea_turtle",
            snippet: "Sea turtles (superfamily Chelonioidea) are marine reptiles that inhabit all of the world's oceans except the polar regions. There are seven extant species..."
        },
        {
            title: "Sea Turtle Facts - National Geographic",
            url: "https://www.nationalgeographic.com/animals/reptiles/facts/sea-turtles",
            displayUrl: "https://www.nationalgeographic.com › animals › reptiles › sea-turtles",
            snippet: "Sea turtles are ancient marine reptiles that migrate thousands of miles across oceans to feed and lay eggs. Learn about their nesting beaches and conservation status."
        }
    ],
    "Jellyfish": [
        {
            title: "Jellyfish - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Jellyfish",
            displayUrl: "https://en.wikipedia.org › wiki › Jellyfish",
            snippet: "Jellyfish and sea jellies are the informal common names given to the medusa-phase of certain gelatinous members of the subphylum Medusozoa."
        },
        {
            title: "Jellyfish | Facts, Structure, & Stings | Britannica",
            url: "https://www.britannica.com/animal/jellyfish",
            displayUrl: "https://www.britannica.com › animal › jellyfish",
            snippet: "Jellyfish, any planktonic marine member of the class Scyphozoa (phylum Cnidaria), a group of gelatinous creatures that drift with the ocean currents."
        },
        {
            title: "Jellyfish Facts and Photos - National Geographic",
            url: "https://www.nationalgeographic.com/animals/invertebrates/facts/jellyfish",
            displayUrl: "https://www.nationalgeographic.com › animals › invertebrates › jellyfish",
            snippet: "Jellyfish have drifted in the oceans for at least 500 million years, making them older than dinosaurs. Discover their anatomy, stinging mechanisms, and species."
        }
    ],
    "Clownfish": [
        {
            title: "Clownfish | National Geographic",
            url: "https://www.nationalgeographic.com/animals/fish/facts/clownfish",
            displayUrl: "https://www.nationalgeographic.com › animals › fish › clownfish",
            snippet: "Famous for their vibrant orange and white colors and symbiotic relationship with sea anemones, clownfish are small reef fish native to the warmer waters of the Pacific and Indian Oceans."
        },
        {
            title: "Amphiprioninae (Clownfish) - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Amphiprioninae",
            displayUrl: "https://en.wikipedia.org › wiki › Amphiprioninae",
            snippet: "Clownfish or anemonefish are fishes from the subfamily Amphiprioninae in the family Pomacentridae. About thirty species are recognized, living in symbiotic mutualism..."
        },
        {
            title: "Clownfish Facts & Symbiosis - Great Barrier Reef Foundation",
            url: "https://www.barrierreef.org/the-reef/creatures/clownfish",
            displayUrl: "https://www.barrierreef.org › the-reef › creatures › clownfish",
            snippet: "Learn how clownfish protect themselves using sea anemones and the key role they play in coral reef biodiversity. Discover their reproduction and survival traits."
        }
    ],
    "Sunlight Zone": [
        {
            title: "Epipelagic Zone (Sunlight Zone) - NOAA Ocean Exploration",
            url: "https://oceanexplorer.noaa.gov/facts/epipelagic.html",
            displayUrl: "https://oceanexplorer.noaa.gov › facts › epipelagic",
            snippet: "The epipelagic, or sunlight, zone is the top layer of the ocean. It extends from the surface down to 200 meters (656 feet) and contains the highest diversity of marine life."
        },
        {
            title: "The Sunlight Zone (Epipelagic) - Woods Hole Oceanographic Institution",
            url: "https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-zones/sunlight-zone/",
            displayUrl: "https://www.whoi.edu › know-your-ocean › sunlight-zone",
            snippet: "Explore the sunlight zone, the ocean's upper 200 meters. Sunlight enables photosynthesis, supporting coral reefs, phytoplankton, and most commercial fisheries."
        },
        {
            title: "Epipelagic zone - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Epipelagic_zone",
            displayUrl: "https://en.wikipedia.org › wiki › Epipelagic_zone",
            snippet: "The epipelagic zone (or sunlight zone) is the illuminated zone at the surface of the ocean. It receives enough light for photosynthesis to occur..."
        }
    ],
    "Twilight Zone": [
        {
            title: "Ocean Twilight Zone - Woods Hole Oceanographic Institution",
            url: "https://twilightzone.whoi.edu/",
            displayUrl: "https://twilightzone.whoi.edu",
            snippet: "The ocean's twilight zone (mesopelagic) spans from 200 to 1,000 meters deep. It is home to bizarre creatures, undergoes massive daily migrations, and helps regulate global climate."
        },
        {
            title: "Mesopelagic zone (Twilight Zone) - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Mesopelagic_zone",
            displayUrl: "https://en.wikipedia.org › wiki › Mesopelagic_zone",
            snippet: "The mesopelagic zone (Greek μέσος, middle), also known as the middle pelagic or twilight zone, is that part of the pelagic zone that lies between 200 and 1000 meters..."
        },
        {
            title: "The Ocean's Twilight Zone - NASA Science",
            url: "https://science.nasa.gov/earth/ocean-twilight-zone/",
            displayUrl: "https://science.nasa.gov › earth › ocean-twilight-zone",
            snippet: "NASA's EXPORTS campaign studies the twilight zone to understand how marine organisms transport carbon from the ocean surface to the deep sea."
        }
    ],
    "Midnight Zone": [
        {
            title: "Bathypelagic Zone (Midnight Zone) - NOAA Ocean Exploration",
            url: "https://oceanexplorer.noaa.gov/facts/bathypelagic.html",
            displayUrl: "https://oceanexplorer.noaa.gov › facts › bathypelagic",
            snippet: "The bathypelagic zone, or midnight zone, extends from 1,000 to 4,000 meters (3,280 to 13,120 feet) down. No sunlight reaches this layer, and the pressure is intense."
        },
        {
            title: "Bathypelagic zone - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Bathypelagic_zone",
            displayUrl: "https://en.wikipedia.org › wiki › Bathypelagic_zone",
            snippet: "The bathypelagic zone or bathyal zone (also known as midnight zone) is the part of the pelagic zone that extends from a depth of 1,000 to 4,000 m (3,300 to 13,100 ft)..."
        },
        {
            title: "Animals of the Midnight Zone - Marine Bio Conservation Society",
            url: "https://www.marinebio.org/creatures/midnight-zone/",
            displayUrl: "https://www.marinebio.org › creatures › midnight-zone",
            snippet: "Discover how anglerfish, gulper eels, and vampire squid survive in the freezing, pitch-black waters of the midnight zone using bioluminescence and special adaptions."
        }
    ],
    "Abyssal Zone": [
        {
            title: "Abyssopelagic Zone (Abyssal Zone) - NOAA Ocean Exploration",
            url: "https://oceanexplorer.noaa.gov/facts/abyssopelagic.html",
            displayUrl: "https://oceanexplorer.noaa.gov › facts › abyssopelagic",
            snippet: "The abyssopelagic, or abyssal, zone spans from 4,000 to 6,000 meters (13,120 to 19,685 feet). It is pitch black, near freezing, and has immense hydrostatic pressure."
        },
        {
            title: "Abyssal zone - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Abyssal_zone",
            displayUrl: "https://en.wikipedia.org › wiki › Abyssal_zone",
            snippet: "The abyssal zone or abyssopelagic zone is a layer of the pelagic zone of the ocean. At depths of 4,000 to 6,000 metres (13,000 to 20,000 ft), this zone remains in perpetual darkness..."
        },
        {
            title: "Abyssal Life and Ecosystems - Encyclopedia Britannica",
            url: "https://www.britannica.com/science/abyssal-zone",
            displayUrl: "https://www.britannica.com › science › abyssal-zone",
            snippet: "Learn about the ocean floor topography, hydrothermal vents, cold seeps, and specialized detrital feeders like sea cucumbers that live in the abyssal zone."
        }
    ],
    "Hadal Zone": [
        {
            title: "Hadal Zone (Trenches) - Woods Hole Oceanographic Institution",
            url: "https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-zones/hadal-zone/",
            displayUrl: "https://www.whoi.edu › know-your-ocean › hadal-zone",
            snippet: "The hadal zone consists of the ocean's deepest trenches from 6,000 to 11,000 meters. Explore the Mariana Trench and the extreme life that survives under crushing pressure."
        },
        {
            title: "Hadal zone - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Hadal_zone",
            displayUrl: "https://en.wikipedia.org › wiki › Hadal_zone",
            snippet: "The hadal zone (named after Hades), also known as the hadalpelagic zone, is the deepest region of the ocean, lying within oceanic trenches, from 6,000 to 11,000 metres..."
        },
        {
            title: "Mariana Trench: The Deepest Place on Earth - National Geographic",
            url: "https://www.nationalgeographic.com/environment/article/mariana-trench",
            displayUrl: "https://www.nationalgeographic.com › environment › mariana-trench",
            snippet: "Explore the deep scar in the Earth's crust that forms the Mariana Trench, the hadal zone's most famous trench, and learn about the expeditions that reached its bottom."
        }
    ],
    "Plastic Pollution": [
        {
            title: "Marine Plastic Pollution | IUCN Issues Brief",
            url: "https://www.iucn.org/resources/issues-brief/marine-plastic-pollution",
            displayUrl: "https://www.iucn.org › resources › issues-brief › plastic-pollution",
            snippet: "Over 400 million tons of plastic are produced every year. At least 14 million tons of plastic end up in the ocean every year, making up 80% of all marine debris."
        },
        {
            title: "Plastic Pollution Facts and Information - National Geographic",
            url: "https://www.nationalgeographic.com/environment/article/plastic-pollution",
            displayUrl: "https://www.nationalgeographic.com › environment › plastic-pollution",
            snippet: "Plastic pollution is one of the most pressing environmental issues, as rapidly increasing production of disposable plastic products overwhelms the world's ability to deal with them."
        },
        {
            title: "Marine plastic pollution - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Marine_plastic_pollution",
            displayUrl: "https://en.wikipedia.org › wiki › Marine_plastic_pollution",
            snippet: "Marine plastic pollution (or plastic pollution in the ocean) is a type of marine pollution by plastics, ranging in size from large material like nets to microplastics..."
        }
    ],
    "Climate Change": [
        {
            title: "Ocean Warming - Climate Change: Vital Signs of the Planet - NASA",
            url: "https://climate.nasa.gov/vital-signs/ocean-warming/",
            displayUrl: "https://climate.nasa.gov › vital-signs › ocean-warming",
            snippet: "Oceans absorb 90% of the excess heat generated by green-house gas emissions. Discover charts, measurements, and impacts of ocean warming on sea level rise."
        },
        {
            title: "Ocean Warming | IUCN Issues Brief",
            url: "https://www.iucn.org/resources/issues-brief/ocean-warming",
            displayUrl: "https://www.iucn.org › resources › issues-brief › ocean-warming",
            snippet: "Ocean warming is a major consequence of climate change, affecting marine species distribution, coral reefs, fisheries, and extreme weather events globally."
        },
        {
            title: "Oceans and Climate Change - United Nations",
            url: "https://www.un.org/en/climatechange/science/climate-issues/ocean",
            displayUrl: "https://www.un.org › climatechange › science › ocean",
            snippet: "The ocean is the world's greatest carbon sink, buffering the planet from extreme heat. Learn how ocean acidification and warming impact marine biodiversity."
        }
    ],
    "Overfishing": [
        {
            title: "What is Overfishing? Facts, Causes, and Solutions - WWF",
            url: "https://www.worldwildlife.org/threats/overfishing",
            displayUrl: "https://www.worldwildlife.org › threats › overfishing",
            snippet: "Overfishing is catching too many fish at once, so the breeding population becomes too depleted to recover. It is a major threat to oceans and human food security."
        },
        {
            title: "Overfishing: The Ocean's Critical Threat - National Geographic",
            url: "https://www.nationalgeographic.com/environment/article/overfishing",
            displayUrl: "https://www.nationalgeographic.com › environment › overfishing",
            snippet: "Overfishing is a global issue where fish stocks are depleted beyond sustainable levels. Explore how destructive fishing gear and subsidies contribute to the crisis."
        },
        {
            title: "Overfishing - Wikipedia",
            url: "https://en.wikipedia.org/wiki/Overfishing",
            displayUrl: "https://en.wikipedia.org › wiki › Overfishing",
            snippet: "Overfishing is the removal of a species of fish from a body of water at a rate that the species cannot fully recover from, resulting in underpopulation..."
        }
    ],
    "Take Action": [
        {
            title: "10 Ways You Can Help Save the Oceans - National Geographic",
            url: "https://www.nationalgeographic.com/environment/article/10-things-you-can-do-to-save-the-ocean",
            displayUrl: "https://www.nationalgeographic.com › environment › save-the-ocean",
            snippet: "From reducing plastic use and carbon emissions to making sustainable seafood choices, here are 10 simple actions you can take today to protect marine environments."
        },
        {
            title: "How to Help Save the Oceans - World Wildlife Fund",
            url: "https://www.worldwildlife.org/pages/how-to-help-save-the-oceans",
            displayUrl: "https://www.worldwildlife.org › pages › how-to-save-oceans",
            snippet: "Discover WWFs guides to reducing your ocean footprint, organizing beach cleanups, voting for ocean conservation policies, and raising awareness."
        },
        {
            title: "Ocean Conservation: How to Make an Impact - NOAA",
            url: "https://www.noaa.gov/education/resource-collections/ocean-coasts/ocean-conservation",
            displayUrl: "https://www.noaa.gov › education › ocean-conservation",
            snippet: "Explore educational resources and community activities to get involved in citizen science, coastal restoration, and water protection programs."
        }
    ]
};

// Fallback search result generator for custom queries
function generateFallbackResults(query) {
    const cleanQuery = query.trim();
    if (!cleanQuery) return [];
    
    const formattedQuery = cleanQuery.replace(/\s+/g, ' ');
    const firstWord = formattedQuery.split(' ')[0] || '';
    const encoded = encodeURIComponent(formattedQuery);
    
    return [
        {
            title: `${formattedQuery} - Wikipedia`,
            url: `https://en.wikipedia.org/wiki/${encoded}`,
            displayUrl: `https://en.wikipedia.org › wiki › ${firstWord.toLowerCase()}`,
            snippet: `Explore comprehensive history, facts, ecological impact, and scientific research about ${formattedQuery} on Wikipedia, the free encyclopedia.`
        },
        {
            title: `${formattedQuery} Facts, Research & Info | Encyclopedia Britannica`,
            url: `https://www.britannica.com/search?query=${encoded}`,
            displayUrl: `https://www.britannica.com › search › q=${firstWord.toLowerCase()}`,
            snippet: `Learn about the definition, history, and scientific consensus of ${formattedQuery} with expert analysis and educational resources from Britannica.`
        },
        {
            title: `${formattedQuery} - News, Articles and Discoveries | National Geographic`,
            url: `https://www.google.com/search?q=${encoded}+site:nationalgeographic.com`,
            displayUrl: `https://www.nationalgeographic.com › search › query=${firstWord.toLowerCase()}`,
            snippet: `Browse the latest news articles, photographs, and scientific discoveries related to ${formattedQuery} from National Geographic.`
        }
    ];
}

// Render Google Search Results dynamically in the modal
function renderGoogleSearchResults(query) {
    const resultsList = document.getElementById("googleResultsList");
    const searchStats = document.getElementById("googleSearchStats");
    const searchInput = document.getElementById("modalSearchInput");
    const extSearchBtn = document.getElementById("externalGoogleSearchBtn");
    
    if (!resultsList) return;
    
    currentModalQuery = query;
    if (searchInput) {
        searchInput.value = query;
    }
    
    // Set external link
    if (extSearchBtn) {
        extSearchBtn.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
    
    // Get results from database or generate fallbacks
    let results = googleMockResults[query];
    if (!results) {
        // Try case-insensitive lookup
        const foundKey = Object.keys(googleMockResults).find(key => key.toLowerCase() === query.toLowerCase());
        if (foundKey) {
            results = googleMockResults[foundKey];
        } else {
            results = generateFallbackResults(query);
        }
    }
    
    // Render stats
    const randomCount = Math.floor(Math.random() * 2000000) + 1500000;
    const randomTime = (Math.random() * 0.3 + 0.15).toFixed(2);
    if (searchStats) {
        searchStats.textContent = `About ${randomCount.toLocaleString()} results (${randomTime} seconds)`;
    }
    
    // Render list
    if (results.length === 0) {
        resultsList.innerHTML = `<div class="google-no-result">No results found for your search.</div>`;
    } else {
        resultsList.innerHTML = results.map(res => `
            <div class="google-result-item">
                <div class="google-result-breadcrumbs">
                    <span class="google-result-favicon">🌐</span>
                    <span class="google-result-url">${res.displayUrl}</span>
                </div>
                <h3 class="google-result-title">
                    <a href="${res.url}" target="_blank">${res.title}</a>
                </h3>
                <p class="google-result-snippet">${res.snippet}</p>
            </div>
        `).join('');
    }
}

// Switch between modal tabs
function switchModalTab(tabName) {
    const overviewTabBtn = document.getElementById("overviewTabBtn");
    const googleTabBtn = document.getElementById("googleTabBtn");
    const overviewPanel = document.getElementById("overviewPanel");
    const googlePanel = document.getElementById("googlePanel");
    
    if (tabName === 'overview') {
        overviewTabBtn?.classList.add("active");
        googleTabBtn?.classList.remove("active");
        overviewPanel?.classList.add("active");
        googlePanel?.classList.remove("active");
    } else if (tabName === 'google') {
        overviewTabBtn?.classList.remove("active");
        googleTabBtn?.classList.add("active");
        overviewPanel?.classList.remove("active");
        googlePanel?.classList.add("active");
        
        // Render search results for the current query
        renderGoogleSearchResults(currentModalQuery);
    }
}

function openModal(title, description, startTab = 'overview') {
    if (modal) {
        document.getElementById("modalTitle").textContent = title;
        document.getElementById("modalDesc").textContent = description;
        
        currentModalQuery = title;
        
        // Set the active tab
        switchModalTab(startTab);
        
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

// ===========================
// Lightbox System
// ===========================
function openLightbox(element) {
    if (lightbox) {
        const img = element.querySelector("img");
        const caption = element.querySelector(".gallery-overlay span");

        if (img) {
            document.getElementById("lightboxImg").src = img.src;
            document.getElementById("lightboxImg").alt = img.alt;
        }

        if (caption) {
            document.getElementById("lightboxCaption").textContent = caption.textContent;
        }

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});

// ===========================
// Newsletter Subscription
// ===========================
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const email = emailInput.value.trim();

        if (email) {
            const successMessage = document.createElement("p");
            successMessage.textContent = "✅ Thank you for subscribing! 🌊";
            successMessage.style.color = "#00C2FF";
            successMessage.style.marginTop = "10px";
            successMessage.style.fontSize = "14px";

            const oldMessage = newsletterForm.querySelector(".subscribe-success");
            if (oldMessage) {
                oldMessage.remove();
            }

            successMessage.classList.add("subscribe-success");
            newsletterForm.appendChild(successMessage);
            emailInput.value = "";

            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }
    });
}

// ===========================
// Counter Animation for Stats
// ===========================
const counters = document.querySelectorAll(".count-num");

const animateCounter = (element, target, suffix = "") => {
    let current = 0;
    const increment = target > 100 ? Math.ceil(target / 60) : 1;
    const duration = 1500;
    const steps = 60;
    const stepTime = duration / steps;

    const counterInterval = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counterInterval);
        }
        element.textContent = current.toLocaleString() + suffix;
    }, stepTime);
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const card = entry.target;
            const numElement = card.querySelector(".count-num");
            if (numElement && !card.dataset.counted) {
                const target = parseInt(card.dataset.count);
                const suffix = card.querySelector("h3")?.textContent.includes("%") ? "%" :
                              card.querySelector("h3")?.textContent.includes("+") ? "+" : "";
                animateCounter(numElement, target, suffix);
                card.dataset.counted = "true";
            }
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    const card = counter.closest(".card");
    if (card) {
        observer.observe(card);
    }
});

// ===========================
// Smooth Scroll for Navigation Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        if (href === "#") return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// ===========================
// Threat Item Click - Show Detail
// ===========================
document.querySelectorAll(".threat-item").forEach(item => {
    item.addEventListener("click", function() {
        const threatType = this.dataset.threat;
        const details = {
            "plastic": {
                title: "Plastic Pollution",
                desc: "Every year, 8 million tons of plastic enter our oceans. This plastic harms marine life through ingestion and entanglement, and breaks down into microplastics that enter the food chain."
            },
            "climate": {
                title: "Climate Change",
                desc: "Ocean temperatures have risen by 0.6°C on average. This causes coral bleaching, melting polar ice caps, rising sea levels, and changes in marine species distribution."
            },
            "fishing": {
                title: "Overfishing",
                desc: "90% of global fish stocks are either fully exploited or overfished. This disrupts marine food webs and threatens the livelihoods of millions who depend on fishing."
            }
        };

        const detail = details[threatType];
        if (detail) {
            openModal(detail.title, detail.desc);
        }
    });
});

// ===========================
// Modal Search Event Listeners
// ===========================
window.addEventListener("load", () => {
    const modalSearchInput = document.getElementById("modalSearchInput");
    const modalSearchBtn = document.getElementById("modalSearchBtn");
    
    if (modalSearchInput) {
        modalSearchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                renderGoogleSearchResults(modalSearchInput.value);
            }
        });
    }
    
    if (modalSearchBtn) {
        modalSearchBtn.addEventListener("click", () => {
            if (modalSearchInput) {
                renderGoogleSearchResults(modalSearchInput.value);
            }
        });
    }
});

// ===========================
// Console Welcome Message
// ===========================
console.log("%c🌊 Ocean Explorer", "font-size: 24px; font-weight: bold; color: #00C2FF;");
console.log("%cExplore the beauty of our oceans and help protect our blue planet!", "font-size: 14px; color: #d8e6ef;");
console.log("%c🐠🐋🐢🐬🐙🦈🐡", "font-size: 20px;");