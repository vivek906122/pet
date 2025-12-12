// Pet Data
const pets = [
    {
        id: 1,
        name: "Buddy",
        species: "dog",
        breed: "Golden Retriever",
        age: "young",
        ageYears: 2,
        gender: "male",
        size: "large",
        description: "Friendly and playful golden retriever who loves fetch and cuddles. Great with kids and other dogs.",
        status: "available",
        img: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Luna",
        species: "cat",
        breed: "Domestic Shorthair",
        age: "adult",
        ageYears: 4,
        gender: "female",
        size: "medium",
        description: "Gentle and affectionate cat who enjoys sunny spots and quiet evenings. Litter trained and healthy.",
        status: "available",
        img: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Max",
        species: "dog",
        breed: "Beagle Mix",
        age: "baby",
        ageYears: 0.5,
        gender: "male",
        size: "small",
        description: "Curious and energetic puppy looking for an active family. House training in progress.",
        status: "pending",
        img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Bella",
        species: "cat",
        breed: "Siamese Mix",
        age: "senior",
        ageYears: 10,
        gender: "female",
        size: "small",
        description: "Sweet senior cat who prefers a calm environment. She's a lap cat who loves gentle petting.",
        status: "available",
        img: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Rocky",
        species: "rabbit",
        breed: "Holland Lop",
        age: "young",
        ageYears: 1,
        gender: "male",
        size: "small",
        description: "Friendly bunny who enjoys hopping around and munching on fresh greens. Litter box trained.",
        status: "available",
        img: "https://images.unsplash.com/photo-1556838803-cc94986cb631?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Daisy",
        species: "dog",
        breed: "Labrador Mix",
        age: "adult",
        ageYears: 3,
        gender: "female",
        size: "large",
        description: "Smart and loyal companion who knows basic commands. Loves water and long walks.",
        status: "adopted",
        img: "https://images.unsplash.com/photo-1568572933382-74d440642117?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Simba",
        species: "cat",
        breed: "Maine Coon Mix",
        age: "young",
        ageYears: 1.5,
        gender: "male",
        size: "large",
        description: "Playful and majestic cat with a fluffy coat. Enjoys climbing and interactive toys.",
        status: "available",
        img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Coco",
        species: "dog",
        breed: "Poodle",
        age: "adult",
        ageYears: 5,
        gender: "female",
        size: "medium",
        description: "Intelligent and affectionate poodle who is hypoallergenic. Great for apartment living.",
        status: "available",
        img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Thumper",
        species: "rabbit",
        breed: "Mini Rex",
        age: "baby",
        ageYears: 0.3,
        gender: "male",
        size: "small",
        description: "Tiny and adorable baby bunny. Will need plenty of care and attention as he grows.",
        status: "available",
        img: "https://images.unsplash.com/photo-1525113990976-399835cda2a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Misty",
        species: "other",
        breed: "Guinea Pig",
        age: "young",
        ageYears: 1,
        gender: "female",
        size: "small",
        description: "Friendly guinea pig who enjoys fresh vegetables and gentle handling. Comes with cage.",
        status: "available",
        img: "https://images.unsplash.com/photo-1559247021-f3c31b4631c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

// DOM Elements
const petsGrid = document.getElementById('petsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('petSearch');
const favoritesList = document.getElementById('favoritesList');
const clearFavoritesBtn = document.getElementById('clearFavorites');
const adoptionForm = document.getElementById('adoptionForm');
const petInterestSelect = document.getElementById('petInterest');
const petModal = document.getElementById('petModal');
const closeModalBtn = document.querySelector('.close-modal');
const successModal = document.getElementById('successModal');
const closeSuccessBtn = document.querySelector('.close-success');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// State
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilters = {
    species: 'all',
    age: 'all',
    search: ''
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderPets();
    setupEventListeners();
    populatePetOptions();
    renderFavorites();
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
});

// Event Listeners Setup
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterType = button.hasAttribute('data-filter') ? 'species' : 'age';
            const filterValue = button.getAttribute(filterType === 'species' ? 'data-filter' : 'data-age');
            
            // Update active button
            document.querySelectorAll(`[data-${filterType}]`).forEach(btn => {
                btn.classList.remove('active');
            });
            button.classList.add('active');
            
            // Update filters
            currentFilters[filterType] = filterValue;
            renderPets();
        });
    });
    
    // Search input
    searchInput.addEventListener('input', () => {
        currentFilters.search = searchInput.value.toLowerCase();
        renderPets();
    });
    
    // Clear favorites
    clearFavoritesBtn.addEventListener('click', clearFavorites);
    
    // Form submission
    adoptionForm.addEventListener('submit', handleFormSubmit);
    
    // Modal close buttons
    closeModalBtn.addEventListener('click', () => {
        petModal.style.display = 'none';
    });
    
    closeSuccessBtn.addEventListener('click', () => {
        successModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === petModal) {
            petModal.style.display = 'none';
        }
        if (e.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Render Pets
function renderPets() {
    const filteredPets = pets.filter(pet => {
        // Species filter
        if (currentFilters.species !== 'all' && pet.species !== currentFilters.species) {
            return false;
        }
        
        // Age filter
        if (currentFilters.age !== 'all' && pet.age !== currentFilters.age) {
            return false;
        }
        
        // Search filter
        if (currentFilters.search) {
            const searchTerm = currentFilters.search;
            return (
                pet.name.toLowerCase().includes(searchTerm) ||
                pet.breed.toLowerCase().includes(searchTerm) ||
                pet.description.toLowerCase().includes(searchTerm)
            );
        }
        
        return true;
    });
    
    petsGrid.innerHTML = '';
    
    if (filteredPets.length === 0) {
        petsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--gray); margin-bottom: 20px;"></i>
                <h3>No pets found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    filteredPets.forEach(pet => {
        const isFavorite = favorites.includes(pet.id);
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <div class="pet-status status-${pet.status}">${pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}</div>
            <img src="${pet.img}" alt="${pet.name}" class="pet-img">
            <div class="pet-info">
                <h3 class="pet-name">${pet.name}</h3>
                <div class="pet-details">
                    <span class="pet-detail"><i class="fas fa-paw"></i> ${pet.breed}</span>
                    <span class="pet-detail"><i class="fas fa-birthday-cake"></i> ${getAgeText(pet.age, pet.ageYears)}</span>
                    <span class="pet-detail"><i class="fas fa-${pet.gender === 'male' ? 'mars' : 'venus'}"></i> ${pet.gender}</span>
                </div>
                <p class="pet-bio">${pet.description}</p>
                <div class="pet-actions">
                    <button class="btn-secondary view-details" data-id="${pet.id}">View Details</button>
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${pet.id}">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `;
        petsGrid.appendChild(petCard);
    });
    
    // Add event listeners to new elements
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', (e) => {
            const petId = parseInt(e.target.getAttribute('data-id'));
            showPetDetails(petId);
        });
    });
    
    document.querySelectorAll('.favorite-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const petId = parseInt(e.target.closest('.favorite-btn').getAttribute('data-id'));
            toggleFavorite(petId);
        });
    });
}

// Show Pet Details Modal
function showPetDetails(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="pet-detail-modal">
            <img src="${pet.img}" alt="${pet.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--border-radius); margin-bottom: 20px;">
            <h2 style="color: var(--primary); margin-bottom: 10px;">${pet.name}</h2>
            <div style="display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Species:</strong> ${pet.species.charAt(0).toUpperCase() + pet.species.slice(1)}
                </div>
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Breed:</strong> ${pet.breed}
                </div>
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Age:</strong> ${getAgeText(pet.age, pet.ageYears)}
                </div>
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Gender:</strong> ${pet.gender.charAt(0).toUpperCase() + pet.gender.slice(1)}
                </div>
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Size:</strong> ${pet.size.charAt(0).toUpperCase() + pet.size.slice(1)}
                </div>
                <div style="background: var(--light-gray); padding: 10px 20px; border-radius: var(--border-radius);">
                    <strong>Status:</strong> <span class="status-${pet.status}">${pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}</span>
                </div>
            </div>
            <div style="margin-bottom: 30px;">
                <h3 style="color: var(--primary); margin-bottom: 10px;">About ${pet.name}</h3>
                <p style="line-height: 1.8;">${pet.description}</p>
            </div>
            <div style="background: #f0f7ff; padding: 20px; border-radius: var(--border-radius); margin-bottom: 30px;">
                <h3 style="color: var(--primary); margin-bottom: 10px;">Care Requirements</h3>
                <ul style="padding-left: 20px;">
                    <li>Regular veterinary checkups</li>
                    <li>${pet.species === 'dog' ? 'Daily walks and exercise' : 'Regular play and stimulation'}</li>
                    <li>Balanced diet appropriate for age and size</li>
                    <li>Lots of love and attention!</li>
                </ul>
            </div>
            <div style="text-align: center;">
                <button class="btn-primary" id="applyForPet" data-id="${pet.id}" ${pet.status !== 'available' ? 'disabled style="opacity: 0.5;"' : ''}>
                    ${pet.status === 'available' ? 'Apply to Adopt' : pet.status === 'pending' ? 'Adoption Pending' : 'Already Adopted'}
                </button>
            </div>
        </div>
    `;
    
    petModal.style.display = 'flex';
    
    // Set this pet as selected in the form
    petInterestSelect.value = pet.id;
    
    // Add event listener to apply button
    const applyBtn = document.getElementById('applyForPet');
    if (applyBtn && pet.status === 'available') {
        applyBtn.addEventListener('click', () => {
            petModal.style.display = 'none';
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// Toggle Favorite
function toggleFavorite(petId) {
    const index = favorites.indexOf(petId);
    if (index === -1) {
        favorites.push(petId);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderPets();
    renderFavorites();
}

// Render Favorites
function renderFavorites() {
    favoritesList.innerHTML = '';
    
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-favorites">No favorites yet. Click the heart icon on pets you like!</p>';
        return;
    }
    
    favorites.forEach(petId => {
        const pet = pets.find(p => p.id === petId);
        if (!pet) return;
        
        const favoriteItem = document.createElement('div');
        favoriteItem.className = 'favorite-item';
        favoriteItem.innerHTML = `
            <img src="${pet.img}" alt="${pet.name}" class="favorite-img">
            <div class="favorite-info">
                <h4>${pet.name}</h4>
                <p>${pet.breed} • ${pet.age.charAt(0).toUpperCase() + pet.age.slice(1)}</p>
            </div>
            <button class="remove-favorite" data-id="${pet.id}">
                <i class="fas fa-times"></i>
            </button>
        `;
        favoritesList.appendChild(favoriteItem);
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-favorite').forEach(button => {
        button.addEventListener('click', (e) => {
            const petId = parseInt(e.target.closest('.remove-favorite').getAttribute('data-id'));
            toggleFavorite(petId);
        });
    });
}

// Clear Favorites
function clearFavorites() {
    if (favorites.length === 0) return;
    
    if (confirm('Are you sure you want to clear all favorites?')) {
        favorites = [];
        localStorage.setItem('favorites', JSON.stringify(favorites));
        renderPets();
        renderFavorites();
    }
}

// Populate Pet Options in Form
function populatePetOptions() {
    // Clear existing options except the first one
    while (petInterestSelect.options.length > 1) {
        petInterestSelect.remove(1);
    }
    
    // Add available pets
    const availablePets = pets.filter(pet => pet.status === 'available');
    availablePets.forEach(pet => {
        const option = document.createElement('option');
        option.value = pet.id;
        option.textContent = `${pet.name} - ${pet.breed} (${getAgeText(pet.age, pet.ageYears)} ${pet.gender})`;
        petInterestSelect.appendChild(option);
    });
}

// Handle Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Basic form validation
    const formData = {
        petId: petInterestSelect.value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        experience: document.getElementById('experience').value,
        homeType: document.getElementById('homeType').value
    };
    
    // In a real application, you would send this data to a server
    console.log('Adoption application submitted:', formData);
    
    // Show success message
    adoptionForm.reset();
    successModal.style.display = 'flex';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Helper Functions
function getAgeText(ageCategory, years) {
    switch(ageCategory) {
        case 'baby': return 'Baby (<1 year)';
        case 'young': return `Young (${years} ${years === 1 ? 'year' : 'years'})`;
        case 'adult': return `Adult (${years} ${years === 1 ? 'year' : 'years'})`;
        case 'senior': return `Senior (${years} ${years === 1 ? 'year' : 'years'})`;
        default: return `${years} ${years === 1 ? 'year' : 'years'}`;
    }
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Animate stats counting
    const stats = document.querySelectorAll('.stat h3');
    if (stats.length > 0) {
        stats.forEach(stat => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + '+';
            }, 30);
        });
    }
    
    // Add scroll animation to sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
});

// Add some CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    section {
        opacity: 0;
    }
    
    .pet-card, .step, .story {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-in .pet-card, .animate-in .step, .animate-in .story {
        opacity: 1;
        transform: translateY(0);
    }
    
    .pet-card:nth-child(1) { transition-delay: 0.1s; }
    .pet-card:nth-child(2) { transition-delay: 0.2s; }
    .pet-card:nth-child(3) { transition-delay: 0.3s; }
    .pet-card:nth-child(4) { transition-delay: 0.4s; }
    .pet-card:nth-child(5) { transition-delay: 0.5s; }
    
    .step:nth-child(1) { transition-delay: 0.1s; }
    .step:nth-child(2) { transition-delay: 0.2s; }
    .step:nth-child(3) { transition-delay: 0.3s; }
    .step:nth-child(4) { transition-delay: 0.4s; }
    .step:nth-child(5) { transition-delay: 0.5s; }
`;
document.head.appendChild(style);