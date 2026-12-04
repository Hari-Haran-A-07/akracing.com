/**
 * High-Resolution Performance Benchmarking Utility
 */
export const startTimer = () => {
  const start = process.hrtime.bigint();
  return {
    stopMs: () => {
      const diff = process.hrtime.bigint() - start;
      return Number(diff / 1000000n);
    },
    stopExactMs: () => {
      const diff = process.hrtime.bigint() - start;
      return parseFloat((Number(diff) / 1e6).toFixed(3));
    },
    stopUs: () => {
      const diff = process.hrtime.bigint() - start;
      return Number(diff / 1000n);
    },
  };
};

export default startTimer;
