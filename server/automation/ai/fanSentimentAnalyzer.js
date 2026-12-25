/**
 * Automated Race Weekend Fan Sentiment Scorer
 * Categorizes community messages and social mentions into excitement, support, and engagement scores.
 */

export const analyzeFanSentiment = (messages = []) => {
  const keywords = {
    positive: new Set(['p1', 'win', 'fast', 'legend', 'champion', 'podium', 'masterclass', 'akr']),
    negative: new Set(['dnf', 'crash', 'penalty', 'slow', 'spin']),
  };

  let positiveCount = 0;
  let negativeCount = 0;
  let totalWords = 0;

  messages.forEach((msg) => {
    if (typeof msg !== 'string') return;
    const words = msg.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean);
    totalWords += words.length;
    words.forEach((w) => {
      if (keywords.positive.has(w)) positiveCount++;
      if (keywords.negative.has(w)) negativeCount++;
    });
  });

  const netHits = positiveCount - negativeCount;
  const rawScore = 50 + (netHits / Math.max(1, messages.length)) * 35;
  const sentimentScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  let fanMood = 'OPTIMISTIC_SUPPORT';
  if (sentimentScore > 75) fanMood = 'HIGH_OCTANE_EXCITEMENT';
  else if (sentimentScore < 40) fanMood = 'CONCERNED_PADDOCK_FEEDBACK';

  return {
    totalMessagesAnalyzed: messages.length,
    totalWords,
    positiveCount,
    negativeCount,
    sentimentScore,
    fanMood,
    analyzedAt: new Date().toISOString(),
  };
};

export default analyzeFanSentiment;
