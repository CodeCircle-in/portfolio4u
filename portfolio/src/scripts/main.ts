import { db } from "../lib/firebase";
import { doc, getDoc } from "firebase/firestore";

declare global {
  interface Window {
    toggleDropdown: (id: string) => void;
  }
}

async function loadPortfolio() {

  // Show skeleton while loading
  document.getElementById("app")!.innerHTML = `
    <div class="min-h-screen p-8 sm:p-12 md:p-24 animate-pulse">
      <div class="h-8 bg-gray-200 rounded w-32 mb-6"></div>
      <div class="h-20 bg-gray-200 rounded w-3/4 mb-4"></div>
      <div class="h-6 bg-gray-100 rounded w-1/2 mb-4"></div>
      <div class="h-6 bg-gray-100 rounded w-2/3"></div>
    </div>
  `;

  // Cache check
  const cached = localStorage.getItem("portfolio_data");
  const cacheTime = localStorage.getItem("portfolio_cache_time");
  const CACHE_DURATION = 5 * 60 * 1000;

  let data: any = {};

  if (cached && cacheTime && Date.now() - parseInt(cacheTime) < CACHE_DURATION) {
    data = JSON.parse(cached);
  } else {
    const snap = await getDoc(doc(db, "portfolio", "main"));
    data = snap.exists() ? snap.data() : {};
    localStorage.setItem("portfolio_data", JSON.stringify(data));
    localStorage.setItem("portfolio_cache_time", Date.now().toString());
  }

  const profile        = data.profile        || {};
  const projects       = data.projects       || [];
  const experience     = data.experience     || [];
  const education      = data.education      || [];
  const certifications = data.certifications || [];
  const skills         = data.skills         || [];
  const contact        = data.contact        || {};
  const about          = data.about          || "";
  const accent         = data.accentColor    || "#1d4ed8";

  document.title = `${profile.name || "Portfolio"} - ${profile.title || ""}`;

  document.getElementById("app")!.innerHTML = `

    <!-- HEADER -->
    <header id="header" class="fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300">
      <nav class="max-w-7xl mx-auto px-8 py-4">
        <ul class="flex items-center gap-8 justify-center">
          <li><a href="#about" class="text-gray-700 hover:text-black transition-colors font-medium">About</a></li>
          ${projects.length ? `<li><a href="#projects" class="text-gray-700 hover:text-black transition-colors font-medium">Projects</a></li>` : ""}
          ${experience.length ? `<li><a href="#experience" class="text-gray-700 hover:text-black transition-colors font-medium">Experience</a></li>` : ""}
          ${certifications.length ? `<li><a href="#certifications" class="text-gray-700 hover:text-black transition-colors font-medium">Certifications</a></li>` : ""}
          ${education.length ? `<li><a href="#education" class="text-gray-700 hover:text-black transition-colors font-medium">Education</a></li>` : ""}
        </ul>
      </nav>
    </header>

    <!-- HERO -->
    <div id="hero" class="relative isolate overflow-hidden bg-white py-24 md:h-screen" style="--accent-color: ${accent}">
      <div class="absolute inset-0 -z-10" style="background: radial-gradient(ellipse 800px 1200px at 0% 0%, ${accent}40 0%, ${accent}25 20%, ${accent}10 40%, rgba(255,255,255,0.3) 70%, rgba(255,255,255,0.8) 90%, white 100%)"></div>
      <svg aria-hidden="true" class="absolute inset-0 -z-10 size-full stroke-gray-200" style="-webkit-mask-image: radial-gradient(100% 100% at top right, white, transparent); mask-image: radial-gradient(100% 100% at top right, white, transparent);">
        <defs>
          <pattern x="50%" y="-1" id="grid-pat" width="200" height="200" patternUnits="userSpaceOnUse">
            <path d="M.5 200V.5H200" fill="none"></path>
          </pattern>
          <pattern id="sym-pat" x="0" y="0" width="400" height="400" patternUnits="userSpaceOnUse">
            <text x="50"  y="50"  fill="${accent}" font-family="monospace" font-size="24" opacity="0.2" transform="rotate(-15,50,50)">&lt;/&gt;</text>
            <text x="150" y="100" fill="${accent}" font-family="monospace" font-size="20" opacity="0.2" transform="rotate(10,150,100)">{}</text>
            <text x="250" y="80"  fill="${accent}" font-family="monospace" font-size="18" opacity="0.2" transform="rotate(-5,250,80)">=&gt;</text>
            <text x="100" y="200" fill="${accent}" font-family="monospace" font-size="22" opacity="0.2" transform="rotate(15,100,200)">[]</text>
            <text x="300" y="180" fill="${accent}" font-family="monospace" font-size="20" opacity="0.2" transform="rotate(-10,300,180)">&lt;&gt;</text>
            <text x="200" y="250" fill="${accent}" font-family="monospace" font-size="24" opacity="0.2" transform="rotate(5,200,250)">()</text>
            <text x="50"  y="320" fill="${accent}" font-family="monospace" font-size="18" opacity="0.2" transform="rotate(-8,50,320)">::</text>
            <text x="350" y="300" fill="${accent}" font-family="monospace" font-size="22" opacity="0.2" transform="rotate(12,350,300)">==</text>
            <text x="150" y="350" fill="${accent}" font-family="monospace" font-size="20" opacity="0.2" transform="rotate(-15,150,350)">++</text>
            <text x="250" y="370" fill="${accent}" font-family="monospace" font-size="24" opacity="0.2" transform="rotate(8,250,370)">;</text>
          </pattern>
        </defs>
        <rect fill="url(#sym-pat)" width="100%" height="100%"/>
        <rect fill="url(#grid-pat)" width="100%" height="100%" stroke-width="0"/>
      </svg>
      <div class="h-full mx-auto p-8 sm:p-12 md:p-24 flex items-center">
        <div>
          <h2 class="text-xl sm:text-2xl md:text-5xl font-bold tracking-tight text-gray-700 animate-fade-in">Hello! 👋</h2>
          <h1 class="mt-6 sm:mt-8 md:mt-10 text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tight text-gray-800 animate-fade-in animation-delay-200">
            I'm <span style="color:${accent}">${profile.name || "Your Name"}</span>
          </h1>
          ${profile.bio ? `
          <p class="mt-4 sm:mt-6 md:mt-8 text-base sm:text-lg md:text-xl font-medium text-gray-600 animate-fade-in animation-delay-400 max-w-2xl">
            ${profile.bio}
          </p>` : ""}
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 p-8 sm:p-12 md:p-24 flex gap-x-6 md:gap-x-8 text-gray-700 animate-fade-in animation-delay-600">
        ${contact.email ? `
          <a href="mailto:${contact.email}" class="transition-colors duration-300 hover:text-[var(--accent-color)]">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-7 w-7 md:h-8 md:w-8">
              <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"/><path d="M3 7l9 6l9 -6"/>
            </svg>
          </a>` : ""}
        ${(contact.links || []).map((l: string) => `
          <a href="${l}" target="_blank" rel="noopener noreferrer" class="transition-colors duration-300 hover:text-[var(--accent-color)]">
            ${getSocialIcon(l)}
          </a>`).join("")}
      </div>
    </div>

    <!-- ABOUT -->
    <section id="about" class="p-8 sm:p-12 md:p-16 lg:p-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 break-words">About Me</h2>
          <div class="w-[75px] h-[5px] mt-2 rounded-full" style="background-color:${accent}"></div>
        </div>
        <div class="lg:col-span-7 space-y-8 reveal">
          <p class="text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-600">${about || "Add your bio from the admin panel."}</p>
          ${skills.length ? `
            <div class="pt-4 flex flex-wrap gap-3">
              ${skills.map((s: string) => `
                <span class="px-4 py-2 bg-gray-100 text-gray-800 rounded-full text-base md:text-lg font-medium hover:bg-gray-200 transition-colors">
                  ${s}
                </span>`).join("")}
            </div>` : ""}
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    ${projects.length ? `
    <section id="projects" class="p-8 sm:p-12 md:p-16 lg:p-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 break-words">Projects</h2>
          <div class="w-[75px] h-[5px] mt-2 rounded-full" style="background-color:${accent}"></div>
        </div>
        <div class="lg:col-span-7">
          <div class="space-y-8">
            ${projects.map((p: any, i: number) => `
              <div class="group relative reveal">
                <div class="relative p-6 md:p-8 bg-gray-50 rounded-2xl border border-gray-200 transition-all duration-300 hover:bg-white hover:shadow-xl hover:border-gray-300 hover:-translate-y-1">

                  <!-- Arrow button + dropdown -->
                  <div class="absolute top-6 right-6 md:top-8 md:right-8">
                    <button
                      onclick="toggleDropdown('dropdown-${i}')"
                      class="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center bg-gray-900 rounded-full text-white transition-all duration-300 hover:bg-gray-700">
                      <svg class="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7M17 7H7M17 7V17"/>
                      </svg>
                    </button>
                    <div id="dropdown-${i}" class="hidden absolute right-0 top-14 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-10 min-w-[150px]">
                      ${p.github ? `
                        <a href="${p.github}" target="_blank" rel="noopener noreferrer"
                          class="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors border-b border-gray-100">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 flex-shrink-0">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                            <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"/>
                          </svg>
                          GitHub
                        </a>` : ""}
                      ${p.live ? `
                        <a href="${p.live}" target="_blank" rel="noopener noreferrer"
                          class="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 flex-shrink-0">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                            <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/>
                            <path d="M11 13l9 -9"/>
                            <path d="M15 4h5v5"/>
                          </svg>
                          Live Demo
                        </a>` : ""}
                    </div>
                  </div>

                  <div class="space-y-4">
                    <div>
                      <span class="text-sm font-mono" style="color:${accent}">0${i+1}</span>
                      <h3 class="text-xl sm:text-2xl font-bold text-gray-900 mt-1">${p.title}</h3>
                    </div>
                    <p class="text-base sm:text-lg text-gray-600 leading-relaxed pr-14">${p.description || ""}</p>
                    ${p.tech?.length ? `
                      <div class="flex flex-wrap gap-2 pt-2">
                        ${p.tech.map((t: string) => `
                          <span class="px-3 py-1.5 bg-gray-900 text-white rounded-lg text-xs sm:text-sm font-medium">
                            ${t}
                          </span>`).join("")}
                      </div>` : ""}
                  </div>
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <!-- EXPERIENCE -->
    ${experience.length ? `
    <section id="experience" class="p-8 sm:p-12 md:p-16 lg:p-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 break-words">Experience</h2>
          <div class="w-[75px] h-[5px] mt-2 rounded-full" style="background-color:${accent}"></div>
        </div>
        <div class="lg:col-span-7">
          <div class="relative">
            ${experience.map((e: any, i: number) => `
              <div class="relative mb-12 last:mb-0 reveal">
                <div class="absolute left-1/2 -top-2 w-4 h-4 rounded-full -translate-x-1/2 z-20" style="background-color:${accent}; border: 2px solid ${accent}"></div>
                ${i < experience.length - 1 ? `<div class="absolute left-1/2 bottom-0 w-0.5 h-12 bg-gray-300 -translate-x-1/2 translate-y-full z-10"></div>` : ""}
                <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-5 md:p-6 hover:shadow-md transition-shadow">
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 class="text-lg sm:text-xl font-semibold text-gray-900">${e.role}</h3>
                      <p class="text-base sm:text-lg" style="color:${accent}">${e.company}</p>
                    </div>
                    <span class="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-0">${e.duration}</span>
                  </div>
                  ${e.description ? `
                    <ul class="space-y-2">
                      ${e.description.split("\n").filter((b: string) => b.trim()).map((b: string) => `
                        <li class="flex items-start gap-3">
                          <span class="inline-block w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0"></span>
                          <span class="text-sm sm:text-base text-gray-600">${b.trim()}</span>
                        </li>`).join("")}
                    </ul>` : ""}
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <!-- CERTIFICATIONS -->
    ${certifications.length ? `
    <section id="certifications" class="p-8 sm:p-12 md:p-16 lg:p-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 break-words">Certifications</h2>
          <div class="w-[75px] h-[5px] mt-2 rounded-full" style="background-color:${accent}"></div>
        </div>
        <div class="lg:col-span-7">
          <div class="space-y-8">
            ${certifications.map((c: any) => `
              <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-5 md:p-6 hover:shadow-md transition-shadow reveal">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h3 class="text-lg sm:text-xl font-semibold text-gray-900">${c.name}</h3>
                  ${c.link ? `
                    <a href="${c.link}" target="_blank" rel="noopener noreferrer"
                      class="text-sm font-medium mt-2 sm:mt-0 hover:underline transition-colors"
                      style="color:${accent}">
                      View Certificate →
                    </a>` : ""}
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <!-- EDUCATION -->
    ${education.length ? `
    <section id="education" class="p-8 sm:p-12 md:p-16 lg:p-24">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div class="lg:col-span-5 reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 break-words">Education</h2>
          <div class="w-[75px] h-[5px] mt-2 rounded-full" style="background-color:${accent}"></div>
        </div>
        <div class="lg:col-span-7">
          <div class="space-y-8">
            ${education.map((e: any) => `
              <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-5 md:p-6 hover:shadow-md transition-shadow reveal">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 class="text-lg sm:text-xl font-semibold text-gray-900">${e.degree}</h3>
                    <p class="text-base sm:text-lg" style="color:${accent}">${e.institution}</p>
                  </div>
                  <span class="text-xs sm:text-sm text-gray-500 mt-2 sm:mt-0">${e.year}</span>
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>
    </section>` : ""}

    <!-- FOOTER -->
    <footer class="relative bg-gray-50 border-t border-gray-200" style="--accent-color:${accent}">
      <div class="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div class="flex flex-col gap-3">
            <h3 class="text-2xl font-bold text-gray-800">${profile.name || "Your Name"}</h3>
            <p class="text-base text-gray-600">${profile.title || ""}</p>
            <div class="flex gap-x-5">
              ${contact.email ? `
                <a href="mailto:${contact.email}" class="text-gray-600 hover:text-[var(--accent-color)] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"/><path d="M3 7l9 6l9 -6"/>
                  </svg>
                </a>` : ""}
              ${(contact.links || []).map((l: string) => `
                <a href="${l}" target="_blank" rel="noopener noreferrer" class="text-gray-600 hover:text-[var(--accent-color)] transition-colors">
                  ${getSocialIcon(l)}
                </a>`).join("")}
            </div>
          </div>
          <div class="hidden md:flex flex-col items-end gap-4">
            <nav class="flex gap-x-8">
              <a href="#about" class="text-sm text-gray-600 hover:text-gray-800 transition-colors">About</a>
              ${projects.length ? `<a href="#projects" class="text-sm text-gray-600 hover:text-gray-800 transition-colors">Projects</a>` : ""}
              ${experience.length ? `<a href="#experience" class="text-sm text-gray-600 hover:text-gray-800 transition-colors">Experience</a>` : ""}
              ${certifications.length ? `<a href="#certifications" class="text-sm text-gray-600 hover:text-gray-800 transition-colors">Certifications</a>` : ""}
              ${education.length ? `<a href="#education" class="text-sm text-gray-600 hover:text-gray-800 transition-colors">Education</a>` : ""}
            </nav>
            <p class="text-sm text-gray-500">© ${new Date().getFullYear()} ${profile.name || "Portfolio"}. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  `;

  // Header scroll blur
  window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 100) {
      header?.classList.add("bg-white/80", "backdrop-blur-sm");
    } else {
      header?.classList.remove("bg-white/80", "backdrop-blur-sm");
    }
  });

  // Scroll reveal
  document.querySelectorAll(".reveal").forEach(el => {
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { el.classList.add("on"); o.unobserve(el); }
    }, { threshold: 0.08 }).observe(el);
  });

  // Dropdown toggle
  window.toggleDropdown = function(id: string) {
    const dropdown = document.getElementById(id);
    document.querySelectorAll('[id^="dropdown-"]').forEach(d => {
      if (d.id !== id) d.classList.add("hidden");
    });
    dropdown?.classList.toggle("hidden");
  };

  // Close dropdown on outside click
  document.addEventListener("click", (e: Event) => {
    const target = e.target as HTMLElement;
    if (!target.closest('[id^="dropdown-"]') && !target.closest('button')) {
      document.querySelectorAll('[id^="dropdown-"]').forEach(d => d.classList.add("hidden"));
    }
  });
}

function getSocialIcon(url: string) {
  const u = (url || "").toLowerCase();
  const cls = 'class="h-6 w-6 md:h-7 md:w-7"';

  if (u.includes("github"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"/></svg>`;
  if (u.includes("linkedin"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 11v5"/><path d="M8 8v.01"/><path d="M12 16v-5"/><path d="M16 16v-3a2 2 0 1 0 -4 0"/><path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z"/></svg>`;
  if (u.includes("twitter") || u.includes("x.com"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>`;
  if (u.includes("instagram"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M16.5 7.5l0 .01"/></svg>`;
  if (u.includes("leetcode"))
    return `<svg viewBox="0 0 24 24" fill="currentColor" ${cls}><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>`;
  if (u.includes("youtube"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8z"/><path d="M10 9l5 3l-5 3z"/></svg>`;
  if (u.includes("dribbble"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 3.6c5 6 7 10.5 7.5 16.2"/><path d="M6.4 19c3.5 -3.5 6 -6.5 14.5 -6.4"/><path d="M3.1 10.75c5 0 9.814 -.38 14.4 -3"/></svg>`;
  if (u.includes("medium"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M8 9h1l3 3l3 -3h1"/><path d="M8 15l2 0"/><path d="M14 15l2 0"/><path d="M9 9l0 6"/><path d="M15 9l0 6"/></svg>`;
  if (u.includes("gitlab"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 14l-9 7l-9 -7l3 -11l3 7h6l3 -7z"/></svg>`;
  if (u.includes("stackoverflow"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-1"/><path d="M8 16h8"/><path d="M8.322 12.582l7.956 .836"/><path d="M8.787 9.168l7.826 1.664"/><path d="M10.096 5.764l7.608 2.472"/></svg>`;
  if (u.includes("kaggle"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 21l4.5 -4.5l-4.5 -4.5"/><path d="M3 3l18 18"/><path d="M11.5 16.5l4.5 4.5"/></svg>`;
  if (u.includes("hackerrank"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M14 4l-4 16"/></svg>`;
  if (u.includes("codechef") || u.includes("codeforces") || u.includes("geeksforgeeks") || u.includes("gfg"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M14 4l-4 16"/></svg>`;
  if (u.includes("figma"))
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 12a3 3 0 1 0 -6 0a3 3 0 0 0 6 0z"/><path d="M6 3a3 3 0 0 0 0 6h3a3 3 0 0 0 0 -6z"/><path d="M12 3a3 3 0 0 1 0 6"/><path d="M6 15a3 3 0 1 0 6 0v-3h-3a3 3 0 0 0 -3 3z"/></svg>`;

  // default — generic link icon for anything else
  return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${cls}><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 14a3.5 3.5 0 0 0 5 0l4 -4a3.5 3.5 0 0 0 -5 -5l-1.5 1.5"/><path d="M14 10a3.5 3.5 0 0 0 -5 0l-4 4a3.5 3.5 0 0 0 5 5l1.5 -1.5"/></svg>`;
}

loadPortfolio();