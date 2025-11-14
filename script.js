const footballTeam = {
    team: "The Turtles",
    year: 1989,
    headCoach: "Cal Coacherson",
    players: [
      { name: "Andy Anderson",     position: "forward",    isCaptain: false },
      { name: "Bobby Bobber",      position: "midfielder", isCaptain: false },
      { name: "Catherine Cattler", position: "defender",   isCaptain: false },
      { name: "Donnie Donko",      position: "goalkeeper", isCaptain: true }
    ]
  };
  
  const headCoachEl = document.getElementById("head-coach");
  const teamEl = document.getElementById("team");
  const yearEl = document.getElementById("year");
  
  headCoachEl.innerText = footballTeam.headCoach;
  teamEl.innerText = footballTeam.team;
  yearEl.innerText = footballTeam.year;
  
  const playersEl = document.getElementById("players");
  const playerCardsEl = document.getElementById("player-cards");
  
  function handleOptionsFilter(option) {
    let filteredPlayers;
  
    if (option === "all") {
      filteredPlayers = footballTeam.players;
    } else {
      filteredPlayers = footballTeam.players.filter(player => player.position === option);
    }
  
    return filteredPlayers
      .map(player => {
        const name = player.isCaptain ? `(Captain) ${player.name}` : player.name;
        return `
          <div class="player-card">
            <h2>${name}</h2>
            <p>Position: ${player.position}</p>
          </div>
        `;
      })
      .join("");
  }
  
  playerCardsEl.innerHTML = handleOptionsFilter("all");
  
  playersEl.addEventListener("change", () => {
    playerCardsEl.innerHTML = handleOptionsFilter(playersEl.value);
  });
  