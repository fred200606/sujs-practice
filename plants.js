let plants = [
  { name: 'Fern', daysSinceWater: 2, every: 4 },
  { name: 'Succulent', daysSinceWater: 8, every: 10 },
  { name: 'Basil', daysSinceWater: 5, every: 6 },
];

const { name: firstPlantName, ...firstPlantDetails } = plants[0];
plants = [
  ...plants,
  { ...firstPlantDetails, name: `${firstPlantName} cutting` },
];

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log('Names:', names);
console.log('Thirsty plants:', thirsty);
console.log('Total days:', total);
