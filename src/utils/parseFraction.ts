export function parseFraction(value: string): number {
  if (!value) return 0;
  // Replace unicode fraction slashes if they exist
  const clean = value.replace(/\u2044/g, '/').trim();
  
  // Match "9 1/4" or "9/4" or "9.25"
  const parts = clean.split(' ');
  
  if (parts.length === 2) {
    // Mixed fraction e.g., "9 1/4"
    const whole = parseFloat(parts[0]);
    const fractionParts = parts[1].split('/');
    const num = parseFloat(fractionParts[0]);
    const den = parseFloat(fractionParts[1]);
    if (isNaN(whole) || isNaN(num) || isNaN(den) || den === 0) return 0;
    return whole + (num / den);
  } else if (clean.includes('/')) {
    // Proper fraction e.g., "1/4"
    const fractionParts = clean.split('/');
    const num = parseFloat(fractionParts[0]);
    const den = parseFloat(fractionParts[1]);
    if (isNaN(num) || isNaN(den) || den === 0) return 0;
    return num / den;
  }
  
  // Standard decimal
  return parseFloat(clean) || 0;
}

export function formatFraction(value: number): string {
  if (!value) return "0";
  const whole = Math.floor(value);
  const decimal = value - whole;
  
  if (decimal === 0) return whole.toString();
  
  // Very simple fraction approximation for display
  if (Math.abs(decimal - 0.25) < 0.01) return `${whole > 0 ? whole + ' ' : ''}1/4`;
  if (Math.abs(decimal - 0.5) < 0.01) return `${whole > 0 ? whole + ' ' : ''}1/2`;
  if (Math.abs(decimal - 0.75) < 0.01) return `${whole > 0 ? whole + ' ' : ''}3/4`;
  if (Math.abs(decimal - 0.125) < 0.01) return `${whole > 0 ? whole + ' ' : ''}1/8`;
  
  return value.toFixed(2);
}