
    // Initialize AOS
        AOS.init({
            once: true, // Whether animation should happen only once - while scrolling down
            duration: 800, // values from 0 to 3000, with step 50ms
            easing: 'ease-in-out', // default easing for AOS animations
        });

        // Dark/Light Mode Toggle
        const themeToggle = document.getElementById('theme-toggle');
        const htmlElement = document.documentElement;

        // Check for saved theme preference on load
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            htmlElement.classList.add(savedTheme);
        } else {
            // Default to light if no preference is saved
            htmlElement.classList.add('light');
        }

        themeToggle.addEventListener('click', () => {
            if (htmlElement.classList.contains('dark')) {
                htmlElement.classList.remove('dark');
                htmlElement.classList.add('light');
                localStorage.setItem('theme', 'light');
            } else {
                htmlElement.classList.remove('light');
                htmlElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });

        // Mobile Navigation Drawer Toggle
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const closeMobileMenuButton = document.getElementById('close-mobile-menu');
        const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

        mobileMenuButton.addEventListener('click', () => {
            mobileNavDrawer.classList.add('open');
        });

        closeMobileMenuButton.addEventListener('click', () => {
            mobileNavDrawer.classList.remove('open');
        });

        // Close mobile nav when a link is clicked
        function closeMobileNav() {
            mobileNavDrawer.classList.remove('open');
        }

        // Close mobile nav when clicking outside the drawer
        document.addEventListener('click', (event) => {
            if (!mobileNavDrawer.contains(event.target) && !mobileMenuButton.contains(event.target) && mobileNavDrawer.classList.contains('open')) {
                mobileNavDrawer.classList.remove('open');
            }
        });