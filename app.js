const stories = [
  {
    category: "Security",
    title: "Monthly device security check",
    summary: "Review Play Protect, app permissions, account access, and system update status.",
    time: "4 min read"
  },
  {
    category: "Platform",
    title: "What Android 16 changes",
    summary: "A practical look at privacy, multitasking, notifications, and system-level improvements.",
    time: "6 min read"
  },
  {
    category: "Devices",
    title: "Choose the right update path",
    summary: "Understand update guarantees before buying a phone or upgrading your daily device.",
    time: "5 min read"
  }
];

function renderStories() {
  const grid = document.querySelector("#stories");
  grid.innerHTML = stories.map((story, index) => `
    <article class="story ${index === 0 ? "featured" : ""}">
      <div>
        <span class="story-meta">${story.category}</span>
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
      </div>
      <span class="story-time">${story.time}</span>
    </article>
  `).join("");
}

document.querySelector("#refresh").addEventListener("click", (event) => {
  event.currentTarget.textContent = "Updated";
  setTimeout(() => event.currentTarget.textContent = "Refresh", 1200);
});

renderStories();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
