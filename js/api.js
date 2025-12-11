document.addEventListener('DOMContentLoaded', () => {
    // Add Edit buttons to all certifications dynamically
    const certCards = document.querySelectorAll('#certificationsGrid .cert-card');
    certCards.forEach(card => {
        const btn = document.createElement('button');
        btn.textContent = 'Edit';
        btn.className = 'px-3 py-1 bg-[#00ffff] text-black rounded mt-2';
        btn.addEventListener('click', () => openModal(card.dataset.id));
        card.appendChild(btn);
    });
});

function openModal(id) {
    // Fetch current data
    fetch('certifications.php', {
        method: 'POST',
        body: new URLSearchParams({action: 'get'})
    })
    .then(res => res.json())
    .then(res => {
        if(res.status==='success'){
            const cert = res.data.find(c => c.id == id);
            document.getElementById('certId').value = cert.id;
            document.getElementById('certTitle').value = cert.title;
            document.getElementById('certInstitution').value = cert.institution;
            document.getElementById('certYear').value = cert.issue_year;
            document.getElementById('certUrl').value = cert.credential_url;
            document.getElementById('editCertModal').classList.remove('hidden');
            document.getElementById('editCertModal').classList.add('flex');
        }
    });
}

function closeModal(){
    document.getElementById('editCertModal').classList.add('hidden');
    document.getElementById('editCertModal').classList.remove('flex');
}

function saveCert(){
    const data = new URLSearchParams({
        action: 'update',
        id: document.getElementById('certId').value,
        title: document.getElementById('certTitle').value,
        institution: document.getElementById('certInstitution').value,
        issue_year: document.getElementById('certYear').value,
        credential_url: document.getElementById('certUrl').value
    });

    fetch('certifications.php', {method: 'POST', body: data})
    .then(res => res.json())
    .then(res => {
        if(res.status==='success'){
            alert('Certification updated!');
            location.reload(); // simple way to refresh the list
        } else {
            alert('Failed to update.');
        }
    });
}