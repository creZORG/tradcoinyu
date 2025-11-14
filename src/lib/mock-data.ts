export const chartData = [
  { name: 'Jan', points: 400 },
  { name: 'Feb', points: 300 },
  { name: 'Mar', points: 600 },
  { name: 'Apr', points: 800 },
  { name: 'May', points: 500 },
  { name: 'Jun', points: 700 },
  { name: 'Jul', points: 1337 },
];

export const recentActivities = [
  { description: "Completed 'Follow on Twitter' task", points: 50, time: '2h ago' },
  { description: 'Joined the Discord community', points: 100, time: '1d ago' },
  { description: 'Deployed a testnet contract', points: 500, time: '3d ago' },
];

export const leaderboardData = [
  { rank: 1, name: 'Satoshi', points: 13370, avatar: '/avatars/01.png' },
  { rank: 2, name: 'Vitalik', points: 12500, avatar: '/avatars/02.png' },
  { rank: 3, name: 'Gavin', points: 11800, avatar: '/avatars/03.png' },
  { rank: 4, name: 'Charles', points: 11200, avatar: '/avatars/04.png' },
  { rank: 5, name: 'Anatoly', points: 10500, avatar: '/avatars/05.png' },
  { rank: 6, name: 'Silvio', points: 9800, avatar: '/avatars/06.png' },
  { rank: 7, name: 'Justin', points: 9200, avatar: '/avatars/07.png' },
  { rank: 8, name: 'Emin', points: 8500, avatar: '/avatars/08.png' },
  { rank: 9, name: 'Sergey', points: 7800, avatar: '/avatars/09.png' },
  { rank: 10, name: 'Andre', points: 7100, avatar: '/avatars/10.png' },
];

export const tasks = [
  {
    category: 'Testnet & Staking',
    items: [
      {
        title: 'Claim from Faucet',
        points: 50,
        completed: true,
        description: 'Receive testnet TRAD tokens from the public faucet to start interacting with the network.',
      },
      {
        title: 'Stake TRAD',
        points: 200,
        completed: true,
        description: 'Stake your testnet TRAD with a validator to help secure the network and earn rewards.',
      },
      {
        title: 'Send a Transaction',
        points: 50,
        completed: false,
        description: 'Send testnet TRAD tokens to another wallet address on the testnet.',
      },
      {
        title: 'Claim Staking Rewards',
        points: 150,
        completed: false,
        description: 'Claim the TRAD rewards you have earned from staking with a validator.',
      },
    ],
  },
  {
    category: 'DeFi Actions',
    items: [
      {
        title: 'Swap on TradSwap',
        points: 100,
        completed: true,
        description: 'Perform a token swap on the native testnet AMM, TradSwap.',
      },
      {
        title: 'Provide Liquidity',
        points: 300,
        completed: false,
        description: 'Add liquidity to a TRAD/ETH pool on the testnet AMM to earn trading fees.',
      },
      {
        title: 'Borrow Assets',
        points: 250,
        completed: false,
        description: 'Use your TRAD as collateral to borrow a test stablecoin from our lending protocol.',
      },
      {
        title: 'Repay a Loan',
        points: 100,
        completed: false,
        description: 'Repay your outstanding debt on the testnet lending protocol.',
      },
    ],
  },
  {
    category: 'Mainnet Missions (Polygon)',
    items: [
      {
        title: 'Mint Early Adopter NFT',
        points: 1000,
        completed: false,
        description: 'Mint a special, limited edition NFT on the Polygon mainnet to prove you were here early. Requires real MATIC.',
        isMainnet: true,
      },
      {
        title: 'Bridge to Testnet',
        points: 400,
        completed: false,
        description: 'Simulate bridging a small amount of assets from Polygon to the TradCoin testnet.',
        isMainnet: true,
      },
      {
        title: 'Social Share',
        points: 150,
        completed: false,
        description: 'Make a public post on Twitter/X with your Polygon address and the #TradCoin hashtag.',
        isMainnet: true,
      },
    ],
  },
  {
    category: 'Governance',
    items: [
      {
        title: 'Vote on a Proposal',
        points: 200,
        completed: false,
        description: 'Use your staked TRAD to vote on a live governance proposal in the TradCoin DAO.',
      },
      {
        title: 'Delegate Voting Power',
        points: 100,
        completed: false,
        description: 'Delegate your voting power to a community member you trust to vote on your behalf.',
      },
    ],
  },
  {
    category: 'Community',
    items: [
      {
        title: 'Join our Discord',
        points: 100,
        completed: true,
        description: 'Become an active member of our Discord community.',
      },
      {
        title: 'Follow on Twitter',
        points: 50,
        completed: true,
        description: 'Follow our official Twitter/X account for the latest updates.',
      },
    ],
  },
];
