type Workshop = {
  title: string;
  seats: number;
  minutes: number;
  isOpen: boolean;
};

const sessions: Workshop[] = [
  { title: "Глина", seats: 4, minutes: 45, isOpen: true },
  { title: "Свет", seats: 2, minutes: 30, isOpen: false },
  { title: "Бумага", seats: 2, minutes: 30, isOpen: true },
];

function canBook(item: Workshop, people: number, limit: number): boolean {
  return item.isOpen && item.seats >= people && item.minutes <= limit;
}

function listOptions(
  items: Workshop[], people: number, limit: number
): string[] {
  const titles: string[] = [];
  for (const item of items) {
    if (canBook(item, people, limit)) {
      titles.push(item.title);
    }
  }
  return titles;
}

console.log(listOptions(sessions, 2, 45)); // ["Глина", "Бумага"]
console.log(listOptions(sessions, 4, 45)); // ["Глина"]
console.log(listOptions(sessions, 2, 30)); // ["Бумага"]
console.log(listOptions(sessions, 5, 90)); // []
console.log(listOptions(sessions, 1, 29)); // []
console.log(listOptions([], 2, 45)); // []
