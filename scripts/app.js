// Mobile Filter Modal
    const mobileFilterBtn = document.getElementById('mobileFilterBtn');
    const filterModal = document.getElementById('filterModal');
    const filterClose = document.getElementById('filterClose');
    const mobileFilterForm = document.getElementById('mobileFilterForm');
    const clearFilters = document.getElementById('clearFilters');

    function openFilterModal() {
      filterModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeFilterModal() {
      filterModal.classList.remove('active');
      document.body.style.overflow = '';
    }

    mobileFilterBtn.addEventListener('click', openFilterModal);
    filterClose.addEventListener('click', closeFilterModal);
    
    // Close modal when clicking outside content
    filterModal.addEventListener('click', (e) => {
      if(e.target === filterModal) closeFilterModal();
    });

    // Handle mobile filter form submission
    mobileFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      console.log('Mobile filters applied');
      closeFilterModal();
    });

    // Clear filters button
    clearFilters.addEventListener('click', () => {
      mobileFilterForm.reset();
    });
    // Off-Plan Projects Data
    const OFFPLAN = [
      {
        name: "SAADIYAT LAGOONS",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075",
        desc: "Explore The Adventure Park, Stroll Across The Stunning Eco‑corniche, Soak In Unparalleled Cultural Experiences—in A Choice Of 4 To 6‑bed Villas Surrounded By Over 900,000m2 Of Protected Wilderness.",
        priceByBhk: {4:"AED 6,200,000",5:"AED 7,100,000",6:"AED 8,450,000"},
        areaByBhk:  {4:"4,960 SQ. FT",5:"5,750 SQ. FT",6:"6,480 SQ. FT"}
      },
      {
        name: "DOWNTOWN VISTAS",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070",
        desc: "Signature residences with direct boulevard access and skyline views—crafted for spacious family living and modern convenience in the heart of the city.",
        priceByBhk: {4:"AED 5,900,000",5:"AED 6,850,000",6:"AED 7,900,000"},
        areaByBhk:  {4:"4,600 SQ. FT",5:"5,420 SQ. FT",6:"6,150 SQ. FT"}
      },
      {
        name: "PALM RESIDENCES",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070",
        desc: "Luxury waterfront living with private beach access, world-class amenities, and breathtaking views of the Arabian Gulf in an iconic location.",
        priceByBhk: {4:"AED 8,500,000",5:"AED 9,800,000",6:"AED 12,200,000"},
        areaByBhk:  {4:"5,200 SQ. FT",5:"6,100 SQ. FT",6:"7,500 SQ. FT"}
      }
    ];

    let opIndex = 0;
    let bhk = 4;

    const opName = document.getElementById('opName');
    const opDesc = document.getElementById('opDesc');
    const opPrice = document.getElementById('opPrice');
    const opBeds = document.getElementById('opBeds');
    const opArea = document.getElementById('opArea');
    const opImage = document.getElementById('opImage');
    const opTabs = document.getElementById('opTabs');
    const opPrevBtn = document.getElementById('opPrev');
    const opNextBtn = document.getElementById('opNext');

    function renderOffplan(){
      const p = OFFPLAN[opIndex];
      opName.textContent = p.name;
      opDesc.textContent = p.desc;
      opPrice.textContent = p.priceByBhk[bhk] || Object.values(p.priceByBhk)[0];
      opBeds.textContent = "4, 5, 6";
      opArea.textContent = p.areaByBhk[bhk] || Object.values(p.areaByBhk)[0];
      opImage.style.backgroundImage = `url('${p.image}')`;
      
      // Update button states
      opPrevBtn.disabled = opIndex === 0;
      opNextBtn.disabled = opIndex === OFFPLAN.length - 1;
    }
    renderOffplan();

    // Off-Plan Tabs
    opTabs.addEventListener('click', e=>{
      const btn = e.target.closest('.op__tab'); 
      if(!btn) return;
      opTabs.querySelectorAll('.op__tab').forEach(t=>t.classList.remove('is-active'));
      btn.classList.add('is-active');
      bhk = Number(btn.dataset.bhk);
      renderOffplan();
    });

    // Off-Plan Navigation
    opPrevBtn.addEventListener('click', ()=>{
      if(opIndex > 0) {
        opIndex = opIndex - 1;
        renderOffplan();
      }
    });
    opNextBtn.addEventListener('click', ()=>{
      if(opIndex < OFFPLAN.length - 1) {
        opIndex = opIndex + 1;
        renderOffplan();
      }
    });

    // Sample Properties Data
    const SAMPLE_PROPERTIES = [
      { id:1, type:'sale', price:1249000, title:'Luxury Apartment', place:'Dubai Marina', beds:3, baths:3, area:1142, image:'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800' },
      { id:2, type:'sale', price:1124000, title:'Modern Villa', place:'Arabian Ranches', beds:4, baths:4, area:2240, image:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800' },
      { id:3, type:'rent', price:82000, title:'Studio Apartment', place:'Business Bay', beds:1, baths:1, area:680, image:'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800' },
      { id:4, type:'sale', price:1349000, title:'Penthouse Suite', place:'Downtown Dubai', beds:4, baths:3, area:1820, image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800' },
      { id:5, type:'rent', price:76000, title:'Cozy Apartment', place:'JLT', beds:2, baths:2, area:980, image:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800' },
      { id:6, type:'sale', price:1294000, title:'Waterfront Villa', place:'Palm Jumeirah', beds:5, baths:4, area:3142, image:'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800' },
      { id:7, type:'rent', price:95000, title:'Luxury Penthouse', place:'DIFC', beds:3, baths:3, area:1450, image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800' },
      { id:8, type:'sale', price:2150000, title:'Beach Villa', place:'Jumeirah', beds:6, baths:5, area:4200, image:'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=800' }
    ];

    // Properties Carousel Elements
    const track = document.getElementById('lpTrack');
    const prevBtn = document.getElementById('lpPrev');
    const nextBtn = document.getElementById('lpNext');
    const tabs = document.getElementById('lpTabs');

    // Create property card HTML
    function createPropertyCard(property){
      const el = document.createElement('article');
      el.className = 'card';
      el.innerHTML = `
        <div class="card__media">
          <div class="card__img" style="background-image: url('${property.image}')"></div>
          <div class="badge">${property.type === 'rent' ? 'For Rent' : 'For Sale'}</div>
          <div class="type-chip">${property.beds > 1 ? 'Villa' : 'Apartment'}</div>
        </div>
        <div class="card__body">
          <div class="price">${property.price.toLocaleString()}</div>
          <div class="title">${property.title}</div>
          <div class="sub">${property.place}</div>
          <div class="meta">
            <span>🛏 ${property.beds} Bed${property.beds > 1 ? 's' : ''}</span>
            <span>🛁 ${property.baths} Bath${property.baths > 1 ? 's' : ''}</span>
            <span>📐 ${property.area} sqft</span>
          </div>
          <div class="actions">
            <button class="pill-btn">Call</button>
            <button class="pill-btn">Email</button>
            <button class="pill-btn">Details</button>
          </div>
          <div class="agent">
            <span class="avatar"></span>
            <span>Sarah Johnson</span>
          </div>
        </div>
      `;
      return el;
    }

    // Load properties with loading state
    function loadProperties(filter = 'sale'){
      // Show loading skeletons
      track.innerHTML = '';
      for(let i = 0; i < 3; i++){
        const skeleton = document.createElement('article');
        skeleton.className = 'card';
        skeleton.setAttribute('aria-hidden', 'true');
        skeleton.innerHTML = `
          <div class="card__media skel"></div>
          <div class="card__body">
            <div class="skel skel-line" style="width:60%"></div>
            <div class="skel skel-line" style="width:40%"></div>
            <div class="skel skel-line" style="width:70%"></div>
            <div class="meta" style="margin-top:16px">
              <div class="skel" style="width:70px;height:16px;border-radius:8px"></div>
              <div class="skel" style="width:70px;height:16px;border-radius:8px"></div>
              <div class="skel" style="width:70px;height:16px;border-radius:8px"></div>
            </div>
            <div class="actions" style="margin-top:16px">
              <div class="skel skel-btn" style="flex:1"></div>
              <div class="skel skel-btn" style="flex:1"></div>
              <div class="skel skel-btn" style="flex:1"></div>
            </div>
          </div>
        `;
        track.appendChild(skeleton);
      }

      // Simulate loading delay
      setTimeout(() => {
        const filteredProperties = SAMPLE_PROPERTIES.filter(p => p.type === filter);
        track.innerHTML = '';
        filteredProperties.forEach(property => {
          track.appendChild(createPropertyCard(property));
        });
        carouselIndex = 0;
        updateCarousel();
      }, 800);
    }

    // Carousel functionality
    let carouselIndex = 0;

    function getMaxIndex(){
      const card = track.querySelector('.card');
      if(!card) return 0;
      const cardWidth = card.offsetWidth + 24; // including gap
      const viewportWidth = document.querySelector('.lp-viewport').offsetWidth;
      const visibleCards = Math.floor(viewportWidth / cardWidth);
      return Math.max(0, track.children.length - visibleCards);
    }

    function updateCarousel(){
      const card = track.querySelector('.card');
      if(!card) return;
      
      const cardWidth = card.offsetWidth + 24; // including gap
      track.style.transform = `translateX(${-carouselIndex * cardWidth}px)`;
      
      // Update button states
      const maxIndex = getMaxIndex();
      prevBtn.disabled = carouselIndex === 0;
      nextBtn.disabled = carouselIndex >= maxIndex;
    }

    // Carousel navigation
    prevBtn.addEventListener('click', () => {
      if(carouselIndex > 0) {
        carouselIndex = carouselIndex - 1;
        updateCarousel();
      }
    });

    nextBtn.addEventListener('click', () => {
      const maxIndex = getMaxIndex();
      if(carouselIndex < maxIndex) {
        carouselIndex = carouselIndex + 1;
        updateCarousel();
      }
    });

    // Handle window resize
    window.addEventListener('resize', () => {
      const maxIndex = getMaxIndex();
      if(carouselIndex > maxIndex) {
        carouselIndex = maxIndex;
      }
      updateCarousel();
    });

    // Property type tabs
    tabs.addEventListener('click', (e) => {
      const button = e.target.closest('.tab');
      if(!button) return;
      
      tabs.querySelectorAll('.tab').forEach(t => t.classList.remove('is-active'));
      button.classList.add('is-active');
      loadProperties(button.dataset.filter);
    });

    // Hero search functionality
    const saleTab = document.getElementById('saleTab');
    const rentTab = document.getElementById('rentTab');
    
    [saleTab, rentTab].forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        saleTab.classList.toggle('active', btn === saleTab);
        rentTab.classList.toggle('active', btn === rentTab);
        saleTab.setAttribute('aria-selected', btn === saleTab);
        rentTab.setAttribute('aria-selected', btn === rentTab);
      });
    });

    // Reset button
    document.getElementById('resetBtn').addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('heroSearch').reset();
    });

    // Form submission
    document.getElementById('heroSearch').addEventListener('submit', (e) => {
      e.preventDefault();
      // Here you would typically handle the search
      console.log('Search submitted');
    });

    // Parallax effect for hero background
    (function(){
      const bg = document.getElementById('parallax');
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isMobile = () => window.innerWidth < 768;
      
      if (!bg || isReduced || isMobile()) return;

      let ticking = false;
      const hero = document.querySelector('.hero');

      function updateParallax(){
        const rect = hero.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        bg.style.transform = `translateY(${progress * -20}px)`;
        ticking = false;
      }

      function onScroll(){ 
        if(!ticking){ 
          requestAnimationFrame(updateParallax); 
          ticking = true; 
        } 
      }

      updateParallax();
      window.addEventListener('scroll', onScroll, {passive: true});
      
      window.addEventListener('resize', () => {
        if(isMobile()) {
          bg.style.transform = 'translateY(0)';
          window.removeEventListener('scroll', onScroll);
        }
      });
    })();

    // Initialize the page
    loadProperties('sale');