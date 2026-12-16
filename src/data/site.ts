import surplus from '../assets/surplus.webp';
import oddsville from '../assets/oddsville.webp';
import snapHome from '../assets/snapcap-home.webp';
import snapBuy from '../assets/snapcap-buy.webp';
import snapSpotted from '../assets/snapcap-spotted.webp';

export const site = {
  name: 'Siddhant Kulkarni',
  handle: 'siddhant.kulkarni',
  title: 'Siddhant Kulkarni, agents that handle money and keys',
  description:
    'Siddhant Kulkarni builds agents that handle money and keys, then ships them. Surplus, Oddsville, SnapCap and open source work across Base, Hedera, Ethereum and Solana.',
  url: 'https://portfolio-siddhant-kulkarnis-projects.vercel.app',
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
];
