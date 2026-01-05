const API = "https://aniwatch-api-puce.vercel.app/api/v2/hianime";
const list = document.getElementById("animeList");
const searchInput = document.getElementById("search");

async function loadHome() {
  const res = await fetch(`${API}/home`);
  const data = await res.json();
  render(data.data.spotlightAnimes);
}

async function searchAnime(q) {
  const res = await fetch(`${API}/search?q=${q}&page=1`);
  const data = await res.json();
  render(data.data.animes);
}

function render(animes) {
  list.innerHTML = "";
  animes.forEach(a => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${a.poster}">
      <h3>${a.name}</h3>
    `;
    list.appendChild(div);
  });
}

searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    searchAnime(searchInput.value);
  }
});

loadHome();
