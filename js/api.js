// CERTIFICATION RAAAAHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH

// Load Everything on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    loadCertifications();
    loadProjects();
    loadSkills();
    checkAdminStatus();
});

// Load all certifications
async function loadCertifications() {
    try {
        const response = await fetch('api/certifications.php?action=get');
        const result = await response.json();
        
        if (result.status === 'success') {
            displayCertifications(result.data);
        } else {
            console.error('Error loading certifications:', result.message);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Display certifications dynamically
function displayCertifications(certs) {
    const container = document.getElementById('certificationsContainer');
    container.innerHTML = '';
    
    certs.forEach(cert => {
        const certCard = document.createElement('div');
        certCard.className = 'p-6 bg-[#0d1b2a]/60 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg group relative';
        certCard.setAttribute('data-aos', 'fade-left');
        
        let credentialLink = '';
        if (cert.credential_url) {
            credentialLink = `<p class="text-gray-300 mt-2 underline"><a target="_blank" href="${cert.credential_url}">Show Credentials</a></p>`;
        }
        
        let adminButtons = '';
        // Check if we should show admin buttons - this will be determined by checking if the controls div is visible
        const adminControls = document.getElementById('adminCertControls');
        if (adminControls && !adminControls.classList.contains('hidden')) {
            adminButtons = `
                <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity gap-2 flex">
                    <button onclick="editCert(${cert.id})" class="px-3 py-1 bg-[#00ffff] text-black text-sm rounded hover:bg-[#00e68a] font-bold">Edit</button>
                    <button onclick="deleteCert(${cert.id})" class="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 font-bold">Delete</button>
                </div>
            `;
        }
        
        certCard.innerHTML = `
            ${adminButtons}
            <h3 class="text-2xl font-semibold text-white pr-16">${cert.title}</h3>
            ${credentialLink}
            <p class="text-gray-300 mt-2">${cert.institution}</p>
            <p class="text-gray-400 text-sm mt-1">Issued: ${cert.issue_year}</p>
        `;
        
        container.appendChild(certCard);
    });
    
    // Reinitialize AOS for new elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Open Add Certification Modal
function openAddCertModal() {
    document.getElementById('modalTitle').textContent = 'Add Certification';
    document.getElementById('certForm').reset();
    document.getElementById('certId').value = '';
    document.getElementById('certModal').classList.remove('hidden');
    document.getElementById('certModal').classList.add('flex');
}

// Open Edit Certification Modal
function editCert(id) {
    const certs = document.querySelectorAll('[data-aos="fade-left"]');
    let certData = null;
    
    fetch('api/certifications.php?action=get')
        .then(response => response.json())
        .then(result => {
            if (result.status === 'success') {
                certData = result.data.find(c => c.id == id);
                if (certData) {
                    document.getElementById('modalTitle').textContent = 'Edit Certification';
                    document.getElementById('certId').value = certData.id;
                    document.getElementById('certTitle').value = certData.title;
                    document.getElementById('certInstitution').value = certData.institution;
                    document.getElementById('certYear').value = certData.issue_year;
                    document.getElementById('certUrl').value = certData.credential_url || '';
                    document.getElementById('certModal').classList.remove('hidden');
                    document.getElementById('certModal').classList.add('flex');
                }
            }
        });
}

// Close Certification Modal
function closeCertModal() {
    document.getElementById('certModal').classList.add('hidden');
    document.getElementById('certModal').classList.remove('flex');
}

// Handle form submission (Create or Update)
async function handleCertSubmit(event) {
    event.preventDefault();
    
    const id = document.getElementById('certId').value;
    const title = document.getElementById('certTitle').value;
    const institution = document.getElementById('certInstitution').value;
    const issue_year = document.getElementById('certYear').value;
    const credential_url = document.getElementById('certUrl').value;
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('institution', institution);
    formData.append('issue_year', issue_year);
    formData.append('credential_url', credential_url);
    
    let action = 'create';
    if (id) {
        action = 'update';
        formData.append('id', id);
    }
    formData.append('action', action);
    
    try {
        const response = await fetch('api/certifications.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            closeCertModal();
            loadCertifications();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

// Delete certification
async function deleteCert(id) {
    if (!confirm('Are you sure you want to delete this certification?')) {
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', id);
    
    try {
        const response = await fetch('api/certifications.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            loadCertifications();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('certModal');
    if (e.target === modal) {
        closeCertModal();
    }
    
    const projectModal = document.getElementById('projectModal');
    if (e.target === projectModal) {
        closeProjectModal();
    }
    
    const skillModal = document.getElementById('skillModal');
    if (e.target === skillModal) {
        closeSkillModal();
    }
});

// ============================================
// PROJECTS CRUD FUNCTIONS
// ============================================

// Load all projects
async function loadProjects() {
    try {
        const response = await fetch('api/projects.php?action=get');
        const result = await response.json();
        
        if (result.status === 'success') {
            displayProjects(result.data);
        } else {
            console.error('Error loading projects:', result.message);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Display projects dynamically
function displayProjects(projects) {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('article');
        projectCard.className = 'bg-[#0b1220] rounded-2xl overflow-hidden shadow-lg border border-[#1f2b33] group relative';
        projectCard.setAttribute('data-aos', 'flip-left');
        
        let adminButtons = '';
        const adminControls = document.getElementById('adminProjectControls');
        if (adminControls && !adminControls.classList.contains('hidden')) {
            adminButtons = `
                <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity gap-2 flex z-10">
                    <button onclick="editProject(${project.id})" class="px-3 py-1 bg-[#00ffff] text-black text-sm rounded hover:bg-[#00e68a] font-bold">Edit</button>
                    <button onclick="deleteProject(${project.id})" class="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 font-bold">Delete</button>
                </div>
            `;
        }
        
        let demoButton = '';
        if (project.live_demo_url) {
            demoButton = `
                <a href="${project.live_demo_url}" target="_blank" class="inline-flex items-center gap-2 bg-transparent border border-[#00ffff] text-[#00ffff] px-3 py-1 rounded-lg hover:bg-[#00ffff] hover:text-[#0a0f1c] transition">
                    Live Demo
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 3h7v7m0 0L10 21l-7-7 11-11z"/></svg>
                </a>
            `;
        }
        
        let sourceButton = '';
        if (project.source_code_url) {
            sourceButton = `
                <a href="${project.source_code_url}" target="_blank" class="absolute right-3 bottom-3 bg-[#00ff99] text-[#0a0f1c] font-semibold px-3 py-1 rounded-lg shadow hover:scale-105 transition transform">
                    View Source Code
                </a>
            `;
        }
        
        // Parse technologies
        let techTags = '';
        if (project.technologies) {
            const techs = project.technologies.split(',').map(t => t.trim());
            techTags = techs.map(tech => `
                <span class="text-sm px-2 py-1 rounded-md bg-[#122026] text-[#00ffff] border border-[#0b3b35]">${tech}</span>
            `).join('');
        }
        
        let imageHtml = '';
        if (project.image_url) {
            imageHtml = `<img src="${project.image_url}" alt="${project.title} screenshot" class="w-full h-48 object-cover">`;
        }
        
        projectCard.innerHTML = `
            <div class="relative">
                ${imageHtml}
                ${sourceButton}
            </div>
            ${adminButtons}
            
            <div class="p-5">
                <div class="flex items-center justify-between gap-4 mb-3">
                    <h3 class="text-xl font-bold text-white">${project.title}</h3>
                    ${demoButton}
                </div>
                
                <div class="flex flex-wrap gap-2 mb-3">
                    ${techTags}
                </div>
                
                <p class="text-gray-300 text-sm leading-relaxed mb-4">
                    ${project.description}
                </p>
            </div>
        `;
        
        container.appendChild(projectCard);
    });
    
    // Reinitialize AOS for new elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Open Add Project Modal
function openAddProjectModal() {
    document.getElementById('projectModalTitle').textContent = 'Add Project';
    document.getElementById('projectForm').reset();
    document.getElementById('projectId').value = '';
    document.getElementById('projectModal').classList.remove('hidden');
    document.getElementById('projectModal').classList.add('flex');
}

// Open Edit Project Modal
function editProject(id) {
    fetch('api/projects.php?action=get')
        .then(response => response.json())
        .then(result => {
            if (result.status === 'success') {
                const projectData = result.data.find(p => p.id == id);
                if (projectData) {
                    document.getElementById('projectModalTitle').textContent = 'Edit Project';
                    document.getElementById('projectId').value = projectData.id;
                    document.getElementById('projectTitle').value = projectData.title;
                    document.getElementById('projectDescription').value = projectData.description;
                    document.getElementById('projectImage').value = projectData.image_url || '';
                    document.getElementById('projectDemo').value = projectData.live_demo_url || '';
                    document.getElementById('projectSource').value = projectData.source_code_url || '';
                    document.getElementById('projectTech').value = projectData.technologies || '';
                    document.getElementById('projectModal').classList.remove('hidden');
                    document.getElementById('projectModal').classList.add('flex');
                }
            }
        });
}

// Close Project Modal
function closeProjectModal() {
    document.getElementById('projectModal').classList.add('hidden');
    document.getElementById('projectModal').classList.remove('flex');
}

// Handle project form submission (Create or Update)
async function handleProjectSubmit(event) {
    event.preventDefault();
    
    const id = document.getElementById('projectId').value;
    const title = document.getElementById('projectTitle').value;
    const description = document.getElementById('projectDescription').value;
    const image_url = document.getElementById('projectImage').value;
    const live_demo_url = document.getElementById('projectDemo').value;
    const source_code_url = document.getElementById('projectSource').value;
    const technologies = document.getElementById('projectTech').value;
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('image_url', image_url);
    formData.append('live_demo_url', live_demo_url);
    formData.append('source_code_url', source_code_url);
    formData.append('technologies', technologies);
    
    let action = 'create';
    if (id) {
        action = 'update';
        formData.append('id', id);
    }
    formData.append('action', action);
    
    try {
        const response = await fetch('api/projects.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            closeProjectModal();
            loadProjects();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

// Delete project
async function deleteProject(id) {
    if (!confirm('Are you sure you want to delete this project?')) {
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', id);
    
    try {
        const response = await fetch('api/projects.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            loadProjects();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

// ============================================
// SKILLS CRUD FUNCTIONS
// ============================================

// Load all skills
async function loadSkills() {
    try {
        const response = await fetch('api/skills.php?action=get');
        const result = await response.json();
        
        if (result.status === 'success') {
            displaySkills(result.data);
        } else {
            console.error('Error loading skills:', result.message);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Display skills grouped by category
function displaySkills(skillsData) {
    const container = document.getElementById('skillsContainer');
    container.innerHTML = '';
    
    // Group skills by category
    const groupedSkills = {};
    const categoryOrder = ['Front End', 'Styling & Design', 'Back End', 'Others'];
    
    skillsData.forEach(skill => {
        if (!groupedSkills[skill.category]) {
            groupedSkills[skill.category] = [];
        }
        groupedSkills[skill.category].push(skill);
    });
    
    // Display categories in order
    categoryOrder.forEach(category => {
        if (groupedSkills[category]) {
            const categorySkills = groupedSkills[category];
            const avgProficiency = Math.round(
                categorySkills.reduce((sum, s) => sum + parseInt(s.proficiency), 0) / categorySkills.length
            );
            
            const adminControls = document.getElementById('adminSkillControls');
            const isAdmin = adminControls && !adminControls.classList.contains('hidden');
            
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'mb-6 group relative';
            categoryDiv.setAttribute('data-aos', 'fade-up');
            
            let skillButtons = categorySkills.map(skill => `
                <button class="skill-btn text-[#00ffff] bg-[#1a1a2e] px-4 md:px-5 py-2 text-sm md:text-base rounded-lg hover:bg-[#00ffff] hover:text-[#1a1a2e] transition transform hover:scale-105" 
                        data-skill-id="${skill.id}">
                    ${skill.skill_name}
                </button>
            `).join('');
            
            categoryDiv.innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h3 class="text-2xl md:text-3xl text-white">${category}</h3>
                    <div class="w-full sm:w-60 lg:w-80">
                        <meter 
                            class="w-full h-5 rounded-lg overflow-hidden"
                            value="${avgProficiency}" min="0" max="10">
                            ${avgProficiency} out of 10
                        </meter>
                        <p class="text-lg md:text-xl text-end text-[#00ff99] font-bold mt-1">${avgProficiency * 10}%</p>
                    </div>
                </div>
                <div class="flex flex-wrap gap-3">
                    ${skillButtons}
                </div>
            `;
            
            // Add delete functionality if admin
            if (isAdmin) {
                const skillBtns = categoryDiv.querySelectorAll('.skill-btn');
                skillBtns.forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        if (e.ctrlKey || e.metaKey) {
                            const skillId = this.getAttribute('data-skill-id');
                            deleteSkill(skillId);
                        }
                    });
                    btn.title = 'Ctrl+Click to delete';
                });
            }
            
            container.appendChild(categoryDiv);
        }
    });
    
    // Reinitialize AOS for new elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

// Open Add Skill Modal
function openAddSkillModal() {
    document.getElementById('skillModalTitle').textContent = 'Add Skill';
    document.getElementById('skillForm').reset();
    document.getElementById('skillId').value = '';
    document.getElementById('skillModal').classList.remove('hidden');
    document.getElementById('skillModal').classList.add('flex');
}

// Close Skill Modal
function closeSkillModal() {
    document.getElementById('skillModal').classList.add('hidden');
    document.getElementById('skillModal').classList.remove('flex');
}

// Handle skill form submission
async function handleSkillSubmit(event) {
    event.preventDefault();
    
    const id = document.getElementById('skillId').value;
    const category = document.getElementById('skillCategory').value;
    const skill_name = document.getElementById('skillName').value;
    const proficiency = document.getElementById('skillProficiency').value;
    
    const formData = new FormData();
    formData.append('category', category);
    formData.append('skill_name', skill_name);
    formData.append('proficiency', proficiency);
    
    let action = 'create';
    if (id) {
        action = 'update';
        formData.append('id', id);
    }
    formData.append('action', action);
    
    try {
        const response = await fetch('api/skills.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            closeSkillModal();
            loadSkills();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}

// Delete skill
async function deleteSkill(id) {
    if (!confirm('Are you sure you want to delete this skill?')) {
        return;
    }
    
    const formData = new FormData();
    formData.append('action', 'delete');
    formData.append('id', id);
    
    try {
        const response = await fetch('api/skills.php', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.status === 'success') {
            loadSkills();
            alert(result.message);
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred');
    }
}