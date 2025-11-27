
import { Airdrop } from './types';

export const SAMPLE_AIRDROPS: Airdrop[] = [
  {
    id: '1',
    name: 'Metamask',
    ticker: 'MASK',
    type: 'Wallet',
    chain: '-',
    status: 'Upcoming',
    difficulty: 'Medium',
    potential: '$$$$',
    description: 'The most popular wallet. Use the Swap and Bridge features within the wallet.',
    tasks: ['Internal Swap', 'Portfolio Dapp', 'Bridge Feature'],
    imageUrl: 'https://avatars.githubusercontent.com/u/11744586?s=200&v=4',
    websiteUrl: 'https://metamask.io/',
  },
  {
    id: '2',
    name: 'Base',
    ticker: 'BASE',
    type: 'L2',
    chain: 'Base',
    status: 'Rumored',
    difficulty: 'High',
    potential: '$$$$',
    description: 'Coinbase L2. While they said no token, history suggests otherwise.',
    tasks: ['Mint "Based" NFTs', 'Activity on Aerodrome', 'Social tasks'],
    imageUrl: 'https://avatars.githubusercontent.com/u/108554348?s=200&v=4',
    websiteUrl: 'https://www.base.org/',
  },
  {
    id: '3',
    name: 'Toki Finance',
    ticker: 'TOKI',
    type: 'Cross-chain',
    chain: 'Ethereum',
    status: 'Live',
    difficulty: 'Medium',
    potential: '$$$$',
    description: "IBC Cross-Chain Liquidity protocol backed by Japan's MUFG. The 'Toki Point Program' is LIVE.",
    about: "Toki Finance is a Cross-Chain Liquidity infrastructure protocol built on IBC (Inter-Blockchain Communication) technology. Unlike traditional insecure bridges (often hacked), Toki offers high-level security inheriting from Ethereum and Cosmos blockchains. Its main goal is to unify fragmented liquidity across various chains so users can swap native tokens with low slippage and instant finality.",
    potentialAnalysis: "Toki Finance is currently running the \"Toki Point Program\" on mainnet. Typically, projects with an explicit points system convert them to airdrop tokens in the future (TGE). Trusted by the biggest bank in Japan MUFG, etc (check to the website for more). and operating in a crucial sector (Infrastructure/Bridge), community allocation is predicted to be substantial.",
    tasks: [
      'Join their community Discord, complete verification, and obtain the appropriate Discord Role (to earn points from the role).',
      'Open the official Toki Finance website, then go to the "Transfer Now" section (You will go to the Point Program Dashboard).',
      'Connect your EVM wallet such as Metamask, OKX, Rabby, Keplr, etc.',
      'Transfer/Bridge assets (USDT, USDC, or ETH) from available networks like OP, BNB, ETH to the desired Chain.',
      '(Optional) Provide Liquidity (LP) in available pools to get a daily point boost.'
    ],
    strategyGuide: `MAXIMIZING TOKI FINANCE AIRDROP IN MAINNET PHASE

1) Understand TOKI Point Structure First
TOKI Points will be converted to $TOKI at the end of each Season. So, points are not just display numbers, they are your ticket to token allocation.

1. Point Sources
TOKI POINTS (Main)
Final accumulated points that determine your token allocation.
TOKI Points = Action Points + Loyalty Points

ACTION POINTS
Earned from daily activities like Transfer/Bridge and Liquidity Pool. Multiplied by Bonus Boost.
Action Points = (Transfer Pts + Pool Pts) × Bonus Boost

LOYALTY POINTS
Given for long-term contributions like Testnet, Role Discord, and Referral.
Loyalty Points = Testnet Pts + Role Pts + Referral Pts

2. Token Conversion ($TOKI)
At the end of the Season, the system compares your total points with all other participants. Below we will explain how to calculate your TOKI allocation:
TOKI Points : Total User Points = Your Share
Your Share × Current Season Allocation = Your $TOKI

3. Community Incentives Allocation
Total 120.000.000 $TOKI (12% supply) allocated for Community Incentives.

10.000.000 in Season 1 (Refine)
40.000.000 in Season 2 (Expand)
70.000.000 in Season 3 (Accelerate)

2) Preparation (5 minutes)
Prepare Wallet (MetaMask/Keplr/OKX) and ensure gas balance.
Connect wallet on the official site.
(Optional) Enter referral code GK6991 for Referral Boost.

3) Fastest Way: Transfer/Bridge
The bigger the transfer, the more Points you get.
In TOKI App, select Transfer menu. Choose From chain & To chain.
Select token (USDT/USDC/ETH) and amount.
Check fee & Confirm.
Transfer Points update automatically.
Formula: Volume USD × Active Boost = Transfer Points.
Example: Transfer $1,000 × Boost x1.2 = 1,200 Points.

4) Extra Way: Pool
Deposit liquidity. Points affected by: Deposit Timing, Lock Duration, Pool Demand. Daily update 00:30 UTC.

5) Maximize with Referral
Invitees: Earn a 5% Referral Boost. If there is a campaign, it becomes 10%.
Referrer: Referrer receives 20% of the invitees Action Points. This becomes 25% if there is a campaign. (Loyalty Points added every Wednesday).

6) Points Without Capital
Chase Roles in Discord (Junior, Advanced, Expert, etc). Role Points = Loyalty Points. Roles are awarded for being active and contributing to the community.

7) Buy $TOKI in ICO (Q4 2025)
Public sale on Ethereum Mainnet. 4 Tiered Rounds. No VC. Sell-out & Ranking bonuses.
Why profitable? Early price, potential token bonus, access to extra rewards.

8) Timeline & Expectations
Points → $TOKI at end of Season. Distribution/claim follows the ongoing phase and season (refer to the Tokenomics for “Community Incentives” details and phase schedules). Plans may change according to official updates. Always check official updates.

🔥 Simple Strategy for Speed
Focus on routine Transfers with reasonable amounts.
Choose cheap gas times.
Use Referral Boost.
Consider Pool if ready to commit.
Monitor Dashboard (SLA 15-30 mins).`,
    imageUrl: 'https://github.com/TokiFinance.png',
    websiteUrl: 'https://toki.finance/',
  },
  {
    id: '4',
    name: 'Rialo',
    ticker: 'RIALO',
    type: 'Infrastructure',
    chain: '-',
    status: 'Upcoming',
    difficulty: 'High',
    potential: '$$$$',
    description: 'Decentralized derivatives and prediction market aggregator focusing on Real World Assets.',
    tasks: ['Trade Volume', 'Provide Liquidity', 'Leaderboard'],
    imageUrl: 'https://cdn.prod.website-files.com/6883572e6ebf68cfe676dd65/6883572e6ebf68cfe676ddf8_Group%2014449.svg',
    websiteUrl: 'https://www.rialo.io/',
  }
];

export const MARQUEE_TEXT = "/// LATEST DROPS /// HUNT RESPONSIBLY /// WAGMI /// DONT GET REKT /// CHECK GAS FEES /// NEW PROTOCOLS DETECTED /// ";
