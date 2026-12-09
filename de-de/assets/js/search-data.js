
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
      },{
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
