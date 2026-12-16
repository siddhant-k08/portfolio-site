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
