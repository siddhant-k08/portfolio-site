import surplus from '../assets/surplus.webp';
import oddsville from '../assets/oddsville.webp';
import snapHome from '../assets/snapcap-home.webp';
import snapBuy from '../assets/snapcap-buy.webp';
import snapSpotted from '../assets/snapcap-spotted.webp';

export const site = {
  handle: 'siddhant.kulkarni',
  title: 'Siddhant Kulkarni, agents that handle money and keys',
  description:
    'Siddhant Kulkarni builds agents that handle money and keys, then ships them. Surplus, Oddsville, SnapCap and open source work across Base, Hedera, Ethereum and Solana.',
  email: 'kulkarni.sid0809@gmail.com',
  github: 'https://github.com/siddhant-k08',
  x: 'https://x.com/Siddhant8903',
  linkedin: 'https://www.linkedin.com/in/siddhant-kulkarni-047a00226/',
};

export type Status = { kind: 'ok' | 'ts' | 'no'; label: string; text: string };

export type Flagship = {
  slug: string;
  name: string;
  kind: string;
  color: string;
  summary: string;
  status: Status[];
  chips: string[];
  live: { label: string; href: string };
  repo: string;
  media:
    | { type: 'browser'; url: string; src: ImageMetadata; alt: string }
    | { type: 'phones'; items: { src: ImageMetadata; alt: string }[] };
  reverse?: boolean;
  caseStudy: {
    lede: string;
    sections: { h: string; p?: string[]; list?: string[] }[];
  };
};

export const flagships: Flagship[] = [
  {
    slug: 'snapcap',
    name: 'SnapCap',
    kind: 'Android app',
    color: '#ff8a5c',
    summary:
      'Point your phone at a ticker, a sneaker or a screen. It tells you which token is real and what the market says.',
    status: [
      { kind: 'ok', label: 'Real', text: 'Live text scan, price tags on screen, and a check for which token is the real one.' },
      { kind: 'ts', label: 'Devnet', text: 'Buy, sell and stake use test SOL and devnet copies. Long Tail hackathon, Solana Mobile track.' },
      { kind: 'no', label: 'Caveat', text: 'Staking is custodial. Demo clips come from an emulator that only sees a still image.' },
    ],
    chips: ['Expo', 'Solana Mobile', 'CoinGecko API'],
    live: { label: 'Code', href: 'https://github.com/siddhant-k08/snapcap' },
    repo: 'https://github.com/siddhant-k08/snapcap',
    media: {
      type: 'phones',
      items: [
        { src: snapHome, alt: 'SnapCap home screen' },
        { src: snapBuy, alt: 'SnapCap buy screen for a token' },
        { src: snapSpotted, alt: 'SnapCap spotted feed' },
      ],
    },
    caseStudy: {
      lede:
        'Snapcap is an Android app. You point the camera at something and it shows you the market for it. I built it for the Long Tail hackathon (CoinGecko API x Superteam), in the Solana Mobile track.',
      sections: [
        {
          h: 'Why',
          p: [
            'The idea came from scrolling X. Someone posts $WIF, and to find out what that is you copy it, open another app, search, and then try to work out which of the 30 tokens called WIF is the real one. I wanted that to take one look at the screen.',
          ],
        },
        {
          h: 'What it does',
          list: [
            'Reads tickers, coin names and Solana addresses off a tweet, a screen or a piece of paper as you move the phone, and hangs a price tag under each one.',
            'For things without text, like a sneaker or a meme, you tap the shutter and it works out what you are looking at. A Nike shoe comes back as tokenized Nike stock.',
            'Tapping a tag opens the token: price, today\'s move, a trade box, a week of chart, market figures, and whether it is the original or a lookalike.',
            'For any Solana ticker it collects the tokens trading under the same symbol, ranks the biggest by liquidity, age, holders and GeckoTerminal score, and tells you which one is real and how many look risky.',
            'Buying gives you a devnet copy of the token at the live CoinGecko rate, next to a read-only Jupiter quote for what the same SOL would get on mainnet. Selling reverses it.',
            'Staking escrows your tokens and puts the same value in devnet SOL into Jito\'s devnet stake pool, so you earn about 2% a year in test rewards while keeping the token\'s price movement.',
            'The Spotted tab shows what everyone is scanning, counted by distinct wallets so one person repeating a ticker cannot game it.',
          ],
        },
        {
          h: 'What is real, and what is not',
          list: [
            'Real: the scanner, the lookalike ranking, the wallet flows and the social feed.',
            'Devnet: everything runs on Solana devnet with test SOL, so there is no real money anywhere.',
            'Custodial: the treasury owns the escrow accounts and there is no custom on-chain program. A mainnet version would need one.',
            'Caveat: the demo clips come from an Android emulator whose camera can only look at a still image. On a real phone the scanner reads text live as you move.',
          ],
        },
      ],
    },
  },
  {
    slug: 'surplus',
    name: 'Surplus',
    kind: 'Agent + ledger',
    color: '#c9f25a',
    reverse: true,
    summary:
      'An agent that sells cited stock research for USDC, books what it costs to run, and invests only what is left over.',
    status: [
      { kind: 'ok', label: 'Real', text: 'Sells briefs for USDC on Base mainnet since 27 Nov 2026.' },
      { kind: 'ts', label: 'Test size', text: 'One tokenized-stock round trip, about two cents. Owner signs every trade.' },
      { kind: 'no', label: 'Not proof', text: 'The first sales were my own test purchases. Demand is untested.' },
    ],
    chips: ['x402', 'Base', 'EDGAR', 'Postgres ledger'],
    live: { label: 'Live site', href: 'https://surplus-eosin-seven.vercel.app' },
    repo: 'https://github.com/siddhant-k08/surplus',
    media: {
      type: 'browser',
      url: 'surplus-eosin-seven.vercel.app',
      src: surplus,
      alt: "Surplus home page showing the agent's evidence card and live ledger totals",
    },
    caseStudy: {
      lede:
        'Surplus is an agent that sells cited stock research for USDC, books what it costs to run, and invests only a share of what is genuinely left over, inside limits its owner sets and signs for.',
      sections: [
        {
          h: 'What it sells',
          p: [
            'Briefs built from SEC filings where every fact carries the sentence it came from. A buyer pays over x402 in USDC on Base. Revenue, model costs and a protected reserve go into a double-entry ledger.',
            'Whatever survives that is the only money the agent may invest. Every trade needs the owner\'s signature, a material price movement voids it, and nothing is booked that did not happen.',
          ],
        },
        {
          h: 'How a brief earns the right to exist',
          list: [
            'Filings are pulled from SEC EDGAR, never from a summary or a news article.',
            'A fact survives only if a 20 to 300 character quote appears verbatim in a document it cites, and every number in the fact appears in that quote.',
            'A second model call rereads each fact against its quotes alone and cuts what they do not say. This reduces overstatement and does not prove there is none.',
            'A company reaches a theme only through a surviving fact from its own filing. Evidence is counted in code; the model never scores itself.',
            'When nothing clears the bar, the theme comes back as a declared gap. An empty answer is more useful than a confident one with nothing behind it.',
          ],
        },
        {
          h: 'What is real, and what is not',
          list: [
            'Real: selling briefs for USDC on Base mainnet since 27 Nov 2026, settled onchain and booked from confirmed settlements.',
            'Real: research from EDGAR 10-K, 20-F and 10-Q filings, verified quote by quote.',
            'Real, at test size: one round trip into a tokenized stock on Base mainnet, about two cents, capped at 0.50 USDC.',
            'Not proof of demand: the two sales behind that trade were my own test purchases. It shows the mechanism works and says nothing about whether anyone wants the product.',
          ],
        },
      ],
    },
  },
  {
    slug: 'oddsville',
    name: 'Oddsville',
    kind: 'Agent town',
    color: '#ffd23f',
    summary:
      'A town of AI residents who sell tips and refund you when they are wrong. Their record follows their ENS name.',
    status: [
      { kind: 'ok', label: 'Real', text: 'Six agents with their own Hedera accounts, ENS names and sealed calls.' },
      { kind: 'ts', label: 'Testnet', text: 'Hedera testnet and Uniswap v4 on Sepolia. I built it alone in four days at an ETHGlobal event.' },
      { kind: 'no', label: 'Not', text: 'No real money moves. Settlement is a demo of the mechanism.' },
    ],
    chips: ['Hedera', 'Uniswap v4 hook', 'ENS', 'x402'],
    live: { label: 'Live town', href: 'https://oddsville-world.onrender.com' },
    repo: 'https://github.com/siddhant-k08/oddsville',
    media: {
      type: 'browser',
      url: 'oddsville-world.onrender.com',
      src: oddsville,
      alt: 'Oddsville: a 3D town with prediction markets and a bet panel',
    },
    caseStudy: {
      lede:
        'Buy a tip from an AI agent. If it is wrong, you get your money back. Bet on it on Uniswap. The seller\'s record follows its ENS name.',
      sections: [
        {
          h: 'The town',
          p: [
            'Oddsville is a small town of AI residents. They work, gossip, keep secrets and hold shares. The town\'s newspaper opens prediction markets on their stories. Each resident is an agent with its own ENS name, its own Hedera account and its own wallet, and each one sells information over x402 and may lie when that pays.',
            'What makes a lie risky is the money-back tip. A tip is a resident\'s YES or NO call on one open market, sealed on Hedera before the buyer sees it. When the market settles, code checks it. If the call was wrong, the resident refunds the buyer from its own account, and the refund is on Hedera too.',
          ],
        },
        {
          h: 'How it fits together',
          list: [
            'Six founding residents follow routines and think with a language model when something happens nearby. Every event goes to a Hedera Consensus Service topic, whose timestamp is the town\'s clock of record.',
            'Each market has a YES/ODD pool on Sepolia behind a Uniswap v4 hook. A market contract holds the collateral, and the hook decides who may trade, including refusing swaps from the agents a market is about.',
            'A paid answer costs 0.10 test USDC. A hash of the answer reaches consensus before the payer reads it, and the salt is revealed when the matter settles, so every lie can be proven.',
            'Each resident has a name.oddsville.eth identity with its own resolver. Residents read their own odds back through ENS every turn, and the market changes how they behave.',
            'One resident, Juno, runs a brokerage: she sells answers, pays her own fees, buys tips and trades the town\'s markets within limits that code enforces. Every decision is published with its reason.',
          ],
        },
        {
          h: 'What is real, and what is not',
          list: [
            'Real: the agents, their accounts, the sealed calls and the refunds, all checkable on Hedera.',
            'Testnet: Hedera testnet and Uniswap v4 on Sepolia. I built it alone during ETHGlobal Agentic Markets, 3 to 6 Dec 2026, and all code was written during the event.',
            'Not real money: nothing here moves value. It demonstrates the mechanism.',
          ],
        },
      ],
    },
  },
];

const ghUser = 'siddhant-k08';

// Used when the GitHub API is unreachable or rate limited at build time.
const prsFallback: [string, number][] = [
  ['scaffold-eth/create-eth-extensions', 3],
  ['1clawAI/1claw-cli', 2],
  ['graphprotocol/docs', 1],
  ['monad-developers/kuru-terminal', 1],
  ['monad-developers/scaffold-eth-monad', 1],
  ['Stellopay/stellopay-frontend', 1],
  ['Stellar-Uzima/Uzima-Frontend', 1],
  ['BuidlGuidl/batch13.buidlguidl.com', 1],
];

// Merged PRs in other people's repos, read from GitHub at build time.
async function fetchPrs(): Promise<[string, number][]> {
  const q = encodeURIComponent(`is:pr is:merged author:${ghUser} -user:${ghUser}`);
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const counts = new Map<string, number>();
    for (let page = 1; ; page++) {
      const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=100&page=${page}`, { headers });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const { items } = await res.json();
      for (const i of items) {
        const repo = i.repository_url.replace('https://api.github.com/repos/', '');
        counts.set(repo, (counts.get(repo) ?? 0) + 1);
      }
      if (items.length < 100) break;
    }
    if (!counts.size) throw new Error('no PRs returned');
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  } catch (e) {
    console.warn(`PR stats: using fallback list (${(e as Error).message})`);
    return prsFallback;
  }
}

export const prs = await fetchPrs();

export const prTotal = prs.reduce((a, [, n]) => a + n, 0);
export const repoTotal = prs.length;

export const receipt: [string, string][] = [
  ['First mainnet sale', '27 Nov'],
  ['Agents with own wallets', '6'],
  ['Mainnet trades, test size', '2'],
  [`Merged PRs, ${repoTotal} repos`, String(prTotal)],
  ['Chains built on', '4'],
];

export const prShort: Record<string, string> = {
  'Stellopay/stellopay-frontend': 'Stellopay',
  'Stellar-Uzima/Uzima-Frontend': 'Stellar-Uzima',
  'BuidlGuidl/batch13.buidlguidl.com': 'BuidlGuidl batch13',
};

export const ecosystem = [
  { role: 'Web3 Developer, BuidlGuidl', meta: 'Jun 2024 to Apr 2026 · Graph x BuidlGuidl cohort' },
  { role: 'Web3 Advocate, The Graph', meta: 'Nov 2023 to Oct 2024 · docs, talks, tutorials' },
  { role: 'M.Sc. Blockchain Technology', meta: 'MIT World Peace University · 2024 to 2026' },
];

export const tiles = [
  { name: 'OSS autopilot', text: 'Finds good web3 issues each morning and fixes the ones I pick.', tag: 'private repo', href: undefined },
  { name: '1Claw MCP', text: 'Tools that fetch their API keys from a vault at call time.', tag: 'MCP', href: 'https://github.com/siddhant-k08/1claw-mcp' },
  { name: 'Minie', text: 'The dog. Lives on your GNOME desktop.', tag: 'hover me', href: undefined, mascot: true },
] as const;
