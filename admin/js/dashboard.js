import { db, storage } from "./firebase.js";
import { doc, setDoc, getDoc }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const docRef = doc(db, "portfolio", "main");
let selectedTheme = "default";

// ── INIT ──
document.addEventListener("DOMContentLoaded", () => {
  loadData();

  document.getElementById("saveProfile")
    ?.addEventListener("click", saveProfile);
  document.getElementById("saveAllBtn")
    ?.addEventListener("click", saveAll);
  document.getElementById("saveTheme")
    ?.addEventListener("click", saveTheme);

  // accent color live preview
  document.getElementById("accentColor")
    ?.addEventListener("input", (e) => {
      document.getElementById("accentHex").textContent = e.target.value;
    });

  // profile image preview
  document.getElementById("profileImageFile")
    ?.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const preview = document.getElementById("profilePreview");
        preview.src = ev.target.result;
        preview.classList.remove("hidden");
      };
      reader.readAsDataURL(file);
    });
});

// ── LOAD DATA ──
async function loadData() {
  const snap = await getDoc(docRef);
  if (!snap.exists()) return;
  const data = snap.data();

  // profile
  if (data.profile) {
    document.getElementById("profileName").value  = data.profile.name  || "";
    document.getElementById("profileTitle").value = data.profile.title || "";
    document.getElementById("profileBio").value   = data.profile.bio   || "";
    if (data.profile.image) {
      const p = document.getElementById("profilePreview");
      p.src = data.profile.image;
      p.classList.remove("hidden");
    }
  }

  // about
  if (data.about) document.getElementById("aboutInput").value = data.about;

  // skills
  data.skills?.forEach(s => addSkillField(s));

  // projects
  data.projects?.forEach(p => addProjectField(p));

  // experience
  data.experience?.forEach(e => addExperienceField(e));

  // certifications
  data.certifications?.forEach(c => addCertificationField(c));

  // education
  data.education?.forEach(e => addEducationField(e));

  // contact
  if (data.contact) {
    document.getElementById("contactEmail").value = data.contact.email || "";
    document.getElementById("contactPhone").value = data.contact.phone || "";
    data.contact.links?.forEach(l => addLinkField(l));
  }

  // theme
  if (data.activeTheme) selectTheme(data.activeTheme);
  if (data.accentColor) {
    document.getElementById("accentColor").value = data.accentColor;
    document.getElementById("accentHex").textContent = data.accentColor;
  }
}

// ── SAVE PROFILE ──
async function saveProfile() {
  const name  = document.getElementById("profileName").value;
  const title = document.getElementById("profileTitle").value;
  const bio   = document.getElementById("profileBio").value;
  const file  = document.getElementById("profileImageFile").files[0];

  let imageUrl = document.getElementById("profilePreview").src || "";

  if (file) {
    const storageRef = ref(storage, `profile/${Date.now()}_${file.name}`);
    await uploadBytes(storageRef, file);
    imageUrl = await getDownloadURL(storageRef);
  }

  await setDoc(docRef, {
    profile: { name, title, bio, image: imageUrl }
  }, { merge: true });

  showToast("Profile saved ✅");
}

// ── SAVE ALL ──
async function saveAll() {
  const about = document.getElementById("aboutInput").value;

  const skills = [...document.querySelectorAll(".skill-input")]
    .map(i => i.value.trim()).filter(Boolean);

  const projects = [...document.querySelectorAll(".project-item")]
    .map(item => ({
      title:       item.querySelector(".project-title").value.trim(),
      description: item.querySelector(".project-desc").value.trim(),
      tech:        item.querySelector(".project-tech").value.split(",").map(t => t.trim()).filter(Boolean),
      github:      item.querySelector(".project-github").value.trim(),
      live:        item.querySelector(".project-live").value.trim(),
      image:       item.querySelector(".project-image").value.trim(),
    })).filter(p => p.title);

  const experience = [...document.querySelectorAll(".exp-item")]
    .map(item => ({
      role:        item.querySelector(".exp-role").value.trim(),
      company:     item.querySelector(".exp-company").value.trim(),
      duration:    item.querySelector(".exp-duration").value.trim(),
      description: item.querySelector(".exp-desc").value.trim(),
    })).filter(e => e.role);

  const certifications = [...document.querySelectorAll(".cert-item")]
    .map(item => ({
      name: item.querySelector(".cert-name").value.trim(),
      link: item.querySelector(".cert-link").value.trim(),
    })).filter(c => c.name);

  const education = [...document.querySelectorAll(".edu-item")]
    .map(item => ({
      degree:      item.querySelector(".edu-degree").value.trim(),
      institution: item.querySelector(".edu-inst").value.trim(),
      year:        item.querySelector(".edu-year").value.trim(),
    })).filter(e => e.degree);

  const contact = {
    email: document.getElementById("contactEmail").value,
    phone: document.getElementById("contactPhone").value,
    links: [...document.querySelectorAll(".link-input")]
      .map(i => i.value.trim()).filter(Boolean),
  };

  await setDoc(docRef, {
    about, skills, projects, experience,
    certifications, education, contact
  }, { merge: true });

  showToast("All changes saved ✅");
}

// ── SAVE THEME ──
async function saveTheme() {
  const accentColor = document.getElementById("accentColor").value;
  await setDoc(docRef, {
    activeTheme: selectedTheme,
    accentColor
  }, { merge: true });
  showToast("Theme saved 🎨");
}

// ── THEME SELECT ──
window.selectTheme = function(theme) {
  selectedTheme = theme;
  document.querySelectorAll(".theme-card").forEach(card => {
    card.classList.remove("border-blue-500");
    card.classList.add("border-gray-200");
  });
  const selected = document.getElementById(`theme-${theme}`);
  if (selected) {
    selected.classList.add("border-blue-500");
    selected.classList.remove("border-gray-200");
  }
};

// ── DYNAMIC FIELDS ──
window.addSkillField = function(value = "") {
  document.getElementById("skillsContainer").insertAdjacentHTML("beforeend", `
    <div class="flex gap-2 items-center">
      <input class="skill-input flex-1 card-input" value="${value}" placeholder="e.g. React" />
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

window.addProjectField = function(p = {}) {
  document.getElementById("projectsContainer").insertAdjacentHTML("beforeend", `
    <div class="project-item border border-gray-200 rounded-xl p-4 space-y-2">
      <input class="project-title card-input" placeholder="Project Title"        value="${p.title       || ""}" />
      <textarea class="project-desc card-input resize-none" rows="2" placeholder="Description">${p.description || ""}</textarea>
      <input class="project-tech card-input"   placeholder="Tech (comma separated)" value="${p.tech?.join(", ") || ""}" />
      <input class="project-github card-input" placeholder="GitHub URL"          value="${p.github      || ""}" />
      <input class="project-live card-input"   placeholder="Live URL"            value="${p.live        || ""}" />
      <input class="project-image card-input"  placeholder="Image URL"           value="${p.image       || ""}" />
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

window.addExperienceField = function(e = {}) {
  document.getElementById("experienceContainer").insertAdjacentHTML("beforeend", `
    <div class="exp-item border border-gray-200 rounded-xl p-4 space-y-2">
      <input class="exp-role card-input"     placeholder="Role/Title"   value="${e.role        || ""}" />
      <input class="exp-company card-input"  placeholder="Company"      value="${e.company     || ""}" />
      <input class="exp-duration card-input" placeholder="Duration e.g. Jan 2022 - Present" value="${e.duration || ""}" />
      <textarea class="exp-desc card-input resize-none" rows="3" placeholder="Description (one bullet per line)">${e.description || ""}</textarea>
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

window.addCertificationField = function(c = {}) {
  document.getElementById("certificationsContainer").insertAdjacentHTML("beforeend", `
    <div class="cert-item border border-gray-200 rounded-xl p-4 space-y-2">
      <input class="cert-name card-input" placeholder="Certification Name" value="${c.name || ""}" />
      <input class="cert-link card-input" placeholder="Certificate URL"    value="${c.link || ""}" />
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

window.addEducationField = function(e = {}) {
  document.getElementById("educationContainer").insertAdjacentHTML("beforeend", `
    <div class="edu-item border border-gray-200 rounded-xl p-4 space-y-2">
      <input class="edu-degree card-input" placeholder="Degree"      value="${e.degree      || ""}" />
      <input class="edu-inst card-input"   placeholder="Institution" value="${e.institution || ""}" />
      <input class="edu-year card-input"   placeholder="Year e.g. 2019 - 2023" value="${e.year || ""}" />
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

window.addLinkField = function(value = "") {
  document.getElementById("linksContainer").insertAdjacentHTML("beforeend", `
    <div class="flex gap-2 items-center">
      <input class="link-input flex-1 card-input" value="${value}" placeholder="https://github.com/yourprofile" />
      <button onclick="this.parentElement.remove()" class="remove-btn">Remove</button>
    </div>
  `);
};

// ── TOAST ──
function showToast(msg) {
  const toast = document.createElement("div");
  toast.textContent = msg;
  toast.className = "fixed bottom-6 right-6 bg-gray-900 text-white text-sm px-5 py-3 rounded-xl shadow-lg z-50 transition-opacity";
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity = "0"; setTimeout(() => toast.remove(), 300); }, 2500);
}