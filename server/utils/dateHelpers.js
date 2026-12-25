// Date and time utility functions for AKR platform

const toValidDate = (date) => {
  if (date === null || date === undefined || date === '') return null;
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const formatRaceDate = (date) => {
  const d = toValidDate(date);
  if (!d) return '';
  return d.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatRaceTime = (date) => {
  const d = toValidDate(date);
  if (!d) return '';
  return d.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
};

export const isUpcoming = (date) => {
  const d = toValidDate(date);
  return d ? d > new Date() : false;
};

export const isPast = (date) => {
  const d = toValidDate(date);
  return d ? d < new Date() : false;
};

export const getTimeDelta = (targetDate) => {
  const target = toValidDate(targetDate);
  if (!target) return { days: 0, hours: 0, minutes: 0, passed: true, invalid: true };

  const diff = target - new Date();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, passed: true };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    passed: false,
  };
};

export const getRaceWeekend = (raceDate) => {
  const d = toValidDate(raceDate);
  if (!d) return null;
  const friday = new Date(d);
  friday.setDate(d.getDate() - (d.getDay() + 2) % 7);
  const sunday = new Date(friday);
  sunday.setDate(friday.getDate() + 2);
  return { practice: friday, qualifying: new Date(friday.getTime() + 86400000), race: sunday };
};
