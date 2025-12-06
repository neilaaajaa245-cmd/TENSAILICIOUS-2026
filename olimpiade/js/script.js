// TENSAILICIOUS 2026 - MAGICAL FOREST THEME
// Comprehensive JavaScript Functionality

// ========================================
// COMPETITION DATA STRUCTURE
// ========================================

const competitionData = {
    tensai: {
        name: 'TENSAI 15th (Akademik)',
        sma: {
            national: {
                level: 'SMA/MA Tingkat Nasional',
                cost: 75000,
                currency: 'IDR',
                subjects: [
                    { id: 'astronomy', name: 'Astronomi' },
                    { id: 'ai', name: 'Artificial Intelligence' },
                    { id: 'biology', name: 'Biologi' },
                    { id: 'physics', name: 'Fisika' },
                    { id: 'geography', name: 'Geografi' },
                    { id: 'informatika', name: 'Informatika (Komputer)' },
                    { id: 'kebumian', name: 'Kebumian' },
                    { id: 'ekonomi', name: 'Ekonomi Nasional' },
                    { id: 'kimia', name: 'Kimia Nasional' },
                    { id: 'matematika', name: 'Matematika Nasional' }
                ]
            },
            international: {
                level: 'SMA/MA Tingkat Internasional',
                cost: 10,
                currency: 'USD',
                subjects: [
                    { id: 'econ-intl', name: 'Ekonomi Internasional' },
                    { id: 'chem-intl', name: 'Kimia Internasional' },
                    { id: 'math-intl', name: 'Matematika Internasional' }
                ]
            }
        },
        smp: {
            provincial: {
                level: 'SMP/MTs Tingkat Provinsi (Sumatera Barat)',
                cost: 70000,
                currency: 'IDR',
                subjects: [
                    { id: 'ipa', name: 'IPA (Sains)' },
                    { id: 'ips', name: 'IPS' },
                    { id: 'math-smp', name: 'Matematika' }
                ]
            }
        },
        sd: {
            city: {
                level: 'SD/MI Tingkat Kota (Padang)',
                cost: 60000,
                currency: 'IDR',
                subjects: [
                    { id: 'ipa-sd', name: 'IPA (Sains)' },
                    { id: 'ips-sd', name: 'IPS' },
                    { id: 'math-sd', name: 'Matematika' }
                ]
            }
        }
    },
    tenlicious: {
        name: 'TENLICIOUS 12th (Non-Akademik)',
        sma: {
            national: {
                level: 'SMA/MA Tingkat Nasional',
                cost: 75000,
                currency: 'IDR',
                subjects: [
                    { id: 'pai', name: 'Pendidikan Agama Islam (PAI)' }
                ]
            },
            provincial: {
                level: 'SMA/MA Tingkat Provinsi (Sumatera Barat)',
                cost: 70000,
                currency: 'IDR',
                subjects: [
                    { id: 'adzan', name: 'Adzan & Khutbah' },
                    { id: 'mhq', name: 'Musabaqah Hafidz Al-Qur\'an (MHQ)' },
                    { id: 'msq', name: 'Musabaqah Syarhil Qur\'an (MSQ)' },
                    { id: 'english', name: 'English Speech' },
                    { id: 'news', name: 'News Anchor' },
                    { id: 'poetry', name: 'Poetry' },
                    { id: 'eposter', name: 'E-Poster' }
                ]
            }
        },
        smp: {
            provincial: {
                level: 'SMP/MTs Tingkat Provinsi',
                cost: 70000,
                currency: 'IDR',
                subjects: [
                    { id: 'quranic-recitation', name: 'Quranic Recitation' },
                    { id: 'quranic-interp', name: 'Quranic Interpretation' },
                    { id: 'islamic-studies', name: 'Islamic Studies' },
                    { id: 'storytelling', name: 'Story Telling' }
                ]
            }
        }
    }
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateActiveNavLink();
    setupFAQInteractions();
    setupTabInteractions();
    setupFormInteractions();
});

// ========================================
// NAVIGATION
// ========================================

function updateActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ========================================
// FAQ INTERACTIONS
// ========================================

function setupFAQInteractions() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function() {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        }
    });
}

// ========================================
// TAB INTERACTIONS
// ========================================

function setupTabInteractions() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const allGrids = document.querySelectorAll('.events-grid');
            allGrids.forEach(grid => grid.classList.remove('active'));
            
            const targetGrid = document.getElementById(`${category}-events`);
            if (targetGrid) {
                targetGrid.classList.add('active');
            }
        });
    });
}

// ========================================
// FORM INTERACTIONS
// ========================================

function setupFormInteractions() {
    const educationLevel = document.getElementById('educationLevel');
    const competition = document.getElementById('competition');
    const subject = document.getElementById('subject');
    const testLevel = document.getElementById('testLevel');
    
    if (educationLevel) {
        educationLevel.addEventListener('change', function() {
            updateCompetitionAndSubjects();
        });
    }
    
    if (competition) {
        competition.addEventListener('change', function() {
            updateCompetitionAndSubjects();
        });
    }
    
    if (subject) {
        subject.addEventListener('change', updateCost);
    }
}

function updateCompetitionAndSubjects() {
    const educationLevel = document.getElementById('educationLevel')?.value;
    const competition = document.getElementById('competition')?.value;
    const subject = document.getElementById('subject');
    const testLevel = document.getElementById('testLevel');
    
    if (!subject || !testLevel) return;
    
    // Reset subject and test level
    subject.innerHTML = '<option value="">-- Pilih Kategori --</option>';
    testLevel.innerHTML = '<option value="">-- Pilih Tingkat --</option>';
    
    if (!educationLevel || !competition) return;
    
    const competitionObj = competitionData[competition];
    if (!competitionObj) return;
    
    const levelObj = competitionObj[educationLevel];
    if (!levelObj) return;
    
    // For SMA, we have multiple sub-levels (national, international, provincial)
    // For SMP and SD, we have different sub-level keys
    const levelKeys = Object.keys(levelObj);
    
    // Populate test level dropdown
    levelKeys.forEach(key => {
        const levelName = levelObj[key].level;
        testLevel.innerHTML += `<option value="${key}">${levelName}</option>`;
    });
    
    // Set up change listener for test level
    testLevel.addEventListener('change', function() {
        const selectedLevel = this.value;
        if (selectedLevel && levelObj[selectedLevel]) {
            const subjects = levelObj[selectedLevel].subjects;
            subject.innerHTML = '<option value="">-- Pilih Kategori --</option>';
            subjects.forEach(subj => {
                subject.innerHTML += `<option value="${subj.id}">${subj.name}</option>`;
            });
            // Update cost when subjects are loaded
            updateCost();
        }
    });
}

function updateCost() {
    const educationLevel = document.getElementById('educationLevel')?.value;
    const competition = document.getElementById('competition')?.value;
    const testLevel = document.getElementById('testLevel')?.value;
    const costAmount = document.getElementById('costAmount');
    const costCurrency = document.getElementById('costCurrency');
    
    if (!costAmount) return;
    
    if (!educationLevel || !competition || !testLevel) {
        costAmount.textContent = 'Rp 0';
        if (costCurrency) costCurrency.textContent = '';
        return;
    }
    
    const competitionObj = competitionData[competition];
    if (!competitionObj || !competitionObj[educationLevel]) return;
    
    const levelObj = competitionObj[educationLevel];
    const selectedLevel = levelObj[testLevel];
    
    if (selectedLevel) {
        const cost = selectedLevel.cost;
        const currency = selectedLevel.currency;
        
        if (currency === 'IDR') {
            costAmount.textContent = `Rp ${cost.toLocaleString('id-ID')}`;
        } else {
            costAmount.textContent = `$ ${cost}`;
        }
        
        if (costCurrency) {
            costCurrency.textContent = currency === 'IDR' ? 'Rupiah Indonesia' : 'US Dollar';
        }
    }
}

// ========================================
// FORM NAVIGATION
// ========================================

function nextStep(currentStep) {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    if (!validateStep(currentStep)) {
        alert('Mohon isi semua field yang diperlukan!');
        return;
    }
    
    const currentStepElement = document.getElementById(`step${currentStep}`);
    if (currentStepElement) {
        currentStepElement.classList.remove('active');
    }
    
    const nextStepElement = document.getElementById(`step${currentStep + 1}`);
    if (nextStepElement) {
        nextStepElement.classList.add('active');
        updateProgressIndicator(currentStep + 1);
        updateSummary();
    }
    
    form.scrollIntoView({ behavior: 'smooth' });
}

function prevStep(currentStep) {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    const currentStepElement = document.getElementById(`step${currentStep}`);
    if (currentStepElement) {
        currentStepElement.classList.remove('active');
    }
    
    const prevStepElement = document.getElementById(`step${currentStep - 1}`);
    if (prevStepElement) {
        prevStepElement.classList.add('active');
        updateProgressIndicator(currentStep - 1);
    }
    
    form.scrollIntoView({ behavior: 'smooth' });
}

function updateProgressIndicator(step) {
    const indicators = document.querySelectorAll('.progress-step');
    indicators.forEach((indicator, index) => {
        if (index + 1 <= step) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function updateSummary() {
    const fullName = document.getElementById('fullName')?.value || '-';
    const school = document.getElementById('school')?.value || '-';
    const competition = document.getElementById('competition')?.value || '-';
    const subject = document.getElementById('subject')?.value || '-';
    const costAmount = document.getElementById('costAmount')?.textContent || '-';
    
    document.getElementById('summaryName').textContent = fullName;
    document.getElementById('summarySchool').textContent = school;
    document.getElementById('summaryCompetition').textContent = competition === 'tensai' ? 'TENSAI 15th' : 'TENLICIOUS 12th';
    document.getElementById('summarySubject').textContent = document.querySelector(`option[value="${subject}"]`)?.textContent || '-';
    document.getElementById('summaryFee').textContent = costAmount;
}

function validateStep(step) {
    const step1Fields = ['educationLevel', 'competition', 'subject', 'testLevel'];
    const step2Fields = ['fullName', 'dateOfBirth', 'gender', 'school', 'grade', 'email', 'phone', 'guardian', 'address'];
    const step3Fields = ['terms'];
    
    let fieldsToCheck = [];
    
    if (step === 1) {
        fieldsToCheck = step1Fields;
    } else if (step === 2) {
        fieldsToCheck = step2Fields;
    } else if (step === 3) {
        fieldsToCheck = step3Fields;
    }
    
    for (let fieldId of fieldsToCheck) {
        const field = document.getElementById(fieldId);
        if (!field) continue;
        
        if (field.type === 'checkbox') {
            if (!field.checked) {
                alert(`Mohon ${field.name} sebelum melanjutkan.`);
                return false;
            }
        } else if (field.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!field.value || !emailRegex.test(field.value)) {
                alert('Mohon masukkan email yang valid.');
                field.focus();
                return false;
            }
        } else if (field.type === 'tel') {
            if (!field.value || field.value.length < 10) {
                alert('Mohon masukkan nomor telepon yang valid (minimal 10 digit).');
                field.focus();
                return false;
            }
        } else if (!field.value) {
            const label = document.querySelector(`label[for="${fieldId}"]`);
            const fieldName = label ? label.textContent : fieldId;
            alert(`Mohon isi ${fieldName}.`);
            field.focus();
            return false;
        }
    }
    
    // Validate email format
    const email = document.getElementById('email');
    if (email && email.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            alert('Format email tidak valid. Gunakan format: nama@domain.com');
            email.focus();
            return false;
        }
    }
    
    // Validate phone format
    const phone = document.getElementById('phone');
    if (phone && phone.value) {
        const phoneRegex = /^[\d\s\-\+()]+$/;
        if (!phoneRegex.test(phone.value) || phone.value.replace(/\D/g, '').length < 10) {
            alert('Nomor telepon tidak valid (minimal 10 digit angka).');
            phone.focus();
            return false;
        }
    }
    
    return true;
}

function submitRegistration() {
    if (!validateStep(3)) {
        return;
    }
    
    // Generate registration number
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const registrationNumber = `TENSAI-${new Date().getFullYear()}-${randomNum}`;
    
    // Collect form data
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const school = document.getElementById('school').value;
    const competitionName = document.getElementById('competition').value === 'tensai' ? 'TENSAI 15th' : 'TENLICIOUS 12th';
    const subjectSelect = document.getElementById('subject');
    const subjectName = subjectSelect.options[subjectSelect.selectedIndex].text;
    const costAmount = document.getElementById('costAmount').textContent;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // Create success message
    const message = `
🎉 PENDAFTARAN BERHASIL! 🎉

Nomor Peserta: ${registrationNumber}
Nama: ${fullName}
Sekolah: ${school}
Kompetisi: ${competitionName}
Kategori: ${subjectName}
Biaya: ${costAmount}
Metode Pembayaran: ${paymentMethod.toUpperCase()}

Email konfirmasi telah dikirim ke: ${email}
Jangan lupa simpan nomor peserta Anda!

Jadwal kompetisi: 29-31 Januari 2026
Lokasi: SMA Negeri 10 Padang

Semoga Anda sukses dalam kompetisi! ⚡
    `;
    
    alert(message);
    
    // Reset form
    document.getElementById('registrationForm').reset();
    document.getElementById('step1').classList.add('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step3').classList.remove('active');
    updateProgressIndicator(1);
    
    // In a real implementation, you would send this data to a server
    // Example: sendRegistrationData({ registrationNumber, fullName, email, phone, school, competitionName, subjectName, costAmount, paymentMethod });
}

// ========================================
// GENERAL UTILITIES
// ========================================

function initializeEventListeners() {
    const cards = document.querySelectorAll('.card, .event-card, .highlight-card, .benefit-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => observer.observe(card));
}
