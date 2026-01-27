function openToContent(content) {
    const target = content.querySelector('a').getAttribute('href');
    window.location.href = target;
}

// Function to load projects dynamically
async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        const projects = await response.json();
        const projectWrapper = document.getElementById('project-wrapper');

        projects.forEach(project => {
            const projectCard = document.createElement('div'); // Changed from li to div as per CSS grid
            projectCard.classList.add('project-card');

            projectCard.innerHTML = `
                <img class="project-image" src="${project.image}" alt="${project.title}">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
            `;

            // Add click event or link wrapper if needed based on JSON link
            if (project.link && project.link !== "#") {
                projectCard.style.cursor = "pointer";
                projectCard.onclick = () => window.open(project.link, '_blank');
            }

            projectWrapper.appendChild(projectCard);
        });

        // Initialize ScrollReveal for the new elements
        ScrollReveal().reveal('.project-card', {
            interval: 200
        });

    } catch (error) {
        console.error('Error loading projects:', error);
        document.getElementById('project-wrapper').innerHTML = '<p>Error loading projects.</p>';
    }
}


// Initialize ScrollReveal
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 600,
    delay: 100,
    reset: true
});

sr.reveal('.firstline', { delay: 100 });
sr.reveal('.secondline', { delay: 200 });
sr.reveal('.thirdline', { delay: 300 });

// Initialize functions
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();

    // Hamburger Menu Logic
    const menuIcon = document.getElementById('menu-icon');
    const linksContainer = document.getElementById('links-container');

    if (menuIcon && linksContainer) {
        menuIcon.addEventListener('click', () => {
            linksContainer.classList.toggle('active');

            // Optional: Toggle icon style (bars <-> xmark)
            const icon = menuIcon.querySelector('i');
            if (linksContainer.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when a link is clicked
        const links = linksContainer.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                linksContainer.classList.remove('active');
                const icon = menuIcon.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }
});
