// Demonstration pricing convention (not a market exchange-rate quote).
export const DISPLAY_RATE = 0.10;
export function formatAmount(rand, currency = 'ZAR') {
  if (!Number.isFinite(Number(rand))) throw new RangeError('Invalid amount');
  const usd = currency === 'USD';
  return (usd ? '$' : 'R') + new Intl.NumberFormat('en-US', {minimumFractionDigits: usd ? 2 : 0, maximumFractionDigits: usd ? 2 : 0}).format(Number(rand) * (usd ? DISPLAY_RATE : 1));
}
