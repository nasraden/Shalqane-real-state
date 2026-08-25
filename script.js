     
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            navy: '#0F172A',
                            gold: '#D97706',
                            goldHover: '#B45309',
                            light: '#F8FAFC'
                        }
                    }
                }
            }
        }
     
     
     
     
     
     
     // Mobile menu toggle
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Filter Functionality
        function filterProperties() {
            const typeValue = document.getElementById('type-filter').value;
            const locationValue = document.getElementById('location-filter').value;
            const priceValue = document.getElementById('price-filter').value;
            
            const cards = document.querySelectorAll('.property-card');

            cards.forEach(card => {
                const cardType = card.getAttribute('data-type');
                const cardLocation = card.getAttribute('data-location');
                const cardPrice = card.getAttribute('data-price');

                const matchesType = (typeValue === 'all' || cardType === typeValue);
                const matchesLocation = (locationValue === 'all' || cardLocation === locationValue);
                const matchesPrice = (priceValue === 'all' || cardPrice === priceValue);

                if (matchesType && matchesLocation && matchesPrice) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }