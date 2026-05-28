export const SITE_CONFIG = {
  name: 'CyberPunks',
  description: '10,000 unique cyberpunk NFTs living on the Ethereum blockchain. Each NFT grants access to exclusive utilities and the CyberPunks DAO.',
  url: 'https://cyberpunks-nft.vercel.app',
  twitter: 'CyberPunksNFT',
  discord: 'discord.gg/cyberpunks',
  opensea: 'opensea.io/collection/cyberpunks',
}

export const MINT_CONFIG = {
  price: '0.05',
  currency: 'ETH',
  maxPerWallet: 5,
  maxSupply: 10000,
  currentSupply: 8420,
}

export const NFTS = [
  { id: 1, name: 'CyberPunk #001', rarity: 'Legendary', image: '/images/nft-1.png' },
  { id: 2, name: 'CyberPunk #042', rarity: 'Epic', image: '/images/nft-2.png' },
  { id: 3, name: 'CyberPunk #133', rarity: 'Rare', image: '/images/nft-3.png' },
  { id: 4, name: 'CyberPunk #007', rarity: 'Legendary', image: '/images/nft-4.png' },
  { id: 5, name: 'CyberPunk #256', rarity: 'Common', image: '/images/nft-5.png' },
  { id: 6, name: 'CyberPunk #512', rarity: 'Rare', image: '/images/nft-6.png' },
  { id: 7, name: 'CyberPunk #999', rarity: 'Epic', image: '/images/nft-7.png' },
  { id: 8, name: 'CyberPunk #333', rarity: 'Common', image: '/images/nft-8.png' },
  { id: 9, name: 'CyberPunk #777', rarity: 'Legendary', image: '/images/nft-9.png' },
  { id: 10, name: 'CyberPunk #666', rarity: 'Epic', image: '/images/nft-10.png' },
]

export const ROADMAP = [
  { phase: 'Phase 1', title: 'Genesis Mint', description: 'Launch of 10,000 CyberPunks NFTs. Community building and social media growth.', status: 'completed' },
  { phase: 'Phase 2', title: 'Staking & Rewards', description: 'NFT staking platform launch. Holders earn $PUNK tokens daily.', status: 'completed' },
  { phase: 'Phase 3', title: 'Metaverse Integration', description: 'CyberPunks metaverse land acquisition and 3D avatar deployment.', status: 'active' },
  { phase: 'Phase 4', title: 'DAO Governance', description: 'Launch of CyberPunks DAO. Community votes on treasury and roadmap.', status: 'upcoming' },
  { phase: 'Phase 5', title: 'P2E Game', description: 'Play-to-earn game with NFT characters and $PUNK rewards.', status: 'upcoming' },
]

export const TEAM = [
  { name: 'NeonGhost', role: 'Founder & Artist', twitter: 'neonghost', avatar: '/images/team-1.png' },
  { name: 'CyberDev', role: 'Lead Developer', twitter: 'cyberdev', avatar: '/images/team-2.png' },
  { name: 'PixelQueen', role: 'Community Manager', twitter: 'pixelqueen', avatar: '/images/team-3.png' },
  { name: 'BlockchainX', role: 'Smart Contract Dev', twitter: 'blockchainx', avatar: '/images/team-4.png' },
]

export const FAQ = [
  { question: 'What is the mint price?', answer: 'The mint price is 0.05 ETH per NFT. You can mint up to 5 NFTs per transaction.' },
  { question: 'How many NFTs can I mint?', answer: 'Each wallet can mint up to 5 NFTs total. There is a maximum supply of 10,000 CyberPunks.' },
  { question: 'What blockchain is this on?', answer: 'CyberPunks is an ERC-721 NFT collection on the Ethereum blockchain.' },
  { question: 'What utilities do holders get?', answer: 'Holders get access to the CyberPunks DAO, staking rewards, metaverse land, exclusive airdrops, and P2E game access.' },
  { question: 'When is the reveal?', answer: 'NFTs will be revealed 24 hours after the mint concludes.' },
  { question: 'Is this a rug pull?', answer: 'No. The smart contract is audited by CertiK, team is doxxed, and liquidity will be locked for 2 years.' },
]

// Simple ERC-721 ABI for minting
export const MINT_ABI = [
  {
    inputs: [{ name: 'quantity', type: 'uint256' }],
    name: 'mint',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'totalSupply',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'maxSupply',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'mintPrice',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
]
