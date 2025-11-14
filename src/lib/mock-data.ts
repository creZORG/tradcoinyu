
export const USERS = [
  { id: 1, name: "Satoshi", handle: "@satoshi", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", points: 152030, rankChange: 0, rank: 1 },
  { id: 2, name: "Vitalik", handle: "@vitalik", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e", points: 125010, rankChange: 2 },
  { id: 3, name: "Gavin", handle: "@gavin", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f", points: 110500, rankChange: -1 },
  { id: 4, name: "Charles", handle: "@charles", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a", points: 98000, rankChange: 5 },
  { id: 5, name: "Anatoly", handle: "@anatoly", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704b", points: 97500, rankChange: -2 },
  { id: 6, name: "Silvio", handle: "@silvio", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704c", points: 85200, rankChange: 0 },
  { id: 7, name: "Pplpleasr", handle: "@pplpleasr", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704g", points: 75000, rankChange: 10 },
  { id: 8, name: "Cobie", handle: "@cobie", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704h", points: 68000, rankChange: -3 },
  { id: 9, name: "Loomdart", handle: "@loomdart", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704i", points: 52100, rankChange: 7 },
  { id: 10, name: "3LAU", handle: "@3lau", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704j", points: 45000, rankChange: 1 },
];

export const POINT_DATA = [
  { name: 'Jan', points: 4000 },
  { name: 'Feb', points: 3000 },
  { name: 'Mar', points: 5000 },
  { name: 'Apr', points: 4500 },
  { name: 'May', points: 6000 },
  { name: 'Jun', points: 7500 },
  { name: 'Jul', points: 8500 },
];

export const RECENT_ACTIVITIES = [
  { icon: "crown", title: "Achieved Top 10 Rank", description: "Climbed to the top of the leaderboard.", points: 5000 },
  { icon: "test-tube", title: "Deployed Smart Contract", description: "Your contract is live on the testnet.", points: 1500 },
  { icon: "users", title: "Referred 5 New Users", description: "Thanks for growing the community!", points: 2500 },
];

export const TASKS = [
    {
      category: "Testnet & Staking",
      items: [
        { title: "Claim from Testnet Faucet", description: "Get testnet $TRAD to start.", points: 100, completed: true, href: "/faucet" },
        { title: "Make a Transfer", description: "Send testnet $TRAD to another address.", points: 200, completed: true, href: "/transfer" },
        { title: "Stake Your $TRAD", description: "Help secure the network by staking tokens.", points: 500, completed: false, href: "/stake" },
        { title: "Claim Staking Rewards", description: "Collect the rewards your stake has generated.", points: 300, completed: false, href: "/stake" },
        { title: "Unstake a Portion of Your $TRAD", description: "Practice withdrawing your staked tokens.", points: 150, completed: false, href: "/stake" },
        { title: "Vote on a Governance Proposal", description: "Use your staked tokens to influence the future.", points: 1000, completed: false, href: "/governance" },
      ],
    },
    {
      category: "DeFi Actions",
      items: [
        { title: "Swap Tokens on TradSwap", description: "Use our native testnet AMM to swap tokens.", points: 250, completed: true, href: "/swap" },
        { title: "Provide Liquidity", description: "Add liquidity to a pool on TradSwap.", points: 750, completed: false, href: "/liquidity" },
        { title: "Remove Liquidity", description: "Remove a portion of your liquidity from a pool.", points: 200, completed: false, href: "/liquidity" },
        { title: "Farm Your LP Tokens", description: "Stake your LP tokens to earn bonus rewards.", points: 1000, completed: false, href: "/farm" },
        { title: "Create a New Governance Proposal", description: "Submit a proposal for the community to vote on.", points: 2500, completed: false, href: "/governance" },
      ],
    },
    {
      category: "Mainnet Missions (Polygon)",
      items: [
        { title: "Mint 'Early Adopter' NFT", description: "Mint a special NFT on Polygon PoS. (Requires real MATIC)", points: 2500, completed: false, href: "#" },
        { title: "Bridge assets to TradCoin", description: "Use our official bridge to move assets. (Coming Soon)", points: 2000, completed: false, href: "#" },
      ],
    },
     {
      category: "Development",
      items: [
        { title: "Deploy a Smart Contract", description: "Deploy a simple smart contract to the testnet.", points: 5000, completed: false, href: "#" },
      ]
    }
  ];
  
  export const TASKS_CATEGORIES = [
    {
        name: "Testnet",
        icon: "test-tube"
    },
    {
        name: "DeFi Actions",
        icon: "git-merge"
    },
    {
        name: "Mainnet Missions (Polygon)",
        icon: "zap"
    },
    {
        name: "Community",
        icon: "message-circle"
    }
  ]
