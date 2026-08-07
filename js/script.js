// handle mobile sidebar open/close and some tiny UI behaviors
(function () {
  const sidebar = document.getElementById('sidebar');
  const mobileOpenBtns = document.querySelectorAll('#mobile-open');
  const mobileCloseBtns = document.querySelectorAll('#mobile-close');

  function openSidebar() {
    sidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebar() {
    sidebar.classList.remove('open');
    document.body.style.overflow = '';
  }

  mobileOpenBtns.forEach(b => b.addEventListener('click', openSidebar));
  mobileCloseBtns.forEach(b => b.addEventListener('click', closeSidebar));

  // close when clicking outside on small screens
  document.addEventListener('click', (e) => {
    const isSmall = window.innerWidth <= 900;
    if (!isSmall) return;
    if (sidebar.classList.contains('open')) {
      const inside = sidebar.contains(e.target);
      const openBtn = Array.from(mobileOpenBtns).some(x => x.contains(e.target));
      if (!inside && !openBtn) closeSidebar();
    }
  });

  // set years in footers
  const year = new Date().getFullYear();
  ['year','year2','year3','year4'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = year;
  });

  // Minimal focus for search: expand on small screens when focused
  const searchInputs = document.querySelectorAll('.search');
  searchInputs.forEach(input => {
    input.addEventListener('focus', () => {
      if (window.innerWidth < 700) input.parentNode.style.boxShadow = '0 10px 30px rgba(15,23,42,0.12)';
    });
    input.addEventListener('blur', () => {
      input.parentNode.style.boxShadow = '';
    });
  });

  // Basic keyboard shortcut: "/" to focus search
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      const primary = document.querySelector('.search');
      if (primary) primary.focus();
    }
  });

  // Keep active menu item in sync (basic)
  (function setActiveFromPath(){
    const path = location.pathname.split('/').pop();
    const items = document.querySelectorAll('.menu-item');
    items.forEach(it => {
      it.classList.remove('active');
      if (path === '' && it.getAttribute('href').endsWith('index.html')) it.classList.add('active');
      if (path && it.getAttribute('href').endsWith(path)) it.classList.add('active');
    });
  })();
})();

/* === STUDENT DASHBOARD JS === */

document.addEventListener("DOMContentLoaded", () => {

  // --- AUTO YEAR IN FOOTER ---
  const yearSpan = document.querySelector("#year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- OPTIONAL: Personalized Welcome Message ---
  const welcomeName = document.querySelector(".welcome-name");
  if (welcomeName) {
    const hour = new Date().getHours();
    let greeting = "Hello";

    if (hour < 12) greeting = "Good morning";
    else if (hour < 18) greeting = "Good afternoon";
    else greeting = "Good evening";

    welcomeName.textContent = `${greeting}, ${welcomeName.textContent.trim()}!`;
  }
});

// Modal Logic - works for all modals dynamically
document.addEventListener('DOMContentLoaded', () => {
  const modals = document.querySelectorAll('.modal');

  // Open modal when button has data-modal attribute
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-modal');
      const modal = document.getElementById(target);
      if (modal) modal.classList.add('active');
    });
  });

  // Close modal when clicking on data-close or background
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-close');
      document.getElementById(target)?.classList.remove('active');
    });
  });

  modals.forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.classList.remove('active');
    });
  });

  // Form submit simulation
  const submitForm = document.getElementById('submitForm');
  submitForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('✅ Assignment submitted successfully!');
    document.getElementById('submitModal').classList.remove('active');
  });
});

// Animate performance bar fill
document.addEventListener('DOMContentLoaded', () => {
  const fillBar = document.querySelector('.performance-bar .fill');
  if (fillBar) {
    fillBar.style.width = '0';
    setTimeout(() => {
      fillBar.style.transition = 'width 1s ease-in-out';
      fillBar.style.width = '83%';
    }, 300);
  }
});

// ===== STUDY MATERIALS PAGE =====
const materials = [
  {
    title: "Algebra Notes - Week 2",
    subject: "Mathematics",
    teacher: "Mr. Adewale",
    date: "Oct 5, 2025",
    type: "PDF",
    link: "images/SOPHIX TOWER.png"
  },
  {
    title: "English Literature (Prose)",
    subject: "English",
    teacher: "Mrs. Adams",
    date: "Oct 8, 2025",
    type: "PDF",
    link: "#"
  },
  {
    title: "Photosynthesis Diagram",
    subject: "Biology",
    teacher: "Mr. Chukwu",
    date: "Oct 10, 2025",
    type: "Image",
    link: "#"
  },
  {
    title: "Introduction to Chemistry",
    subject: "Chemistry",
    teacher: "Mrs. Kemi",
    date: "Oct 15, 2025",
    type: "Video",
    link: "#"
  }
];

// Function to render study materials
function renderMaterials(filterText = "", filterSubject = "") {
  const grid = document.getElementById("materialsGrid");
  grid.innerHTML = "";

  const filtered = materials.filter(mat => {
    const matchText = mat.title.toLowerCase().includes(filterText.toLowerCase());
    const matchSubject = filterSubject ? mat.subject === filterSubject : true;
    return matchText && matchSubject;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="text-align:center; color:#666;">No materials found.</p>`;
    return;
  }

  filtered.forEach(mat => {
    const card = document.createElement("div");
    card.className = "material-card";
    card.innerHTML = `
      <div class="material-header">
        <h3>${mat.title}</h3>
        <span class="material-subject">${mat.subject}</span>
      </div>
      <div class="material-info">
        <p><strong>Teacher:</strong> ${mat.teacher}</p>
        <p><strong>Date:</strong> ${mat.date}</p>
        <p><strong>Type:</strong> ${mat.type}</p>
      </div>
      <div class="material-actions">
        <button onclick="openPreview('${mat.title}', '${mat.type}', '${mat.link}')">Preview</button>
        <button class="btn btn-pink" onclick="openReportModal('${mat.title}')">Report Issue</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Search and filter listeners
document.getElementById("searchInput")?.addEventListener("input", e => {
  renderMaterials(e.target.value, document.getElementById("subjectFilter").value);
});

document.getElementById("subjectFilter")?.addEventListener("change", e => {
  renderMaterials(document.getElementById("searchInput").value, e.target.value);
});

// Initialize
renderMaterials();

// ===== MODAL PREVIEW FUNCTIONS =====
const modal = document.getElementById("previewModal");
const previewTitle = document.getElementById("previewTitle");
const previewBody = document.getElementById("previewBody");
const downloadBtn = document.getElementById("downloadBtn");
const closePreview = document.getElementById("closePreview");
const closeBtn = document.getElementById("closeBtn");

// Open modal preview
function openPreview(title, type, link) {
  previewTitle.textContent = title;
  previewBody.innerHTML = "";

  let content;

  if (type === "PDF") {
    content = `<iframe src="${link}" title="${title}"></iframe>`;
  } else if (type === "Video") {
    content = `<video controls src="${link}"></video>`;
  } else if (type === "Image") {
    content = `<img src="${link}" alt="${title}">`;
  } else {
    content = `<p style="text-align:center; padding:20px;">Preview not available for this type.</p>`;
  }

  previewBody.innerHTML = content;
  downloadBtn.onclick = () => window.open(link, "_blank");

  modal.classList.add("active");
}

// Close modal
[closePreview, closeBtn, modal].forEach(el => {
  el.addEventListener("click", e => {
    if (e.target === modal || e.target === closeBtn || e.target === closePreview) {
      modal.classList.remove("active");
    }
  });
});

// ===== REPORT ISSUE MODAL =====
const reportModal = document.getElementById("reportModal");
const closeReport = document.getElementById("closeReport");
const cancelReport = document.getElementById("cancelReport");
const reportTitleField = document.getElementById("reportMaterialTitle");
const reportForm = document.getElementById("reportForm");

// Open Report Modal
function openReportModal(title) {
  reportTitleField.value = title;
  document.getElementById("reportDescription").value = "";
  reportModal.classList.add("active");
}

// Close Report Modal
[closeReport, cancelReport, reportModal].forEach(el => {
  el.addEventListener("click", e => {
    if (e.target === reportModal || e.target === closeReport || e.target === cancelReport) {
      reportModal.classList.remove("active");
    }
  });
});

// Submit Report Form
reportForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = reportTitleField.value;
  const description = document.getElementById("reportDescription").value.trim();

  if (description === "") {
    alert("Please describe the issue before submitting.");
    return;
  }

  console.log("Reported issue:", { title, description });
  alert("Thank you! Your issue has been submitted.");
  reportModal.classList.remove("active");
});

// ===== GAMIFICATION SYSTEM =====

// XP + Level tracking
let currentXP = 0;
let xpNeeded = 100;
let level = 1;

// Create popup feedback dynamically
const popup = document.createElement("div");
popup.className = "quest-popup";
document.body.appendChild(popup);

// Animate XP Bar function (optional — in case you have a player XP bar section)
function animateXP(amount) {
  const xpFill = document.querySelector(".xp-fill");
  const percent = Math.min((amount / xpNeeded) * 100, 100);
  if (xpFill) xpFill.style.width = `${percent}%`;
}

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", () => {
  const playerLevel = document.getElementById("playerLevel");
  const startButtons = document.querySelectorAll(".start-btn");

  startButtons.forEach(button => {
    button.addEventListener("click", () => {
      const quest = button.closest(".quest");
      const progressSection = quest.querySelector(".quest-progress");
      const fill = quest.querySelector(".fill");
      const status = quest.querySelector(".status");
      const rewardXP = parseInt(quest.getAttribute("data-xp")) || 0;

      // Disable and style button
      button.disabled = true;
      button.textContent = "In Progress...";

      // Reveal progress section
      progressSection.classList.remove("hidden");

      // Start progress animation
      let width = 0;
      const timer = setInterval(() => {
        width += 2;
        fill.style.width = `${width}%`;

        if (width >= 100) {
          clearInterval(timer);
          fill.classList.add("done");
          status.innerHTML = `<i class="fas fa-check-circle"></i> Completed`;
          status.classList.add("success");

          // Popup feedback
          popup.textContent = `Quest Completed! +${rewardXP} XP 🎉`;
          popup.classList.add("active");
          setTimeout(() => popup.classList.remove("active"), 2000);

          // Update XP + level
          currentXP += rewardXP;
          if (currentXP >= xpNeeded) {
            level++;
            currentXP -= xpNeeded;
            if (playerLevel) playerLevel.textContent = `Level ${level}`;
          }
          animateXP(currentXP);
        }
      }, 100); // progress runs for ~5 seconds
    });
  });
});

// ===== COUNSELLING FORM SUBMISSION =====
document.getElementById("counsellingForm")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const type = document.getElementById("counselType").value;
  const message = document.getElementById("counselMessage").value;

  if (type && message) {
    alert(`Your counselling request for "${type}" has been submitted successfully.`);
    e.target.reset();
  }
});

// ===== JOIN CLUB FUNCTION =====
document.querySelectorAll(".join-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const clubName = this.parentElement.querySelector("h4").textContent;
    const myClubsList = document.getElementById("myClubsList");

    // Prevent duplicates
    if ([...myClubsList.children].some(li => li.textContent.includes(clubName))) {
      alert(`You are already a member of "${clubName}".`);
      return;
    }

    // Add to "My Clubs"
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${clubName}</strong><br>
        <small>Next Meeting: TBA</small>
      </div>
      <span class="status upcoming">Active Member</span>
    `;
    myClubsList.appendChild(li);

    // Change button state
    this.textContent = "Joined";
    this.classList.add("btn-gray");
    this.disabled = true;

    alert(`You have successfully joined "${clubName}".`);
  });
});