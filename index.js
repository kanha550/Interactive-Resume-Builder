
        let educationCount = 0;
        let experienceCount = 0;

        function addEducation() {
            const container = document.getElementById('education-container');
            const id = educationCount++;
            const div = document.createElement('div');
            div.className = 'dynamic-item';
            div.innerHTML = `
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" id="edu-degree-${id}" placeholder="Bachelor of Science">
                </div>
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" id="edu-school-${id}" placeholder="University Name">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" id="edu-year-${id}" placeholder="2020 - 2024">
                </div>
                <button class="remove-btn" onclick="removeEducation(this)">Remove</button>
            `;
            container.appendChild(div);
        }

        function removeEducation(btn) {
            btn.parentElement.remove();
        }

        function addExperience() {
            const container = document.getElementById('experience-container');
            const id = experienceCount++;
            const div = document.createElement('div');
            div.className = 'dynamic-item';
            div.innerHTML = `
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" id="exp-title-${id}" placeholder="Software Engineer">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" id="exp-company-${id}" placeholder="Company Name">
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <input type="text" id="exp-duration-${id}" placeholder="Jan 2022 - Present">
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="exp-desc-${id}" placeholder="Key responsibilities and achievements..."></textarea>
                </div>
                <button class="remove-btn" onclick="removeExperience(this)">Remove</button>
            `;
            container.appendChild(div);
        }

        function removeExperience(btn) {
            btn.parentElement.remove();
        }

        function submitResume() {
            // Collect all data
            const resumeData = {
                personal: {
                    name: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    location: document.getElementById('location').value,
                    summary: document.getElementById('summary').value
                },
                education: [],
                experience: [],
                skills: document.getElementById('skills').value
            };

            // Collect education
            for (let i = 0; i < educationCount; i++) {
                const degree = document.getElementById(`edu-degree-${i}`);
                const school = document.getElementById(`edu-school-${i}`);
                const year = document.getElementById(`edu-year-${i}`);
                
                if (degree && (degree.value || school?.value || year?.value)) {
                    resumeData.education.push({
                        degree: degree.value,
                        school: school?.value || '',
                        year: year?.value || ''
                    });
                }
            }

            // Collect experience
            for (let i = 0; i < experienceCount; i++) {
                const title = document.getElementById(`exp-title-${i}`);
                const company = document.getElementById(`exp-company-${i}`);
                const duration = document.getElementById(`exp-duration-${i}`);
                const desc = document.getElementById(`exp-desc-${i}`);
                
                if (title && (title.value || company?.value || duration?.value || desc?.value)) {
                    resumeData.experience.push({
                        title: title.value,
                        company: company?.value || '',
                        duration: duration?.value || '',
                        description: desc?.value || ''
                    });
                }
            }

            // Validate
            if (!resumeData.personal.name) {
                alert('Please enter your full name');
                return;
            }

            // Show success message
            alert('Resume submitted successfully!\n\nYour resume data has been collected.');
            console.log('Resume Data:', resumeData);
        }

        function generateResume() {
            // Validate
            const name = document.getElementById('fullName').value;
            if (!name) {
                alert('Please enter your full name before generating the resume');
                return;
            }

            // Build resume in hidden template
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const location = document.getElementById('location').value;
            const summary = document.getElementById('summary').value;
            const skills = document.getElementById('skills').value;

            // Update header
            document.getElementById('pdf-name').textContent = name;
            const contactParts = [email, phone, location].filter(v => v);
            document.getElementById('pdf-contact').textContent = contactParts.join(' • ');

            // Update summary
            if (summary) {
                document.getElementById('pdf-summary').textContent = summary;
                document.getElementById('pdf-summary-section').style.display = 'block';
            } else {
                document.getElementById('pdf-summary-section').style.display = 'none';
            }

            // Update education
            const educationHTML = [];
            for (let i = 0; i < educationCount; i++) {
                const degree = document.getElementById(`edu-degree-${i}`);
                const school = document.getElementById(`edu-school-${i}`);
                const year = document.getElementById(`edu-year-${i}`);

                if (degree && (degree.value || school?.value || year?.value)) {
                    educationHTML.push(`
                        <div class="resume-item">
                            <h3>${degree.value || 'Degree'}</h3>
                            <p class="company">${school?.value || 'Institution'}</p>
                            <p class="date">${year?.value || 'Year'}</p>
                        </div>
                    `);
                }
            }
            if (educationHTML.length > 0) {
                document.getElementById('pdf-education').innerHTML = educationHTML.join('');
                document.getElementById('pdf-education-section').style.display = 'block';
            } else {
                document.getElementById('pdf-education-section').style.display = 'none';
            }

            // Update experience
            const experienceHTML = [];
            for (let i = 0; i < experienceCount; i++) {
                const title = document.getElementById(`exp-title-${i}`);
                const company = document.getElementById(`exp-company-${i}`);
                const duration = document.getElementById(`exp-duration-${i}`);
                const desc = document.getElementById(`exp-desc-${i}`);

                if (title && (title.value || company?.value || duration?.value || desc?.value)) {
                    experienceHTML.push(`
                        <div class="resume-item">
                            <h3>${title.value || 'Job Title'}</h3>
                            <p class="company">${company?.value || 'Company'}</p>
                            <p class="date">${duration?.value || 'Duration'}</p>
                            ${desc?.value ? `<p>${desc.value}</p>` : ''}
                        </div>
                    `);
                }
            }
            if (experienceHTML.length > 0) {
                document.getElementById('pdf-experience').innerHTML = experienceHTML.join('');
                document.getElementById('pdf-experience-section').style.display = 'block';
            } else {
                document.getElementById('pdf-experience-section').style.display = 'none';
            }

            // Update skills
            if (skills) {
                document.getElementById('pdf-skills').textContent = skills;
                document.getElementById('pdf-skills-section').style.display = 'block';
            } else {
                document.getElementById('pdf-skills-section').style.display = 'none';
            }

            // Generate PDF
            const element = document.getElementById('resume-template');
            const opt = {
                margin: 10,
                filename: `${name.replace(/\s+/g, '_')}_Resume.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Show loading message
            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = '⏳ Generating PDF...';
            btn.disabled = true;

            html2pdf().set(opt).from(element).save().then(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                alert('Your resume has been downloaded successfully!');
            }).catch(err => {
                btn.textContent = originalText;
                btn.disabled = false;
                alert('Error generating PDF. Please try again.');
                console.error('PDF generation error:', err);
            });
        }

        // Initialize with one education and experience entry
        addEducation();
        addExperience();
    