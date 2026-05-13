const BASE_URL = "https://rickandmortyapi.com/api/character";

// 🔎 Search characters with parameter (?name=)
async function searchCharacters() {
  const query = document.getElementById("searchInput").value;
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "Loading...";

  try {
    let allCharacters = [];
    let page = 1;
    let hasNext = true;

    // 🔁 LOOP through all pages (krav: løkke + API data)
    while (hasNext) {
      const response = await fetch(`${BASE_URL}/?page=${page}&name=${query}`);
      
      if (!response.ok) {
        throw new Error("No results found");
      }

      const data = await response.json();

      allCharacters = allCharacters.concat(data.results);

      // check if next page exists
      hasNext = data.info.next !== null;
      page++;
    }

    displayCharacters(allCharacters);

  } catch (error) {
    resultsDiv.innerHTML = `<p>No characters found</p>`;
    console.error(error);
  }
}

// 🎨 Render results
function displayCharacters(characters) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  characters.forEach(character => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${character.image}" />
      <h3>${character.name}</h3>
      <p>Status: ${character.status}</p>
      <button onclick="loadEpisodes(${character.id})">Show Episodes</button>
    `;

    resultsDiv.appendChild(card);
  });
}

// 📺 Another endpoint (episodes)
async function loadEpisodes(characterId) {
  try {
    const res = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
    const data = await res.json();

    const episodeUrls = data.episode;

    let episodeNames = [];

    // 🔁 loop through episode URLs (krav: løkke)
    for (let url of episodeUrls) {
      const epRes = await fetch(url);
      const epData = await epRes.json();
      episodeNames.push(epData.name);
    }

    alert("Episodes:\n" + episodeNames.join("\n"));

  } catch (err) {
    console.error(err);
  }
}