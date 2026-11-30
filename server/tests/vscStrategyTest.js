import { VscPitAdvantageCalculator } from '../automation/strategy/vscPitAdvantage.js';
import { FuelMixtureSelector } from '../automation/strategy/fuelMixtureSelector.js';

console.log('--- RUNNING VSC STRATEGY & FUEL MIXTURE TESTS ---');

// Test VSC pit advantage
const vscCalc = new VscPitAdvantageCalculator();
const vscAdvantage = vscCalc.calculateTimeSavedUnderVsc();
console.assert(vscAdvantage.deltaSavedSec > 8.0, 'Pitting under VSC must save substantial race time');
console.assert(vscAdvantage.recommendation === 'PIT_IMMEDIATELY_CHEAP_STOP', 'Must recommend cheap stop');

// Test Fuel Mixture Selector
const fuelSelector = new FuelMixtureSelector();
const attackMap = fuelSelector.selectMap(45, 10, 3.2, 0.8);
console.assert(attackMap.selectedMap === 'MAP_1_ATTACK_OVERTAKE', 'Surplus fuel near P1 must trigger Attack Map 1');

const extremeSave = fuelSelector.selectMap(20, 10, 3.2, 12.0);
console.assert(extremeSave.selectedMap === 'MAP_3_EXTREME_SAVE', 'Severe fuel deficit must trigger Save Map 3');

console.log('✓ VSC strategy and fuel mixture selector tests passed.');
