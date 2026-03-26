const footballPlayers = [
  { name: "Lionel Messi", team: "Inter Miami", age: 36 },
  { name: "Cristiano Ronaldo", team: "Al Nassr", age: 39 },
  { name: "Kylian Mbappé", team: "PSG", age: 25 }
];

const basketballPlayers = [
  { name: "LeBron James", team: "Lakers", age: 39 },
  { name: "Stephen Curry", team: "Warriors", age: 36 },
  { name: "Giannis Antetokounmpo", team: "Bucks", age: 29 }
];

function showSport(sport) {
  const content = document.getElementById("content");

  let players = sport === "football" ? footballPlayers : basketballPlayers;

  let html = `<h2>${sport === "football" ? "⚽ Fútbol" : "🏀 Básquet"}</h2>`;
  html += `<div class="grid">`;

  players.forEach(p => {
    html += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>Equipo: ${p.team}</p>
        <p>Edad: ${p.age}</p>
      </div>
    `;
  });

  html += `</div>`;

  content.innerHTML = html;
}
