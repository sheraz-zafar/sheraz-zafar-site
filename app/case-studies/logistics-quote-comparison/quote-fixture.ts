// Authored demonstration. No client files or rates. Integer minor units, no FX inference.
type Quote = Readonly<{
  supplier: string;
  currency: string;
  basis: string;
  freight: number;
  surcharge: number | null;
}>;

export const syntheticQuotes: readonly Quote[] = [
  { supplier: 'Sample A', currency: 'USD', basis: 'one shipment', freight: 12000, surcharge: 2000 },
  { supplier: 'Sample B', currency: 'USD', basis: 'one shipment', freight: 13000, surcharge: 500 },
  { supplier: 'Sample C', currency: 'USD', basis: 'one shipment', freight: 11000, surcharge: null },
];

export function compareFixtureQuotes(quotes: readonly Quote[], currency = 'USD', basis = 'one shipment') {
  return quotes.map((quote) => {
    const sameTerms = quote.currency === currency && quote.basis === basis;
    const sum = quote.surcharge === null ? null : quote.freight + quote.surcharge;
    const total = sameTerms && sum !== null &&
      [quote.freight, quote.surcharge, sum].every((value) =>
        typeof value === 'number' && Number.isSafeInteger(value) && value >= 0)
      ? sum : null;
    return { supplier: quote.supplier, total };
  });
}

export function formatFixtureUSD(minorUnits: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(minorUnits / 100);
}
