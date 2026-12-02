
const currentUrl = window.location.href;
const siteUrl = "https://valerian-thielicke-witt.de";
let updatedUrl = currentUrl.replace("https://valerian-thielicke-witt.de", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("de-de".length > 0) {
  updatedUrl = updatedUrl.replace("/de-de", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-über-mich",
    title: "Über mich",
    section: "Navigationsmenü",
    handler: () => {
      window.location.href = "/de-de/";
    },
  },{id: "nav-publikationen",
          title: "Publikationen",
          description: "Publikationen in umgekehrt chronologischer Reihenfolge. Über „DOI“ gelangen Sie zur Verlagsversion; Open-Access-Titel sind gekennzeichnet.",
          section: "Navigationsmenü",
          handler: () => {
            window.location.href = "/de-de/publications/";
          },
        },{id: "nav-lebenslauf",
          title: "Lebenslauf",
          description: "Akademischer Lebenslauf von Dr. Valerian Thielicke-Witt. Die Publikationen finden Sie auf der Seite „Publikationen“.",
          section: "Navigationsmenü",
          handler: () => {
            window.location.href = "/de-de/cv/";
          },
        },{id: "nav-lehre",
          title: "Lehre",
          description: "Lehrveranstaltungen in Politischer Theorie und Ideengeschichte an der Universität Rostock seit 2019.",
          section: "Navigationsmenü",
          handler: () => {
            window.location.href = "/de-de/teaching/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Beiträge",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Beiträge",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "",handler: () => {
              window.location.href = "/de-de/books/the_godfather/";
            },},{id: "news-um-anúncio-simples-em-uma-linha",
          title: 'Um anúncio simples em uma linha.',
          description: "",
          section: "Neuigkeiten",},{id: "news-um-anúncio-longo-com-detalhes",
          title: 'Um anúncio longo com detalhes',
          description: "",
          section: "Neuigkeiten",handler: () => {
              window.location.href = "/de-de/news/announcement_2/";
            },},{id: "news-um-anúncio-simples-em-uma-linha-com-markdown-emoji-sparkles-smile",
          title: 'Um anúncio simples em uma linha com Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "Neuigkeiten",},{id: "projects-projeto-1",
          title: 'projeto 1',
          description: "com imagem de fundo",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/1_project/";
            },},{id: "projects-projeto-2",
          title: 'projeto 2',
          description: "um projeto com imagem de fundo e comentários do giscus",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/2_project/";
            },},{id: "projects-projeto-3-com-um-nome-bem-longo",
          title: 'projeto 3 com um nome bem longo',
          description: "um projeto que redireciona pra outro website",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/3_project/";
            },},{id: "projects-projeto-4",
          title: 'projeto 4',
          description: "outro sem imagem",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/4_project/";
            },},{id: "projects-projeto-5",
          title: 'projeto 5',
          description: "um projeto com imagem de fundo",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/5_project/";
            },},{id: "projects-projeto-6",
          title: 'projeto 6',
          description: "um projeto sem imagem",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projekte",handler: () => {
              window.location.href = "/de-de/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'E-Mail senden',
        section: 'Profile',
        handler: () => {
          window.open("mailto:%76%61%6C%65%72%69%61%6E.%74%68%69%65%6C%69%63%6B%65-%77%69%74%74@%75%6E%69-%72%6F%73%74%6F%63%6B.%64%65", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Profile',
        handler: () => {
          window.open("https://orcid.org/0000-0001-5080-1752", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Profile',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=w5i3KWQAAAAJ", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Profile',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Valerian-Thielicke-Witt/", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Profile',
        handler: () => {
          window.open("https://www.linkedin.com/in/valerian-thielicke-witt", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Profile',
        handler: () => {
          window.open("https://www.ipv.uni-rostock.de/lehrstuehle-und-personal/politische-theorie-und-ideengeschichte/mitarbeiterinnen/valerian-thielicke-ma/", "_blank");
        },
      },{
          id: 'lang-en-us',
          title: 'en-us',
          section: 'Sprachen',
          handler: () => {
            window.location.href = "" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Helles Design',
      description: 'Website auf helles Design umstellen',
      section: 'Design',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Dunkles Design',
      description: 'Website auf dunkles Design umstellen',
      section: 'Design',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Systemdesign verwenden',
      description: 'Design der Systemeinstellung übernehmen',
      section: 'Design',
      handler: () => {
        setThemeSetting("system");
      },
    },];
