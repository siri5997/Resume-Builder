document.getElementById('previewBtn').addEventListener('click', function () {
    const name = document.getElementById('name').value;
    const role = document.getElementById('role').value;
    const summary = document.getElementById('summary').value;
    const expTitle = document.getElementById('experienceTitle').value;
    const expCompany = document.getElementById('experienceCompany').value;
    const expPeriod = document.getElementById('experiencePeriod').value;
    const expDetails = document.getElementById('experienceDetails').value;
    const achievements = document.getElementById('achievements').value;
    const skills = document.getElementById('skills').value;
    const courses = document.getElementById('courses').value;

    // Build Resume HTML
    const resumeHTML = `
    <div class="left-section">
      <h1>${name}</h1>
      <h2>${role}</h2>
      <h2>Summary</h2>
      <p>${summary}</p>
      <h2>Experience</h2>
      <h3>${expTitle}</h3>
      <p><strong>${expCompany}</strong> | ${expPeriod}</p>
      <p>${expDetails}</p>
    </div>
    <div class="right-section">
      <h2>Achievements</h2>
      <p>${achievements}</p>
      <h2>Skills</h2>
      <p>${skills}</p>
      <h2>Courses</h2>
      <p>${courses}</p>
    </div>
  `;

    document.getElementById('resumePreview').innerHTML = resumeHTML;
    document.getElementById('resumeModal').style.display = 'flex';
});

// Close modal
document.querySelector('.close').addEventListener('click', function () {
    document.getElementById('resumeModal').style.display = 'none';
});

// Print PDF
document.getElementById('printBtn').addEventListener('click', function () {
    window.print();
});