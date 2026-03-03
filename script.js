document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navbar shadow on scroll
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // offset for fixed navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // Basic Cart Toggle Logic
    const cartBtns = document.querySelectorAll('.cart-btn');
    const quickAdds = document.querySelectorAll('.quick-add');
    let cartCount = 0;

    quickAdds.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCount++;

            // Update all cart buttons
            cartBtns.forEach(cartBtn => {
                cartBtn.textContent = `Cart (${cartCount})`;
            });

            // Visual feedback on the quick add button
            const originalText = btn.textContent;
            btn.textContent = 'Added \u2713'; // Unicode checkmark
            btn.style.backgroundColor = '#1a1a1a';
            btn.style.color = '#fff';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                btn.style.color = '#1a1a1a';
            }, 1500);
        });
    });

    // Category Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
});
