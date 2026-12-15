// DATA PROJECTS PORTOFOLIO
const projects = [
    {
        id: 1,
        title: "Heart Disease Predictor",
        year: "2025",
        type: "Class Project (MLOps)",
        role: "Lead MLOps Engineer & Frontend Developer",
        streamlit: "https://utsmlopsjantung-nxhzffsppc4hmjz9vthnav.streamlit.app/",
        github: "https://github.com/natashatsc/UTS_MLOPS_jantung",
        description: "Heart Disease Risk Predictor is an end-to-end MLOps web application designed to help users estimate their cardiovascular risk based on clinical data. By utilizing Logistic Regression, the tool provides a diagnostic probability that assists individuals in making informed health decisions quickly.\n\nThis project involved a complete machine learning pipeline, from data preprocessing to model evaluation. I was responsible for the full-stack deployment using Streamlit, ensuring that the complex backend logic was translated into a simple, accessible interface for non-medical users."
    },
    {
        id: 2,
        title: "Tomato Leaf Classifier",
        year: "2025",
        type: "Group Class Project (Deep Learning)",
        role: "Deep Learning Developer",
        streamlit: "https://kuzd98yln6xfusiyfpzge4.streamlit.app/",
        github: "https://github.com/natashatsc",
        description: "Tomato Leaf Disease Classifier is a Computer Vision solution built to identify various plant pathologies through leaf images. Leveraging advanced CNN architectures, the app provides farmers with a high-accuracy tool (96%) to detect diseases like Bacterial Spot or Late Blight early.\n\nIn this project, I implemented MobileNet for the CNN architecture to ensure the model remained lightweight enough for mobile use while maintaining peak accuracy."
    },
    {
        id: 3,
        title: "Traffic Analytics & Vehicle Counting",
        year: "2025",
        type: "Group Project (Deep Learning & Computer Vision)",
        role: "Computer Vision & Model Integration Developer",
        github: "https://github.com/vorddd/deep_learning-aol",
        description: "An experimental video-based vehicle counting and traffic analytics system powered by Deep Learning. The system integrates YOLOv8 for real-time vehicle detection (cars, motorbikes, buses, trucks) and the Simple Online and Realtime Tracking (SORT) algorithm to maintain consistent vehicle tracking across frames.\n\nKey features include a virtual line-crossing mechanism for automated counting and a homography perspective transformation matrix for real-world vehicle speed estimation. The application exports structured performance logs including traffic flow, density, and average speed metrics."
    },
    {
        id: 4,
        title: "ScanGuard Breast Cancer",
        year: "2026",
        type: "Group Class Project (Computer Vision)",
        role: "Deep Learning Developer",
        github: "https://github.com/Dustinedde22/Breastcancer",
        streamlit: "https://breastcancer-4it4ahasdiurcrqguxg7km.streamlit.app/",
        ppt: "https://drive.google.com/file/d/1enQxcHVRWTdXKRbsjktdecTgp4vEG22s/view?usp=drive_link",
        laporan: "https://drive.google.com/file/d/1IW1PZ-lkMcSZ-Q0Vm1Srr-rLHtL2ukQQ/view?usp=drive_link",
        description: "ScanGuard is an AI-powered medical imaging diagnostic tool designed to assist healthcare professionals in the early detection of breast cancer. By analyzing mammogram scans, the system identifies anomalies and potential malignancies.\n\nWe implemented EfficientNet CNN architecture for exceptional balance of accuracy and computational efficiency."
    },
    {
        id: 5,
        title: "Decoding Online Toxicity",
        year: "2026",
        type: "Group Final Project (NLP)",
        role: "NLP / Deep Learning Developer",
        github: "https://github.com/ChYpHuTh14/cyberbullying-detection",
        streamlit: "https://indobert-cyberbullying-detection.streamlit.app/",
        ppt: "https://drive.google.com/file/d/1lCSJsKaZf1MeQvclWtTOy41vUX98dhho/view?usp=drive_link",
        laporan: "https://drive.google.com/file/d/1pY-kS8coIe-dIGAif4ifTE9x6izj1HV3/view?usp=drive_link",
        description: "Decoding Online Toxicity is an NLP solution designed to combat cyberbullying and hate speech across digital platforms. Built using fine-tuned IndoBERT, a pre-trained contextual Transformer model, the application effectively classifies informal Indonesian text containing slang, abbreviations, and personal attacks.\n\nThe project features an interactive Streamlit web application that provides real-time toxicity classification alongside visual confidence scores. To ensure real-world efficacy, the system underwent User Acceptance Testing (UAT) and psychological expert evaluation to serve as an intuitive content moderation tool."
    },
    {
        id: 6,
        title: "BlueNav",
        year: "2026",
        type: "Group Final Project (Human Computer Interaction)",
        role: "Developer",
        github: "https://github.com/ariellmn/BlueNav-Project",
        ppt: "https://drive.google.com/file/d/1jfb_ukeKzZirfXfEGBKqsqURSDz6-3oF/view?usp=drive_link",
        laporan: "https://drive.google.com/file/d/12Qch5On3sW3o-GoZPG60V0WHsMfiPybj/view?usp=drive_link",
        description: "An AI-powered health catalog and intelligent first-aid navigation mobile app. Built with Flutter, integrating smart triage workflows and user-centered UI/UX design for instant emergency guidance."
    },
    {
        id: 7,
        title: "CookSnap",
        year: "2026",
        type: "Software Engineering Final Project",
        role: "AI Modeling",
        github: "https://github.com/ariellmn/cooksnap",
        streamlit: "https://cooksnapofficial.netlify.app/",
        ppt: "https://drive.google.com/file/d/1buXF0Yr5_-QeTf5XVA1i_8mqF7DU84CR/view?usp=sharing",
        description: "CookSnap is an AI-powered kitchen assistant app that uses computer vision to help users manage food ingredients, reduce waste, and save money and time. Designed in response to common kitchen challenges, such as forgetting expiration dates and letting food spoil, not knowing what to cook with leftover ingredients, and wasting grocery budgets and stock-management time, it suggests recipes based on available ingredients, tracks expiration dates while recommending timely recipes to prevent waste, and enables instant reordering of recipe ingredients through partner supermarkets or local e-grocers."
    },
    {
        id: 8,
        title: "ARKA",
        year: "2026",
        type: "Competition",
        role: "UI/UX",
        github: "https://github.com/Arkkka",
        description: "Arka is an IoT-powered platform that brings motor and cognitive exercises into interactive games for older adults. It connects physical training devices with a caregiver web app, helping nursing homes and hospitals guide sessions, record results, and follow each participant's activity over time."
    },
    {
        id: 9,
        title: "Volcanic Seismic Event Classification",
        year: "2026",
        type: "Signal Processing Project",
        role: "Signal Processing & ML Modeling",
        github: "https://github.com/Dustinedde22/AOLSignalProcessing",
        streamlit: "https://klasifikasi-seismik.streamlit.app/",
        ppt: "https://drive.google.com/file/d/1fzkMmu21KWMeC0FxCa3oL9Fmc5Elp2VQ/view?usp=sharing",
        description: "Volcanic Seismic Event Classification is an end-to-end signal processing and machine learning pipeline designed to automate the identification of volcanic seismic events (Volcano-Tectonic, Long-Period, Tremor, and Tectonic) for early eruption mitigation. Addressing the challenges of non-stationary, noisy seismic waveforms and manual labeling bottlenecks during volcanic crises, the system applies detrending, Tukey windowing, zero-phase Butterworth bandpass filtering (1–10 Hz), and time-frequency feature extraction (RMS, kurtosis, ZCR, spectral centroid, bandwidth, entropy, and band energies). Trained using a class-balanced Random Forest classifier with anti-data leakage cross-validation (achieving a 0.826 macro-F1 score), it is deployed via an interactive Streamlit web application for real-time single or batch CSV signal classification."
    },
];

// RENDER CARDS TO GRID
const projectsGrid = document.getElementById('projectsGrid');

function renderProjects() {
    projectsGrid.innerHTML = projects.map(p => `
        <div class="project-card" onclick="openProjectModal(${p.id})">
            <div>
                <span class="project-tag">${p.type}</span>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-snippet">${p.description.substring(0, 100)}...</p>
            </div>
            <div class="project-footer">
                <span>🗓️ ${p.year}</span>
                <span class="click-hint">Lihat Detail &rarr;</span>
            </div>
        </div>
    `).join('');
}

// MODAL POPUP
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openProjectModal(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;

    let linksHTML = '';
    if (project.github) {
        linksHTML += `<a href="${project.github}" target="_blank" class="btn btn-pop-white"><i class="fab fa-github"></i> GitHub</a>`;
    }
    if (project.streamlit) {
        linksHTML += `<a href="${project.streamlit}" target="_blank" class="btn btn-pop-purple"><i class="fas fa-external-link-alt"></i> Streamlit App</a>`;
    }
    if (project.vercel) {
        linksHTML += `<a href="${project.vercel}" target="_blank" class="btn btn-pop-purple"><i class="fas fa-external-link-alt"></i> Vercel App</a>`;
    }
    if (project.ppt) {
        linksHTML += `<a href="${project.ppt}" target="_blank" class="btn btn-pop-purple"><i class="fas fa-external-link-alt"></i> PPT</a>`;
    }
    if (project.laporan) {
        linksHTML += `<a href="${project.laporan}" target="_blank" class="btn btn-pop-purple"><i class="fas fa-external-link-alt"></i> Laporan</a>`;
    }

    modalBody.innerHTML = `
        <span class="project-tag">${project.type}</span>
        <h2 style="font-size: 1.8rem; margin: 10px 0;">${project.title}</h2>
        <div class="modal-meta">
            <p><strong>Tahun:</strong> ${project.year}</p>
            <p><strong>Role:</strong> ${project.role}</p>
        </div>
        <div style="white-space: pre-line; color: var(--text-muted); line-height: 1.6;">
            ${project.description}
        </div>
        <div class="modal-links">
            ${linksHTML}
        </div>
    `;

    modal.classList.add('active');
}

modalClose.addEventListener('click', () => modal.classList.remove('active'));
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

// HAMBURGER MENU MOBILE
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Inisialisasi
renderProjects();