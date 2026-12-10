import { daysLeft } from './careUtils.js';

const plant = { name: 'Fern', daysSinceWater: 2, every: 4 };

console.log(`${plant.name} needs water in ${daysLeft(plant)} days.`);
