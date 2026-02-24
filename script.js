// Skills Icons Data
const skillsData = [
    {
        name: 'HTML',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
    },
    {
        name: 'CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
    },
    {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
    },
    {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
    },
    {
        name: 'Express.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original-wordmark.svg'
    },
    {
        name: 'MongoDB',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'
    },
    {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
    },
    {
        name: 'VS Code',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg'
    },
    {
        name: 'Figma',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg'
    },
    {
        name: 'Canva',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg'
    },
    {
        name: 'CapCut',
        icon: 'asset/img/สกรีนช็อต 2026-02-24 172312.png'
    },
    {
        name: 'ibispaint X',
        icon: 'https://img.icons8.com/color/96/ibis-paint-x.png'
    }
];

// Services Data
const servicesData = [
    {
        icon: '🎨',
        title: 'UI / UX Design',
        description: 'ออกแบบ User Interface และ User Experience ที่สวยงาม ใช้งานง่าย และตอบโจทย์ผู้ใช้งาน'
    },
    {
        icon: '&lt;/&gt;',
        title: 'Frontend Development',
        description: 'พัฒนาส่วน Frontend ด้วย HTML, CSS, JavaScript สร้างเว็บไซต์ที่ทันสมัยและ Responsive'
    },
    {
        icon: '{ }',
        title: 'Backend Development',
        description: 'พัฒนาระบบ Backend ด้วย Python, Node.js จัดการฐานข้อมูลและ API อย่างมีประสิทธิภาพ'
    }
];

// Projects Data
const projectsData = [
    {
        image: 'asset/img/DSC05752-162.JPEG',
        images: ['asset/img/DSC05752-162.JPEG', 'asset/img/profile.jpg', 'asset/img/ydp.png'],
        title: 'PropTech Project',
        description: 'PropTech สำหรับค้นหา NPA ที่ใช้ AI ในการค้นหาตามความต้องการขอ User',
        fullDescription: 'PropTech สำหรับค้นหา NPA ที่ใช้ AI ในการค้นหาตามความต้องการของ User เพื่อให้การหาทรัพย์ตรงใจมากขึ้น ซึ่งได้รับหน้าที่ทำ Backend / Database',
        link: 'https://drive.google.com/file/d/1_4KGQo3crOuIveZdTKrT3yVnSUaxEe3N/view?usp=sharing',
        github: 'https://github.com/mixokito/Team4-YDP-Backend.git'

    },
    {
        image: 'asset/img/e-comerc.png',
        images: ['asset/img/e-comerc.png', 'asset/img/mini.jpg', 'asset/img/full-stack.png'],
        title: 'Product E-commerce',
        description: 'โครงการ Young Developer Power 2025 ทำ Mini Project',
        fullDescription: 'โครงการ Young Developer Power 2025 ทำ Mini Project โดยรับหน้าที่เป็น Full-stack Developer ในโปรเจกต์ Product E-commerce และได้รับมอบหมายให้สร้าง Browse All Products โดยต้องมีฟีเจอร์ที่ผู้ใช้สามารถดู Products ทั้งหมดได้ / เว็บไซต์สามารถเปิดได้ทั้งในคอมแลำโทรศัพท์ (Responsive) / ออกแบบ Design จาก Figma / ใช้ API จาก https://fakestoreapi.com/docs / ใช้เครื่องมือ Visual Studio Code',
        link: 'https://www.canva.com/design/DAG2tk_ihzk/bWlXuY7MC80li5VZOfAW0w/view?utm_content=DAG2tk_ihzk&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=hba6464c712',
        github: 'https://github.com/Px224/Mini-Project.git'
    },
    {
        image: 'asset/img/lineman.png',
        images: ['asset/img/lineman.png', 'asset/img/IMG_7009.JPG', 'asset/img/image.png'],
        title: 'Spectrum Tech Camp 2025',
        description: 'ค่ายจาก Lineman Wongnai',
        fullDescription: 'ค่ายจาก Lineman Wongnai ในแขนง Software Developer / Software Engineer เรียนรู้เกี่ยวกับการพัฒนาซอฟต์แวร์ การทำงานเป็นทีม Agile Development และได้ลงมือทำโปรเจคจริง',
        link: '',
        github: ''
    },
    {
        image: 'asset/img/samgsung.png',
        images: ['asset/img/573508843695243440_สมุดโน้ตไม่มีชื่อ (1) (1)_page-0001 (1).jpg', 'asset/img/problem.png', 'asset/img/solve.png'],
        title: 'Smart Elderly Glasses',
        description: 'การสร้างนวัตกรรมเพื่อสังคม',
        fullDescription: 'เป็นการสร้างนวัตกรรมในหัวข้อนวัตกรรมเพื่อสังคมและอนาคตที่ดีขึ้น(ทีม 3 คน) พวกเราได้ทำนวัตกรรมที่ชื่อว่า Smart Elderly Glasses นวัตกรรมที่พวกเราออกแบบมาเพื่อผู้สูงอายุโดยเฉพาะ เนื่องจากปัญหาของผู้สูงอายุคืออาการหลงลืมตามวัย ทำให้เกิดอุบัติเหตุหรือความน่าเป็นห่วงของลูกหลาน ซึ่งนวัตกรรมนี้พวกเราได้ออกแบบแว่นที่สามารถสั่นหรือแจ้งเตือนเป็นเสียงได้เพื่อคอยเตือนให้ผู้ที่สวมใส่รู้สึกตัวหรือเตือนให้กินยา ล็อคประตูบ้าน ส่งสัญญาณแจ้งเตือนอื่นๆไปที่ผู้สวมใส่ นวัตกรรมนี้จะช่วยในการป้องกันการหลงลืมและคอยเตือนให้ผู้ที่มีอาการหลงลืมเช่นผู้ป่วยโรคอัลไซเมอร์ให้สามารถใช้ชีวิตประจำวันได้อย่างปกติ พวกเรามีความเห็นอกเห็นใจผู้สูงอายุ เพื่อไม่ให้การใช้ชีวิตยากลำบาก พวกเราจึงออกแบบนวัตกรรมนี้ขึ้นมาเพื่อแก้ปัญหาให้กับผู้สูงอายุที่เรารัก สิ่งที่ได้จากการเข้าร่วมครั้งนี้คือการที่ได้คิดค้นนวัตกรรมเพื่อช่วยเหลือผู้อื่นและการคิดผังปัญหาอย่างเป็นขั้นเป็นตอน การออกแบบนวัตกรรมด้วยหลักการคิดต่างๆและได้ทำผังโมเดล (Business Model Canvas) ซึ่งช่วยให้รู้ว่าในการทำงานต้องใช้อะไรบ้าง จะแก้ปัญหาอย่างไร มีผลกระทบกับใครบ้าง ต้นทุนและรายได้เป็นอย่างไร รวมถึงทรัพยากรและลูกค้า ซึ่งการคิดแบบผังโมเดลธุรกิจจะช่วยให้งานรวดเร็ว กระชับ ครอบคลุมและละเอียดมากขึ้น',
        link: 'https://www.facebook.com/share/v/1AzfCyL8Kh/',
        github: ''
    },
    {
        image: 'asset/img/IMG_0824.JPG',
        images: ['asset/img/IMG_0824.JPG', 'asset/img/IMG_0412.jpg', 'asset/img/น.ส.เปมิกา เดชะพล_page-0001.jpg'],
        title: 'World Robot Olympiad 2025',
        description: 'การแข่งขันหุ่นยนต์ระดับโลก',
        fullDescription: 'เข้าร่วมการแข่งขัน World Robot Olympiad 2025 รุ่น Senior การแข่งขันหุ่นยนต์จาก Gammago ได้อันดับที่ 42 จาก 326 ทีม การแข่งขันหุ่นยนต์จาก Gammago สิ่งที่ได้เรียนรู้จากการแข่งขันคือการทำงานเป็นทีม การวางแผนการแบ่งเวลาในการทำงานให้เหมาะสม ซึ่งต้องใช้ทักษะกระบวนการคิดเป็นขั้นเป็นตอน ทั้งต้องรับโจทย์ใหม่ที่ไม่ได้เตรียมตัวมาและต้องคุยกันว่าจะวางแผนให้ทำภารกิจไหนก่อนให้ทันเวลาและได้คะแนนให้เยอะที่สุดเท่าที่ทำได้ เป็นการแข่งขันที่ทั้งสนุกและกดดันมากๆค่ะ ได้เจอเพื่อนๆพี่ๆน้องๆจากทั้งประเทศไทย',
        link: '',
        github: ''
    },
    {
        image: 'asset/img/it.png',
        images: ['asset/img/it.png'],
        title: 'แข่งขันการเขียนโปรแกรม (PYTHON)',
        description: 'การแข่งขันทักษะด้านการเขียนโปรแกรม',
        fullDescription: 'การเข้าร่วมแข่งขันทักษะด้านการเขียนโปรแกรมและความมั่นคงไซเบอร์สายการแข่งขันการเขียนโปรแกรม (Coding Track) ใช้ภาษา Python ในการแก้ปัญหาโจทย์ทั้ง 3 ระดับ ทีมละ 3 คน',
        link: '',
        github: ''
    }
];

// DOM Manipulation: Create Skills Icons
function createSkillsIcons() {
    const skillsIcons = document.getElementById('skillsIcons');

    skillsData.forEach((skill, index) => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';

        skillItem.innerHTML = `
            <img src="${skill.icon}" alt="${skill.name}">
            <p>${skill.name}</p>
        `;

        // Add animation delay
        skillItem.style.opacity = '0';
        skillItem.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.1}s`;

        skillsIcons.appendChild(skillItem);
    });
}

// DOM Manipulation: Create Services Cards
function createServicesCards() {
    const servicesGrid = document.getElementById('servicesGrid');

    servicesData.forEach((service, index) => {
        const card = document.createElement('div');
        card.className = 'service-card';

        card.innerHTML = `
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;

        // Add animation delay
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.2}s`;

        servicesGrid.appendChild(card);
    });
}

// DOM Manipulation: Create Projects Cards
function createProjectsCards() {
    const projectsGrid = document.getElementById('projectsGrid');

    projectsData.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';

        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <a href="#" class="btn-review" data-index="${index}">Review Project</a>
            </div>
        `;

        // Add animation delay
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease forwards ${index * 0.15}s`;

        projectsGrid.appendChild(card);
    });

    // Add click event to all review buttons
    setupProjectModal();
}

// Add fadeInUp animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Smooth Scrolling
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            // Skip if it's modal buttons or external links
            if (targetId === '#' || this.id === 'modalLink' || this.id === 'modalGithub' || this.target === '_blank') {
                return;
            }

            e.preventDefault();

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Calculate offset for better positioning
                const headerHeight = 80; // Height of fixed header
                const offset = targetId === '#skills' ? 0 : 0; // No extra offset for skills
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const nav = document.getElementById('nav');
                nav.classList.remove('active');
            }
        });
    });
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    hamburger.addEventListener('click', function () {
        nav.classList.toggle('active');

        // Animate hamburger
        const spans = this.querySelectorAll('span');
        if (nav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Contact Form Handler
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Show success message
        formMessage.className = 'form-message success';
        formMessage.textContent = `ขอบคุณ ${fullName}! ข้อความของคุณถูกส่งแล้ว เราจะติดต่อกลับโดยเร็วที่สุด`;

        // Reset form
        form.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);

        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// Project Modal
function setupProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalImages = document.getElementById('modalImages');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalLink = document.getElementById('modalLink');
    const modalGithub = document.getElementById('modalGithub');
    const closeBtn = document.querySelector('.modal-close');

    // Add click event to all review buttons
    document.querySelectorAll('.btn-review').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const index = this.getAttribute('data-index');
            const project = projectsData[index];

            // Clear previous images
            modalImages.innerHTML = '';

            // Add images with new layout
            if (project.images && project.images.length > 0) {
                // First image (main)
                const mainImg = document.createElement('img');
                mainImg.src = project.images[0];
                mainImg.alt = `${project.title} - Main Image`;
                mainImg.className = 'modal-image main';
                modalImages.appendChild(mainImg);

                // Additional images in a row
                if (project.images.length > 1) {
                    const rowDiv = document.createElement('div');
                    rowDiv.className = 'modal-images-row';

                    for (let i = 1; i < project.images.length; i++) {
                        const img = document.createElement('img');
                        img.src = project.images[i];
                        img.alt = `${project.title} - Image ${i + 1}`;
                        img.className = 'modal-image';
                        rowDiv.appendChild(img);
                    }

                    modalImages.appendChild(rowDiv);
                }
            }

            // Set modal content
            modalTitle.textContent = project.title;
            modalDescription.textContent = project.fullDescription || project.description;

            // Set link
            if (project.link && project.link !== '') {
                modalLink.href = project.link;
                modalLink.style.display = 'inline-flex';
            } else {
                modalLink.style.display = 'none';
            }

            // Set GitHub link
            if (project.github && project.github !== '') {
                modalGithub.href = project.github;
                modalGithub.style.display = 'inline-flex';
            } else {
                modalGithub.style.display = 'none';
            }

            // Show modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal when clicking X
    closeBtn.addEventListener('click', function () {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // Setup image viewer
    setupImageViewer();
}

// Image Viewer
function setupImageViewer() {
    const imageViewer = document.getElementById('imageViewer');
    const viewerImage = document.getElementById('viewerImage');
    const viewerClose = document.querySelector('.image-viewer-close');

    // Add click event to modal images (delegated)
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('modal-image')) {
            viewerImage.src = e.target.src;
            imageViewer.classList.add('show');
        }
    });

    // Close viewer
    viewerClose.addEventListener('click', function () {
        imageViewer.classList.remove('show');
    });

    imageViewer.addEventListener('click', function (e) {
        if (e.target === imageViewer) {
            imageViewer.classList.remove('show');
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && imageViewer.classList.contains('show')) {
            imageViewer.classList.remove('show');
        }
    });
}

// Scroll Animation Observer
function setupScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe section titles
    document.querySelectorAll('.section-title').forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(20px)';
        title.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(title);
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    createSkillsIcons();
    createServicesCards();
    createProjectsCards();
    setupSmoothScrolling();
    setupMobileMenu();
    setupContactForm();
    setupScrollAnimation();

    console.log('✅ เว็บไซต์โหลดเสร็จสมบูรณ์!');
    console.log('🎨 Dark Theme with Orange Accent');
    console.log('📱 Responsive Design Ready');
});
