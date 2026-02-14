/**
 * CONFIGURATION ZONE
 * Update this section with your personal info
 */
const USER_DATA = {
    name: "Eren Yahya Yöndeş",
    title: "Artificial Intelligence and Data Engineering Student at ITU",
    githubUsername: "yahyayondes", // Replace with your actual GitHub username
    email: "eyahyayondes12@gmail.com",
    phone: "+90 555 068 25 12",
    languages: ["Turkish (Native)", "English (Fluent)", "Python", "C/C++", "Flutter"],
    profileImage: "https://github.com/yahyayondes.png" // Automatically uses your GitHub picture
};

// --- 1. Content Injection ---

document.addEventListener('DOMContentLoaded', () => {
    // Inject Personal Info
    document.getElementById('sidebar-image').src = USER_DATA.profileImage;
    document.getElementById('sidebar-name').textContent = USER_DATA.name;
    document.getElementById('sidebar-title').textContent = USER_DATA.title;
    
    const emailEl = document.getElementById('sidebar-email');
    emailEl.textContent = USER_DATA.email;
    emailEl.href = `mailto:${USER_DATA.email}`;
    
    document.getElementById('sidebar-phone').textContent = USER_DATA.phone;

    const langList = document.getElementById('sidebar-languages');
    USER_DATA.languages.forEach(lang => {
        const li = document.createElement('li');
        li.textContent = lang;
        langList.appendChild(li);
    });

    // Fetch GitHub Projects
    fetchProjects();
});

// --- 2. GitHub API Integration ---

async function fetchProjects() {
    const container = document.getElementById('projects-container');
    
    try {
        // Fetching public repos sorted by update date
        const response = await fetch(`https://api.github.com/users/${USER_DATA.githubUsername}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) throw new Error('GitHub API Error');
        
        const repos = await response.json();
        
        // Clear loading text
        container.innerHTML = '';

        repos.forEach(repo => {
            const card = document.createElement('div');
            card.className = 'project-card';
            
            card.innerHTML = `
                <div>
                    <h3>${repo.name}</h3>
                    <p>${repo.description || 'No description available for this mission.'}</p>
                </div>
                <a href="${repo.html_url}" target="_blank" class="repo-link">View Source Code &rarr;</a>
            `;
            
            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = `<p style="color: red;">Error establishing link with GitHub: ${error.message}</p>`;
    }
}

// --- 3. Space Background Animation (Canvas) ---

const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars();
}

function initStars() {
    stars = [];
    const starCount = Math.floor((width * height) / 6000); // Density of stars
    
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.1
        });
    }
}

function animate() {
    ctx.fillStyle = '#050505'; // Clear with background color
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'; // Dimmed stars for better readability
    
    stars.forEach(star => {
        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Move star (Parallax effect)
        star.y += star.speed;
        
        // Reset if off screen
        if (star.y > height) {
            star.y = 0;
            star.x = Math.random() * width;
        }
    });
    
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
animate();
