// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger && sidebar) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        sidebar.classList.remove('active');
    }));
    
    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('active') && 
            !sidebar.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            sidebar.classList.remove('active');
        }
    });
}

// Project filter functionality (for projects page)
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-item');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter projects
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
            project.style.animation = 'fadeIn 0.5s ease-in';
        } else {
            project.style.display = 'none';
        }
    });
}

// Add CSS animation for project filtering
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// ── Language toggle (runs on every page) ──
(function () {
    var saved = localStorage.getItem('siteLang') || 'en';
    if (saved === 'kr') document.body.classList.add('lang-kr');
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.lang === saved);
    });
})();

function setLang(lang) {
    localStorage.setItem('siteLang', lang);
    document.body.classList.toggle('lang-kr', lang === 'kr');
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}





// Sidebar: on a page whose sections have their own tabs (the home page), highlight the tab for the section in view
(function () {
    const page = p => p.replace(/index\.html$/, '');
    const tabs = [...document.querySelectorAll('.sidebar .nav-link')].filter(a => page(a.pathname) === page(location.pathname));
    if (tabs.length < 2) return;
    const update = () => {
        let current = tabs[0];
        for (const a of tabs) {
            const el = a.hash && document.getElementById(a.hash.slice(1));
            if (el && el.getBoundingClientRect().top < 150) current = a;
        }
        tabs.forEach(a => a.classList.toggle('active', a === current));
    };
    addEventListener('scroll', update, { passive: true });
    update();
})();
