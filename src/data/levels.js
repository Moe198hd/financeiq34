export const LEVELS = [
  { level: 1,  name: 'Financial Rookie',    minXp: 0,     maxXp: 200   },
  { level: 2,  name: 'Budget Beginner',     minXp: 200,   maxXp: 450   },
  { level: 3,  name: 'Savings Starter',     minXp: 450,   maxXp: 750   },
  { level: 4,  name: 'Credit Climber',      minXp: 750,   maxXp: 1100  },
  { level: 5,  name: 'Investment Initiate', minXp: 1100,  maxXp: 1500  },
  { level: 6,  name: 'Market Mover',        minXp: 1500,  maxXp: 1950  },
  { level: 7,  name: 'Portfolio Pro',       minXp: 1950,  maxXp: 2450  },
  { level: 8,  name: 'Compound Crusher',    minXp: 2450,  maxXp: 3000  },
  { level: 9,  name: 'Dividend Dynamo',     minXp: 3000,  maxXp: 3600  },
  { level: 10, name: 'Bond Breaker',        minXp: 3600,  maxXp: 4250  },
  { level: 11, name: 'Equity Expert',       minXp: 4250,  maxXp: 4950  },
  { level: 12, name: 'Wealth Wizard',       minXp: 4950,  maxXp: 5700  },
  { level: 13, name: 'Asset Alchemist',     minXp: 5700,  maxXp: 6500  },
  { level: 14, name: 'Risk Ranger',         minXp: 6500,  maxXp: 7350  },
  { level: 15, name: 'Hedge Hero',          minXp: 7350,  maxXp: 8250  },
  { level: 16, name: 'Alpha Achiever',      minXp: 8250,  maxXp: 9200  },
  { level: 17, name: 'Capital King',        minXp: 9200,  maxXp: 10200 },
  { level: 18, name: 'Finance Phantom',     minXp: 10200, maxXp: 11250 },
  { level: 19, name: 'Money Mastermind',    minXp: 11250, maxXp: 12350 },
  { level: 20, name: 'Money Master',        minXp: 12350, maxXp: Infinity },
]

export function getLevelInfo(xp) {
  return LEVELS.find(l => xp < l.maxXp) ?? LEVELS[LEVELS.length - 1]
}

export function getLevelProgress(xp) {
  const level = getLevelInfo(xp)
  if (level.maxXp === Infinity) return 100
  return Math.min(((xp - level.minXp) / (level.maxXp - level.minXp)) * 100, 100)
}

export function getXpToNextLevel(xp) {
  const level = getLevelInfo(xp)
  if (level.maxXp === Infinity) return 0
  return level.maxXp - xp
}
