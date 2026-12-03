import { ItemReport, PotentialMatch } from '../types';

export interface MatchAnalysis {
  isPotentialMatch: boolean;
  score: number; // 0 to 100
  reasons: string[];
  similarityLabel: string;
}

// Simple rule-based similarity (no AI models)
export function evaluateRuleBasedMatch(itemA: ItemReport, itemB: ItemReport): MatchAnalysis {
  const reasons: string[] = [];
  let score = 0;

  // 1. Category comparison
  if (itemA.category === itemB.category) {
    score += 40;
    reasons.push(`Same category (${itemA.category})`);
  } else if (
    (itemA.category === 'Phone' && itemB.category === 'Electronics') ||
    (itemA.category === 'Wallet' && itemB.category === 'Bag')
  ) {
    score += 20;
    reasons.push(`Related category (${itemA.category} / ${itemB.category})`);
  }

  // 2. Geographic proximity (District or general location substring)
  const locA = itemA.generalLocation.toLowerCase();
  const locB = itemB.generalLocation.toLowerCase();
  const distA = itemA.district.toLowerCase();
  const distB = itemB.district.toLowerCase();

  if (locA.includes('fort') && locB.includes('fort')) {
    score += 30;
    reasons.push('Same landmark vicinity (Colombo Fort)');
  } else if (locA.includes('pettah') && locB.includes('pettah')) {
    score += 30;
    reasons.push('Same market / transit vicinity (Pettah)');
  } else if (distA === distB) {
    score += 20;
    reasons.push(`Same district (${itemA.district})`);
  }

  // 3. Date proximity
  try {
    const dateA = new Date(itemA.date).getTime();
    const dateB = new Date(itemB.date).getTime();
    if (!isNaN(dateA) && !isNaN(dateB)) {
      const diffDays = Math.abs((dateA - dateB) / (1000 * 60 * 60 * 24));
      if (diffDays === 0) {
        score += 20;
        reasons.push('Same reported date');
      } else if (diffDays <= 3) {
        score += 15;
        reasons.push(`Close dates (within ${Math.ceil(diffDays)} day${diffDays > 1 ? 's' : ''})`);
      }
    }
  } catch {
    // fallback if unparseable
  }

  // 4. Keyword similarity in title and description
  const extractKeywords = (text: string) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 3 && !['with', 'near', 'from', 'this', 'that', 'have', 'lost', 'found', 'around'].includes(w));
  };

  const wordsA = new Set(extractKeywords(`${itemA.title} ${itemA.description}`));
  const wordsB = extractKeywords(`${itemB.title} ${itemB.description}`);
  const commonWords = wordsB.filter((w) => wordsA.has(w));
  const uniqueCommon = Array.from(new Set(commonWords));

  if (uniqueCommon.length > 0) {
    score += Math.min(20, uniqueCommon.length * 5);
    reasons.push(`Shared keywords: "${uniqueCommon.slice(0, 3).join('", "')}"`);
  }

  const isPotentialMatch = score >= 35 || reasons.length >= 2;

  let similarityLabel = 'Potential Match (Moderate Similarity)';
  if (score >= 70) {
    similarityLabel = 'Strong Potential Match (Multiple Characteristics)';
  } else if (score >= 45) {
    similarityLabel = 'Probable Match (Key Overlap)';
  }

  return {
    isPotentialMatch,
    score,
    reasons,
    similarityLabel,
  };
}
