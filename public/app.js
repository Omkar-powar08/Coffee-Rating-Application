const grid = document.getElementById("coffee-grid");
const leaderboard = document.getElementById("leaderboard");
const statusText = document.getElementById("status");

const icons = ["☕", "🧋", "🥛", "🍫", "🌰", "🧊", "🍯", "🌿", "🍮", "🍒", "🥥", "✨"];

async function request(url, options = {}) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

function renderCoffees(coffees) {
  grid.innerHTML = coffees.map((coffee, index) => `
    <article class="coffee-card">
      <div class="card-top">
        <div class="coffee-icon">${icons[index % icons.length]}</div>
        <span class="votes">${coffee.votes} votes</span>
      </div>
      <h3>${escapeHtml(coffee.name)}</h3>
      <p>${escapeHtml(coffee.description)}</p>
      <button class="vote-btn" data-id="${coffee.id}">♡ Vote for this coffee</button>
    </article>
  `).join("");

  grid.querySelectorAll(".vote-btn").forEach(button => {
    button.addEventListener("click", () => castVote(button));
  });
}

function renderLeaderboard(coffees) {
  leaderboard.innerHTML = coffees.slice(0, 5).map((coffee, index) => `
    <div class="rank-row">
      <span class="rank">#${index + 1}</span>
      <span class="rank-name">${escapeHtml(coffee.name)}</span>
      <span class="rank-votes">${coffee.votes} votes</span>
    </div>
  `).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

async function refresh() {
  const coffees = await request("/api/coffees");
  renderCoffees(coffees);
  renderLeaderboard([...coffees].sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name)));
  statusText.textContent = "Vote counts are up to date";
}

async function castVote(button) {
  button.disabled = true;
  button.textContent = "Counting vote…";
  try {
    const result = await request(`/api/coffees/${button.dataset.id}/vote`, { method: "POST" });
    statusText.textContent = `Your vote for ${result.coffee.name} was counted!`;
    await refresh();
    statusText.textContent = `Your vote for ${result.coffee.name} was counted!`;
  } catch (error) {
    statusText.textContent = error.message;
    button.disabled = false;
    button.textContent = "♡ Vote for this coffee";
  }
}

refresh().catch(error => {
  statusText.textContent = "Unable to load coffees. Please refresh the page.";
  console.error(error);
});
