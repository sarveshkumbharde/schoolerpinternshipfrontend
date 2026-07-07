const names = ["Sophia Wilson","Noah Brown","Emma Davis","Liam Miller","Olivia Moore","Ethan Taylor","Ava Anderson","Mason Thomas","Mia Jackson","Lucas White","Amelia Harris","James Martin","Isabella Thompson","Benjamin Garcia","Charlotte Martinez","Henry Robinson","Harper Clark","Alexander Rodriguez"];
const locations = ["Singanallur","Peelamedu","Gandhipuram","Saibaba Colony","RS Puram"];
export const students = Array.from({ length: 54 }, (_, i) => ({
  id: i + 1,
  name: names[i % names.length],
  roll: `522bcs${String(i + 9).padStart(3, "0")}`,
  className: `${12 - (i % 4)} - ${["A","B","C"][i % 3]}`,
  accom: i % 3 === 0 ? "Day Scholar" : "Hosteller",
  transport: i % 3 === 0 ? "Yes" : "No",
  location: locations[i % locations.length],
  contact: `82486 ${String(69086 + i).slice(-5)}`,
  rank: String(i + 1).padStart(3, "0"),
  points: 28980 - i * 117,
}));
