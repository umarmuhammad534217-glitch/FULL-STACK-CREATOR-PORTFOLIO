const aboutTabs = document.querySelectorAll(".tab");
const aboutContent = document.querySelectorAll(".tab-content");

document.addEventListener("DOMContentLoaded", () => {
  if (aboutTabs && aboutTabs.length > 0) {
    aboutTabs[0].click();
  }
});

aboutTabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    aboutTabs.forEach((a) => a.classList.remove("active"));
    tab.classList.add("active");

    aboutContent.forEach((c) => c.classList.remove("active"));

    const targetContent = document.getElementById(tab.dataset.section);
    if (targetContent) {
      targetContent.classList.add("active");
    }

    if (tab.dataset.section === "experience") {
      const experiences = document.querySelector(".experience-list");

      const experienceList = [
        {
          id: 1,
          date: "2023 - 2024",
          position: "Frontend Developer",
          company: "Mindstay Technology",
          details:
            "Built responsive and optimized UIs using React.js and Tailwind CSS. Collaborated with backend teams to integrate APIs and improve user experience.",
        },
        {
          id: 2,
          date: "2022 - 2023",
          position: "MERN Stack Intern",
          company: "TechNova Solutions",
          details:
            "Worked on full-stack web applications using the MERN stack. Gained hands-on experience in authentication, REST APIs, and MongoDB schemas.",
        },
        {
          id: 3,
          date: "2021 - 2022",
          position: "Freelance Web Developer",
          company: "Self-Employed",
          details:
            "Developed custom websites for local businesses using HTML, CSS, JavaScript, and WordPress. Focused on performance, SEO, and mobile-first design.",
        },
      ];

      const experienceContent = experienceList
        .map((ele) => {
          return `
            <div class="experience-box" key="${ele?.id}">
              <h4>${ele?.date}</h4>
              <h3>${ele?.position}</h3>

              <div class="company-name">
                <span></span>
                <p>${ele?.company}</p>
              </div>

              <p>${ele?.details}</p>
            </div>
        `;
        })
        .join("");

      if (experiences) {
        experiences.innerHTML = experienceContent;
      }
    } else if (tab.dataset.section === "education") {
      const education = document.querySelector(".education-list");

      // Updated with your actual institutions
      const educationList = [
        {
          id: 1,
          date: "2020 - 2023",
          degree: "Bachelor of Computer Applications (BSCS)",
          institution: "FAST University, Lahore",
          details:
            "Studied core subjects like Data Structures, Web Development, and Operating Systems. Built multiple academic projects using JavaScript and the MERN stack.",
        },
        {
          id: 2,
          date: "2018 - 2020",
          degree: "Higher Secondary Education (HSC - Science)",
          institution: "Memon College Of Education",
          details:
            "Focused on Physics, Chemistry, and Mathematics. Developed a strong foundation in logical thinking and problem-solving.",
        },
        {
          id: 3,
          date: "2016 - 2018",
          degree: "Secondary School Certificate (SSC)",
          institution: "Memon College Of Education",
          details:
            "Completed basic schooling with distinction. Actively participated in computer clubs and tech-related events.",
        },
      ];

      const educationContent = educationList
        .map((ele) => {
          return `
            <div class="experience-box" key="${ele?.id}">
              <h4>${ele?.date}</h4>
              <h3>${ele?.degree}</h3>

              <div class="company-name">
                <span></span>
                <p>${ele?.institution}</p>
              </div>

              <p>${ele?.details}</p>
            </div>
        `;
        })
        .join("");

      if (education) {
        education.innerHTML = educationContent;
      }
    } else if (tab.dataset.section === "skills") {
      const skills = document.querySelector(".skill-list");

      const skillList = [
        {
          id: 1,
          name: "HTML - Hyper Text Markup Language",
          icon: "assets/html.png",
        },
        {
          id: 2,
          name: "CSS - Cascading Style Sheet",
          icon: "assets/css.png",
        },
        {
          id: 3,
          name: "JavaScript",
          icon: "assets/js.png",
        },
        {
          id: 4,
          name: "MongoDB",
          icon: "assets/mongodb.png",
        },
        {
          id: 5,
          name: "Bootstrap",
          icon: "assets/bootstrap.png",
        },
        {
          id: 6,
          name: "Node JS",
          icon: "assets/node.png",
        },
        {
          id: 7,
          name: "React JS",
          icon: "assets/react.png",
        },
      ];

      const skillContent = skillList
        .map((ele) => {
          return `
            <div class="skill-box" key="${ele?.id}">
              <img 
              src="${ele?.icon}"
              alt="${ele?.name}"
              title="${ele?.name}"
              loading="lazy"/>
            </div>
        `;
        })
        .join("");

      if (skills) {
        skills.innerHTML = skillContent;
      }
    } else if (tab.dataset.section === "about-me") {
      const myInfo = document.querySelector(".my-info");

      // Updated with your name, country, and address!
      const infoList = [
        {
          id: 1,
          key: "Name : ",
          value: "Muhammad Umar",
        },
        {
          id: 2,
          key: "Country : ",
          value: "Pakistan",
        },
        {
          id: 3,
          key: "Industry : ",
          value: "Software & IT",
        },
        {
          id: 4,
          key: "Experience : ",
          value: "2+ years",
        },
        {
          id: 5,
          key: "Address : ",
          value: "Shahdadpur, Sindh, Pakistan",
        },
      ];

      const infoContent = infoList
        .map((ele) => {
          return `
            <div class="info-box" key="${ele?.id}">
              <span>${ele?.key}</span>
              <span>${ele?.value}</span>
            </div>
        `;
        })
        .join("");

      if (myInfo) {
        myInfo.innerHTML = infoContent;
      }
    }
  });
});