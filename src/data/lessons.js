export const LESSONS = [
  {
    id: 'stocks',
    title: 'Stocks & Equity',
    icon: '📈',
    color: '#00E5A0',
    description: 'Ownership, valuation & market mechanics',
    xpReward: 150,
    questions: [
      {
        type: 'mc',
        q: 'A company has an EPS of $4.50 and its stock trades at $72. What is the P/E ratio, and what does a high P/E generally signal?',
        options: [
          '16x — the stock is undervalued',
          '16x — investors expect high future growth',
          '32x — the company is profitable',
          '8x — the stock has low volatility',
        ],
        answer: 1,
        hint: 'P/E = Price ÷ Earnings Per Share. Divide $72 by $4.50.',
        explanation:
          'P/E = $72 / $4.50 = 16x. A high P/E typically signals that investors expect strong future earnings growth, not necessarily that the stock is cheap or expensive in isolation.',
      },
      {
        type: 'tf',
        q: 'Preferred stockholders have voting rights but receive dividends after common stockholders.',
        options: ['True', 'False'],
        answer: 1,
        hint: 'Think about the word "preferred" — what advantage does it imply in terms of payment order?',
        explanation:
          'False. Preferred stockholders typically receive dividends BEFORE common stockholders and generally do NOT have voting rights. They also have priority in liquidation.',
      },
      {
        type: 'scenario',
        q: 'Company A has a beta of 1.8. The market drops 5% in a day. What is the expected change in Company A\'s stock price?',
        options: ['-5%', '-9%', '-1.8%', '+1.8%'],
        answer: 1,
        hint: 'Beta measures how much a stock moves relative to the market. Multiply beta by the market move.',
        explanation:
          'Beta measures sensitivity to market moves. Beta of 1.8 × (-5%) = -9%. High-beta stocks amplify market movements in both directions.',
      },
      {
        type: 'mc',
        q: 'Which of the following best describes short selling?',
        options: [
          'Buying shares cheaply during a market dip',
          'Borrowing shares, selling them, then repurchasing at a lower price to profit',
          'Holding a stock for less than one year for tax advantages',
          'Selling covered call options on owned shares',
        ],
        answer: 1,
        hint: 'Short sellers profit when prices go DOWN, not up.',
        explanation:
          'Short selling involves borrowing shares from a broker, selling them at the current price, then buying them back (ideally cheaper) later. The profit is the difference minus borrowing costs.',
      },
      {
        type: 'mc',
        q: "What does it mean when a stock is said to be 'ex-dividend'?",
        options: [
          'The dividend has been cancelled',
          'New buyers will NOT receive the upcoming dividend',
          'The company is paying an extra special dividend',
          'The stock is excluded from dividend ETFs',
        ],
        answer: 1,
        hint: 'Ex means "without" in Latin. You must own the stock BEFORE this date.',
        explanation:
          'Ex-dividend date means investors who buy the stock ON or AFTER that date will not receive the declared dividend. You must own shares before the ex-dividend date to qualify.',
      },
    ],
  },
  {
    id: 'bonds',
    title: 'Bonds & Fixed Income',
    icon: '🏛️',
    color: '#7B61FF',
    description: 'Yields, duration & credit risk',
    xpReward: 150,
    questions: [
      {
        type: 'mc',
        q: 'A bond has a face value of $1,000, a coupon rate of 5%, and currently trades at $900. What is the current yield?',
        options: ['5.0%', '5.56%', '4.5%', '6.25%'],
        answer: 1,
        hint: 'Current yield = Annual coupon payment ÷ Current market price.',
        explanation:
          'Current yield = Annual coupon / Current price = $50 / $900 = 5.56%. This differs from coupon rate because the bond trades below par (at a discount).',
      },
      {
        type: 'tf',
        q: 'When interest rates rise, existing bond prices fall because new bonds offer higher yields, making older bonds less attractive.',
        options: ['True', 'False'],
        answer: 0,
        hint: 'Think about what happens to demand for older bonds when newer bonds pay more.',
        explanation:
          'True. This is the fundamental inverse relationship between bond prices and interest rates. Longer-duration bonds are MORE sensitive to rate changes than short-duration bonds.',
      },
      {
        type: 'scenario',
        q: 'You hold a 10-year Treasury bond. The Fed unexpectedly raises rates by 1%. Which strategy would have protected your portfolio?',
        options: [
          'Buying longer-duration bonds to lock in yields',
          'Shortening duration by moving to 2-year T-bills',
          'Switching to high-yield corporate bonds',
          'Buying bonds with lower coupon rates',
        ],
        answer: 1,
        hint: 'Shorter duration = less sensitivity to interest rate changes.',
        explanation:
          'Shorter-duration bonds are less sensitive to interest rate changes. 2-year T-bills would lose far less value than 10-year bonds when rates rise 1%.',
      },
      {
        type: 'mc',
        q: 'What does an inverted yield curve (long-term rates below short-term rates) historically signal?',
        options: [
          'Strong economic growth ahead',
          'A potential recession',
          'High inflation expectations',
          'Falling unemployment',
        ],
        answer: 1,
        hint: 'It has predicted 7 of the last 8 US recessions.',
        explanation:
          'An inverted yield curve has historically been one of the most reliable recession predictors. It reflects investor expectations of future rate cuts due to an economic slowdown.',
      },
      {
        type: 'mc',
        q: 'Which bond would have the HIGHEST credit risk?',
        options: [
          'AAA-rated corporate bond',
          'US Treasury bond',
          'BB-rated "junk" bond',
          'AA-rated municipal bond',
        ],
        answer: 2,
        hint: 'Investment grade is BBB and above. Below that is speculative/junk territory.',
        explanation:
          "BB-rated bonds are 'below investment grade' (junk bonds). They offer higher yields to compensate for higher default risk. Treasuries are considered risk-free; AAA/AA are investment grade.",
      },
    ],
  },
  {
    id: 'budgeting',
    title: 'Budgeting & Saving',
    icon: '💰',
    color: '#FF6B35',
    description: 'Cash flow, savings strategies & net worth',
    xpReward: 150,
    questions: [
      {
        type: 'scenario',
        q: "Maya earns $85,000/year gross. After 28% effective tax rate, she nets $61,200. Monthly expenses: rent $1,400, food $400, transport $300, subscriptions $150, savings $500. What % of net income is she saving?",
        options: ['5.9%', '9.8%', '11.8%', '7.1%'],
        answer: 1,
        hint: 'Net monthly income = $61,200 ÷ 12. Savings rate = savings ÷ net monthly income.',
        explanation:
          "Net monthly income = $61,200 / 12 = $5,100. Savings rate = $500 / $5,100 = 9.8%. Financial experts often recommend 15–20% for long-term wealth building.",
      },
      {
        type: 'mc',
        q: 'The 50/30/20 rule allocates income into needs, wants, and savings. Which allocation is correct?',
        options: [
          '50% wants, 30% needs, 20% savings',
          '50% needs, 30% wants, 20% savings',
          '50% savings, 30% needs, 20% wants',
          '50% needs, 30% savings, 20% wants',
        ],
        answer: 1,
        hint: 'Needs (rent, food) are the biggest category at 50%.',
        explanation:
          '50% needs (housing, food, utilities), 30% wants (entertainment, dining out), 20% savings/debt repayment. This is a popular framework but should be adjusted for income level.',
      },
      {
        type: 'tf',
        q: 'An emergency fund should cover 3-6 months of INCOME, not expenses.',
        options: ['True', 'False'],
        answer: 1,
        hint: 'What matters in an emergency is covering what you spend, not what you earn.',
        explanation:
          "False. Emergency funds should cover 3–6 months of EXPENSES, not income. Since expenses are usually less than income, this means you need less than you might think.",
      },
      {
        type: 'mc',
        q: "Which is the most accurate definition of 'net worth'?",
        options: [
          'Annual income minus annual taxes',
          'Total assets minus total liabilities',
          'Cash and savings account balances only',
          'Monthly income multiplied by 12',
        ],
        answer: 1,
        hint: 'Net worth is a snapshot of everything you own minus everything you owe.',
        explanation:
          'Net worth = Total assets (home value, investments, cash, car) minus total liabilities (mortgage, student loans, credit card debt). It\'s the most complete snapshot of financial health.',
      },
      {
        type: 'scenario',
        q: "You have $10,000 in credit card debt at 22% APR and $10,000 in a savings account earning 4.5% APY. What's the mathematically optimal move?",
        options: [
          'Keep savings intact for emergencies, make minimum card payments',
          "Use savings to pay off the credit card — you lose 17.5% net by not doing so",
          'Invest the savings in stocks for higher potential returns',
          'Split: pay $5K off the card, keep $5K in savings',
        ],
        answer: 1,
        hint: 'Compare the guaranteed return of paying off debt vs the guaranteed return of the savings account.',
        explanation:
          'Paying off 22% APR debt is equivalent to a guaranteed 22% return. Keeping it in a 4.5% savings account costs you 17.5% net. Unless you have zero emergency fund, paying off high-interest debt first is almost always optimal.',
      },
    ],
  },
  {
    id: 'interest',
    title: 'Interest & Credit',
    icon: '🏦',
    color: '#FF3D7F',
    description: 'Compound interest, APR vs APY & credit scores',
    xpReward: 150,
    questions: [
      {
        type: 'mc',
        q: 'You invest $5,000 at 8% annually, compounded monthly. Using A = P(1 + r/n)^(nt), what is the approximate value after 10 years?',
        options: ['$10,795', '$11,023', '$10,000', '$9,400'],
        answer: 1,
        hint: 'n=12 (monthly), t=10 years. Monthly compounding beats annual compounding.',
        explanation:
          'A = 5000(1 + 0.08/12)^(120) ≈ $11,023. Monthly compounding yields more than annual (which would give ~$10,795) because interest earns interest more frequently.',
      },
      {
        type: 'mc',
        q: 'Your credit card states 24% APR compounded daily. What is the approximate APY?',
        options: ['24.0%', '26.0%', '27.1%', '22.9%'],
        answer: 2,
        hint: 'APY = (1 + APR/365)^365 − 1. Daily compounding significantly increases the effective rate.',
        explanation:
          'APY = (1 + 0.24/365)^365 − 1 ≈ 27.1%. Daily compounding significantly increases the effective rate above the stated APR. This is why credit card debt grows so fast.',
      },
      {
        type: 'scenario',
        q: 'Alex has a 580 credit score. He applies for a $300,000 mortgage. Compared to someone with a 760 score, he will likely:',
        options: [
          "Get the same rate — lenders can't discriminate by credit score",
          "Pay 1-3% higher interest, costing $50,000–$150,000+ more over 30 years",
          'Be denied automatically at any major bank',
          'Pay a slightly higher origination fee but same rate',
        ],
        answer: 1,
        hint: 'A 1% difference in mortgage rate on $300K over 30 years = roughly $60,000+ in extra interest.',
        explanation:
          'Credit scores dramatically affect mortgage rates. A 580 vs 760 difference can mean 1.5–3% higher APR. On a $300K 30-year mortgage, that\'s $100K+ in extra interest. This is why building credit early matters enormously.',
      },
      {
        type: 'mc',
        q: 'Which factor has the LARGEST weight in calculating a FICO credit score?',
        options: [
          'Credit utilization (30%)',
          'Payment history (35%)',
          'Length of credit history (15%)',
          'Credit mix (10%)',
        ],
        answer: 1,
        hint: 'The single most impactful thing you can do for your credit score is always pay on time.',
        explanation:
          'Payment history is the single largest factor at 35%. Even one 30-day late payment can drop your score significantly. Always pay at least the minimum on time.',
      },
      {
        type: 'tf',
        q: 'A 15-year mortgage always costs less in total interest than a 30-year mortgage at the same interest rate.',
        options: ['True', 'False'],
        answer: 0,
        hint: 'Think about how long interest is accruing on the principal balance.',
        explanation:
          'True. A 15-year mortgage has a much shorter amortization period. Even though monthly payments are higher, you pay far less total interest because the principal is paid down much faster.',
      },
    ],
  },
  {
    id: 'etfs',
    title: 'ETFs & Diversification',
    icon: '🌐',
    color: '#00C9FF',
    description: 'Index funds, expense ratios & portfolio theory',
    xpReward: 150,
    questions: [
      {
        type: 'mc',
        q: 'An ETF has an expense ratio of 0.03% vs an actively managed fund at 1.2%. On $100,000 over 30 years at 8% growth, the difference in fees is approximately:',
        options: ['$3,000', '$35,000+', '$12,000', '$1,170'],
        answer: 1,
        hint: 'Fees compound over time. A small annual difference grows massively over 30 years.',
        explanation:
          'The compounding effect of fees is massive. The ETF costs ~$90/yr vs $1,200/yr initially, but as the portfolio grows, the gap widens. Over 30 years, the fee difference compounds to $35,000–$50,000+ in lost returns.',
      },
      {
        type: 'mc',
        q: 'What is the key difference between systematic risk and unsystematic risk?',
        options: [
          'Systematic risk can be diversified away; unsystematic cannot',
          'Unsystematic risk can be diversified away; systematic (market) risk cannot',
          'Both types can be eliminated with a 500+ stock portfolio',
          'Systematic risk only affects government bonds',
        ],
        answer: 1,
        hint: 'Systematic = market-wide. Unsystematic = company-specific. Only one can be diversified away.',
        explanation:
          'Unsystematic (company-specific) risk can be diversified away by holding many uncorrelated assets. Systematic risk (recessions, interest rate changes) affects the entire market and cannot be diversified away — only hedged.',
      },
      {
        type: 'scenario',
        q: 'Portfolio A: 100% US large-cap stocks. Portfolio B: 60% US stocks, 25% international, 10% bonds, 5% REITs. In a US market crash, which performs better and why?',
        options: [
          'Portfolio A — concentrated bets generate higher returns',
          'Portfolio B — diversification reduces correlated loss',
          'They perform identically — global markets always move together',
          'Portfolio A — large caps are more stable than mixed assets',
        ],
        answer: 1,
        hint: 'Diversification across asset classes reduces how much any single crash hurts the overall portfolio.',
        explanation:
          'Portfolio B benefits from diversification. While global markets correlate during crises, international stocks, bonds, and REITs often cushion US-specific downturns. Modern Portfolio Theory shows uncorrelated assets reduce overall portfolio volatility.',
      },
      {
        type: 'tf',
        q: 'A mutual fund and an ETF tracking the same index will always produce identical returns for investors.',
        options: ['True', 'False'],
        answer: 1,
        hint: 'Think about expense ratios, tax efficiency, and trading mechanics.',
        explanation:
          'False. ETFs typically have lower expense ratios, are more tax-efficient (due to in-kind redemptions), and trade intraday. Mutual funds may have sales loads, higher minimums, and different tax treatment. Returns can differ meaningfully over time.',
      },
      {
        type: 'mc',
        q: "What does 'rebalancing' a portfolio mean?",
        options: [
          'Selling all underperforming assets and buying top performers',
          'Restoring target asset allocation percentages after market movements drift them',
          'Moving 100% to cash during market downturns',
          'Diversifying into more asset classes every year',
        ],
        answer: 1,
        hint: "If stocks surge and become 75% of your portfolio when your target was 60%, you'd sell some stocks to rebalance.",
        explanation:
          "Rebalancing means restoring your target allocation (e.g., 60/40 stocks/bonds) after market movements cause drift. If stocks surge to 75%, you'd sell some stocks and buy bonds to return to 60/40. This forces disciplined 'sell high, buy low' behavior.",
      },
    ],
  },
]

export const DAILY_CHALLENGE = {
  id: 'daily_001',
  date: new Date().toDateString(),
  xpReward: 75,
  question: {
    type: 'mc',
    q: "You receive a $5,000 bonus. You have no high-interest debt. Which allocation best follows established wealth-building principles?",
    options: [
      'Spend it all — you earned it',
      '$1,000 emergency fund top-up, $4,000 to index fund ETF',
      '$5,000 in a single hot stock tip from a friend',
      '$5,000 in a savings account at 0.1% APY',
    ],
    answer: 1,
    hint: 'Think: emergency fund first, then tax-advantaged/low-cost investing.',
    explanation:
      'Financial best practices: maintain 3–6 months of expenses as emergency fund, then invest in diversified low-cost index funds. Single stock tips are gambling; low-yield savings accounts destroy wealth to inflation.',
  },
}
