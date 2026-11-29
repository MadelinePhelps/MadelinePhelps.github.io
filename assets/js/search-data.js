// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-mentoring",
          title: "Mentoring",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/mentoring/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Publications and conference proceedings.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "projects-composite-layups",
          title: 'Composite Layups',
          description: "2022–2025 | Various | Team Projects",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Composites/";
            },},{id: "projects-lab-projects",
          title: 'Lab Projects',
          description: "2021–2025 | UCSD Lab Courses | Teams of 2-4",
          section: "Projects",handler: () => {
              window.location.href = "/projects/LabProjects/";
            },},{id: "projects-nasa-jpl-mars-smallsat-concepts",
          title: 'NASA JPL: Mars SmallSat Concepts',
          description: "2024 | NASA JPL | Advanced Design Engineering Intern | Individual with mentorship",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MarsSmallSatConcepts/";
            },},{id: "projects-nasa-jpl-multi-payload-mission-design-tools",
          title: 'NASA JPL: Multi-Payload Mission Design Tools',
          description: "2025 | NASA JPL | Advanced Design Engineering Intern | Intern Team of 3",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Multi-PayloadMissionDesignTools/";
            },},{id: "projects-nacelle-component-prototyping",
          title: 'Nacelle Component Prototyping',
          description: "2023 | Collins Aerospace | Research and Technology Intern | Intern Team of 3",
          section: "Projects",handler: () => {
              window.location.href = "/projects/NacelleComponentPrototyping/";
            },},{id: "projects-custom-random-positioning-machine",
          title: 'Custom Random Positioning Machine',
          description: "2025–2026 | ANTA Biotech | Lead Engineer | Interdisciplinary Team of 5",
          section: "Projects",handler: () => {
              window.location.href = "/projects/RPM/";
            },},{id: "projects-rocket-recovery-system",
          title: 'Rocket Recovery System',
          description: "2022–2026 | SEDS UCSD | Lead Recovery Engineer | Team of 4",
          section: "Projects",handler: () => {
              window.location.href = "/projects/RocketRecoverySystem/";
            },},{id: "projects-statistical-orbit-determination",
          title: 'Statistical Orbit Determination',
          description: "2024 | UCSD Course Project | Individual",
          section: "Projects",handler: () => {
              window.location.href = "/projects/StatisticalOrbitDetermination/";
            },},{id: "projects-titan-wig-glider",
          title: 'Titan WIG Glider',
          description: "2025 | UCSD Senior Capstone Project | Engineer | Team of 3",
          section: "Projects",handler: () => {
              window.location.href = "/projects/TitanWIGGlider/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
