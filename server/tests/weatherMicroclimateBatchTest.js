import assert from 'node:assert/strict';
import { FogOnsetWarningModel } from '../automation/weather/fogOnsetWarningModel.js';
import { CornerExitGustPredictor } from '../automation/weather/cornerExitGustPredictor.js';
import { ShadedCornerGripModel } from '../automation/weather/shadedCornerGripModel.js';
import { PuddleDrainageVelocityModel } from '../automation/weather/puddleDrainageVelocityModel.js';
import { DesertDustLoadModel } from '../automation/weather/desertDustLoadModel.js';
import { CoastalHumiditySwingModel } from '../automation/weather/coastalHumiditySwingModel.js';

console.log('--- RUNNING WEATHER MICROCLIMATE BATCH TESTS ---');

assert.equal(new FogOnsetWarningModel().assessFogRisk(12.0, 11.2, 4.0).highFogRisk, true);
assert.equal(new CornerExitGustPredictor().evaluateGustExposure(45, 140).snapRisk, true);
assert.equal(new ShadedCornerGripModel().computeGripSplit(38, 26).tempDropC, 12.0);
assert.equal(new PuddleDrainageVelocityModel().estimateDrainageMinutes(3.5, 2.5).estimatedClearMinutes, 10);
assert.equal(new DesertDustLoadModel().evaluateDustLoad(180, 45).recommendIntakeClean, true);
assert.equal(new CoastalHumiditySwingModel().forecastSwing(true, 68, 18).engineAirDensityDrop, true);

console.log('✓ Weather microclimate batch tests passed.');
