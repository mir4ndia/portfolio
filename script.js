// Renders the ls -la project listing on projects.html from data.js
function renderProjects() {
  const root = document.getElementById("project-list");
  if (!root || typeof PROJECTS === "undefined") return;

  PROJECTS.forEach((p) => {
    const row = document.createElement("details");
    row.className = "ls-row";

    const summary = document.createElement("summary");
    summary.innerHTML = `
      <span class="ls-perm">${p.perm}</span>
      <span class="ls-size">${p.size}</span>
      <span class="ls-date">${p.date}</span>
      <span class="ls-name">${p.name}</span>
      <span class="ls-chevron">&#9656;</span>
    `;

    const detail = document.createElement("div");
    detail.className = "ls-detail";
    const tags = p.stack.map(t => `<span class="tag">${t}</span>`).join("");
    detail.innerHTML = `
      <div class="field"># ${p.course}</div>
      <p class="desc">${p.desc}</p>
      <div class="tags">${tags}</div>
      <a class="repo" href="${p.link}" target="_blank" rel="noopener">view source &rarr;</a>
    `;

    row.appendChild(summary);
    row.appendChild(detail);
    root.appendChild(row);
  });
}

document.addEventListener("DOMContentLoaded", renderProjects);
