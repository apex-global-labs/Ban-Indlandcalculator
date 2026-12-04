(() => {
  const params = new URLSearchParams(window.location.search);
  let language = params.get("lang") === "en" ? "en" : "bn";
  const content = document.querySelectorAll("[data-language-content]");
  const toggle = document.querySelector("[data-language-toggle]");
  const pages = {
    "about.html": {bn:["আমাদের সম্পর্কে | Ban-Ind Land Calculator Pro","Ban-Ind Land Calculator Pro প্রকল্পের উদ্দেশ্য, পরিসর ও সীমাবদ্ধতা জানুন।"],en:["About | Ban-Ind Land Calculator Pro","Learn about the purpose, scope, current tools and limitations of Ban-Ind Land Calculator Pro."]},
    "contact.html": {bn:["যোগাযোগ | Ban-Ind Land Calculator Pro","Ban-Ind Land Calculator Pro-তে ত্রুটি জানানো বা উন্নতির প্রস্তাব পাঠানোর উপায়।"],en:["Contact | Ban-Ind Land Calculator Pro","How to report an issue or suggest an improvement for Ban-Ind Land Calculator Pro."]},
    "privacy.html": {bn:["গোপনীয়তা নীতি | Ban-Ind Land Calculator Pro","Ban-Ind Land Calculator Pro কী তথ্য ব্যবহার করে এবং কীভাবে ব্যবহারকারীর ইনপুট পরিচালনা করে।"],en:["Privacy Policy | Ban-Ind Land Calculator Pro","Understand how Ban-Ind Land Calculator Pro currently handles calculator inputs and third-party services."]},
    "disclaimer.html": {bn:["ব্যবহারের শর্ত ও দায়মুক্তি | Ban-Ind Land Calculator Pro","জমির হিসাবের ফলাফল ব্যবহারের সীমাবদ্ধতা, নির্ভুলতা ও আইনি সতর্কতা।"],en:["Terms and Disclaimer | Ban-Ind Land Calculator Pro","Important limitations, accuracy notes and legal cautions for land calculation results."]}
  };
  const path = window.location.pathname.split("/").pop();
  const navLabels = language === "en" ? ["Home","About","Contact","Privacy","Disclaimer"] : ["হোম","আমাদের সম্পর্কে","যোগাযোগ","গোপনীয়তা","দায়মুক্তি"];
  document.querySelectorAll(".site-nav a").forEach((link,index) => { if(navLabels[index]) link.textContent = navLabels[index]; });
  content.forEach(section => { section.hidden = section.dataset.languageContent !== language; });
  document.documentElement.lang = language;
  if(pages[path]) {
    document.title = pages[path][language][0];
    const description = document.querySelector('meta[name="description"]');
    if(description) description.content = pages[path][language][1];
  }
  const tagline = document.querySelector("[data-footer-tagline]");
  if(tagline) tagline.textContent = language === "en" ? "Independent land calculation tool." : "স্বাধীন জমি-হিসাব সহায়ক টুল।";
  const homeLink = document.querySelector(".site-footer a");
  if(homeLink) homeLink.textContent = language === "en" ? "Return home" : "হোমে ফিরুন";
  if(toggle) {
    toggle.textContent = language === "bn" ? "English" : "বাংলা";
    toggle.addEventListener("click", () => {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language === "bn" ? "en" : "bn");
      window.location.href = url.toString();
    });
  }
  document.querySelectorAll('a[href^="./"]').forEach(link => {
    const href = link.getAttribute("href");
    if(!href.includes("?")) link.setAttribute("href", href + (language === "en" ? "?lang=en" : ""));
  });
})();