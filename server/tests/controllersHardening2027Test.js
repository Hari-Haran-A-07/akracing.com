import assert from 'node:assert/strict';
import { store } from '../utils/store.js';
import { getNews, createNews } from '../controllers/newsController.js';
import { getStories, createStory } from '../controllers/storyController.js';
import { getMedia, createMedia } from '../controllers/mediaController.js';
import { getTeam, createTeamMember } from '../controllers/teamController.js';
import { subscribe } from '../controllers/newsletterController.js';
import { sendMessage, updateMessageStatus } from '../controllers/contactController.js';
import { getDrivers, updateDriver } from '../controllers/driverController.js';
import { getEcosystemHealth } from '../controllers/ecosystemController.js';
import { calculateMean, calculateStdDev, computeRollingAverage, clamp } from '../utils/mathHelpers.js';

console.log('--- RUNNING 2027 CONTROLLERS & MATH HARDENING TESTS ---');

const mockRes = () => {
  const out = { statusCode: 200, body: null };
  return {
    out,
    status(code) { out.statusCode = code; return this; },
    json(payload) { out.body = payload; return out; },
  };
};

// Snapshot mutable arrays so tests leave store clean
const snapNews = [...store.news];
const snapStories = [...store.stories];
const snapSubscribers = [...store.subscribers];
const snapMessages = store.messages.map((m) => ({ ...m }));
const snapDriver = { ...store.driver };

try {
  // News null category & missing title
  store.news.push({ id: 'n-null-cat', title: 'Untagged Note' });
  const newsRes = mockRes();
  await getNews({ query: { category: 'GT3' } }, newsRes);
  assert.equal(newsRes.out.body.success, true);

  const newsBad = mockRes();
  await createNews({ body: {} }, newsBad);
  assert.equal(newsBad.out.statusCode, 400);

  // Story slug trailing dash fix & missing title guard
  const storyOk = mockRes();
  await createStory({ body: { title: 'Dubai 24H!!!' } }, storyOk);
  assert.equal(storyOk.out.statusCode, 201);
  assert.equal(storyOk.out.body.data.slug, 'dubai-24h');

  const storyBad = mockRes();
  await createStory({ body: {} }, storyBad);
  assert.equal(storyBad.out.statusCode, 400);

  // Media & Team validation + nullable filters
  const mediaRes = mockRes();
  await getMedia({ query: { category: 'PIT', type: 'photo' } }, mediaRes);
  assert.equal(mediaRes.out.body.success, true);

  const mediaErr = mockRes();
  await createMedia({ body: {} }, mediaErr);
  assert.equal(mediaErr.out.statusCode, 400);

  const teamErr = mockRes();
  await createTeamMember({ body: { role: 'Engineer' } }, teamErr);
  assert.equal(teamErr.out.statusCode, 400);

  const teamOk = mockRes();
  await getTeam({ query: { department: 'ENGINEERING' } }, teamOk);
  assert.equal(teamOk.out.body.success, true);

  // Newsletter strict validation & dedupe
  const subBad = mockRes();
  await subscribe({ body: { email: '@' } }, subBad);
  assert.equal(subBad.out.statusCode, 400);

  const subDup = mockRes();
  await subscribe({ body: { email: ' VIP@ajithkumarracing.com ' } }, subDup);
  assert.equal(subDup.out.statusCode, 200);

  // Contact payload & mass-assignment guard on status update
  const msgCreated = mockRes();
  await sendMessage({ body: { name: 'Telemetry Ops', email: 'ops@akr-racing.com', message: '<script>ok</script>' } }, msgCreated);
  assert.equal(msgCreated.out.statusCode, 201);
  assert.equal(msgCreated.out.body.data.status, 'unread');

  const msgInvalidStatus = mockRes();
  await updateMessageStatus({ params: { id: 'msg-01' }, body: { status: 'hacked', email: 'evil@bad.com' } }, msgInvalidStatus);
  assert.equal(msgInvalidStatus.out.statusCode, 400);

  const msgValidStatus = mockRes();
  await updateMessageStatus({ params: { id: 'msg-01' }, body: { status: 'replied', message: 'FORGED' } }, msgValidStatus);
  assert.equal(msgValidStatus.out.statusCode, 200);
  assert.equal(msgValidStatus.out.body.data.status, 'replied');
  assert.notEqual(msgValidStatus.out.body.data.message, 'FORGED');

  // Driver update empty body check & list cleanliness
  const driversList = mockRes();
  await getDrivers({}, driversList);
  assert.equal(Array.isArray(driversList.out.body.data), true);

  const driverBad = mockRes();
  await updateDriver({ body: {} }, driverBad);
  assert.equal(driverBad.out.statusCode, 400);

  // Ecosystem health resilience
  const ecoRes = mockRes();
  getEcosystemHealth({}, ecoRes);
  assert.equal(ecoRes.out.body.success, true);

  // Math helpers non-finite & inverted clamp guards
  assert.equal(calculateMean([10, Number.NaN, 20]), 15);
  assert.equal(calculateStdDev([Number.NaN, 100]), 0);
  assert.equal(computeRollingAverage(null, 55.129), 55.13);
  assert.equal(clamp(15, 10, 0), 10);
  assert.equal(clamp(Number.NaN, 2, 8), 2);
} finally {
  store.news = snapNews;
  store.stories = snapStories;
  store.subscribers = snapSubscribers;
  store.messages = snapMessages;
  store.driver = snapDriver;
}

console.log('✓ 2027 controllers and math hardening tests passed.');
