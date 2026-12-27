type BoardGame = {
  title: string;
  minPlayers: number;
  maxPlayers: number;
  minutes: number;
};

const duet: BoardGame = {
  title: "Дуэт",
  minPlayers: 2,
  maxPlayers: 2,
  minutes: 20,
};

console.log(duet.title);
console.log(duet.minutes);

function fitsGroup(game: BoardGame, players: number): boolean {
  return players >= game.minPlayers && players <= game.maxPlayers;
}

console.log(fitsGroup(duet, 1)); // false
console.log(fitsGroup(duet, 2)); // true
console.log(fitsGroup(duet, 3)); // false

const shelf: BoardGame[] = [
  duet,
  { title: "Острова", minPlayers: 2, maxPlayers: 4, minutes: 45 },
  { title: "Экспедиция", minPlayers: 3, maxPlayers: 6, minutes: 60 },
];

for (const game of shelf) {
  console.log(game.title);
}

function titlesForEvening(
  games: BoardGame[], players: number, limit: number
): string[] {
  const titles: string[] = [];
  for (const game of games) {
    if (fitsGroup(game, players) && game.minutes <= limit) {
      titles.push(game.title);
    }
  }
  return titles;
}

console.log(titlesForEvening(shelf, 2, 45)); // ["Дуэт", "Острова"]
console.log(titlesForEvening(shelf, 3, 60)); // ["Острова", "Экспедиция"]
console.log(titlesForEvening(shelf, 2, 19)); // []
console.log(titlesForEvening(shelf, 7, 90)); // []
console.log(titlesForEvening([], 2, 45)); // []
