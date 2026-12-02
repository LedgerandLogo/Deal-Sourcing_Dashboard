/**
 * Shared guide-price parser for every auction-house scraper.
 *
 * Takes the FIRST pound amount in the text and understands M / K suffixes:
 *   "£185,000+"                 -> 185000
 *   "£4.75M+"                   -> 4750000
 *   "£1.525M+ Yield 3.15%"      -> 1525000   (the yield is ignored)
 *   "£750k"                     -> 750000
 *   "£100,000 - £110,000"       -> 100000    (low end of a guide range)
 *   "Guide Price: £155,000 To £165,000" -> 155000
 *   "Refer to Auctioneer" / "POA" / ""  -> null
 *
 * Before this, Allsop and BTG Eddisons read "£4.75M+" as 4 and Savills stripped
 * every non-digit, so "£1.7m" became 17 and a range became one huge number.
 */
export function parseGuidePrice(text) {
  if (!text) return null;
  const match = String(text)
    .replace(/,/g, '')
    .match(/£\s*(\d+(?:\.\d+)?)(?:\s*(million|m|k)(?![a-z]))?/i);
  if (!match) return null;
  const unit = (match[2] || '').toLowerCase();
  const multiplier = unit === 'million' || unit === 'm' ? 1_000_000 : unit === 'k' ? 1_000 : 1;
  const value = Math.round(Number(match[1]) * multiplier);
  return Number.isFinite(value) ? value : null;
}
