function generateName() {

  const adjectives = [
    "Bright",
    "Quantum",
    "Nova",
    "Urban",
    "Blue",
    "Creative",
    "Dynamic",
    "Smart",
    "Vision",
    "Prime"
  ];

  const nouns = [
    "Solutions",
    "Studios",
    "Technologies",
    "Creations",
    "Labs",
    "Enterprises",
    "Systems",
    "Works",
    "Industries",
    "Hub"
  ];

  const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
  const businessName = randomAdj + " " + randomNoun;

  document.getElementById("result").textContent = businessName;
}
