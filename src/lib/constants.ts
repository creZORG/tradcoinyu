export const TRADINTA_DESCRIPTION = `Tradinta is a comprehensive B2B marketplace meticulously engineered to be the digital backbone of Africa's manufacturing sector. At its core, the platform serves as a vital bridge, connecting verified African manufacturers directly with a continental network of buyers, distributors, and resellers. The fundamental mission is to dismantle the traditional barriers of trade—such as lack of market access, trust deficits, and inefficient payment systems—by providing a unified, data-driven ecosystem. For manufacturers, Tradinta is not just a listing service; it's a complete digital storefront, a lead generation engine, and a suite of growth tools designed to help them scale their operations from a local factory into a continental powerhouse. For buyers, it’s a trusted portal for sourcing quality-assured goods directly from the factory floor, ensuring transparency and competitive B2B pricing.`;

export const TOKEN_UTILITY_GOALS = `The specific goals for TradCoin utility are to incentivize platform participation on Tradinta, facilitate secure and low-cost transactions, reward quality contributions and positive behavior, and provide users with a tangible stake and governance rights in the ecosystem's future growth and direction.`;

const blockchainConceptList = [
  'Consensus mechanisms', 'Proof of Stake', 'Delegated Proof of Stake', 'Proof of Work', 'Byzantine Fault Tolerance', 'Validator nodes', 'Staking pools', 'Slashing conditions', 'Block production', 'Finality gadgets', 'Epochs and slots', 'Validator selection', 'MEV', 'Flashbots', 'Mempool design', 'Gossip protocols', 'Blockchain state', 'State roots', 'Merkle trees', 'Merkle Patricia trees', 'Account based models', 'UTXO models', 'Gas markets', 'EVM', 'EVM opcodes', 'EVM bytecode', 'Smart contract ABIs', 'Solidity', 'Vyper', 'Contract deployment pipelines', 'Chain ID systems', 'RPC endpoints', 'Light clients', 'Full nodes', 'Archive nodes', 'Sync algorithms', 'Snap sync', 'State sync', 'Interoperability', 'Bridging protocols', 'IBC', 'Cross chain messaging', 'Rollups', 'Optimistic rollups', 'ZK rollups', 'Fraud proofs', 'Validity proofs', 'Sequencers', 'DA layers', 'Blob transactions', 'Danksharding', 'Proto danksharding', 'Sidechains', 'Parachains', 'Substrate framework', 'Cosmos SDK', 'Tendermint', 'Polkadot relay chain', 'Layer 1 design', 'Layer 2 design', 'Token economics', 'Inflation schedules', 'Token emissions', 'Governance mechanisms', 'On chain governance', 'Off chain governance', 'DAO frameworks', 'Treasury management', 'Custodial wallets', 'Non custodial wallets', 'Key management', 'MPC wallets', 'HD wallets', 'BIP32', 'BIP39', 'BIP44', 'Security audits', 'Static analysis tools', 'Formal verification', 'Transaction simulation', 'Chain indexing', 'Event listeners', 'Node orchestration', 'Validator infrastructure', 'Monitoring stacks', 'Slashing protection modules', 'Key rotation', 'Network bootstrapping', 'Genesis file creation', 'Chain upgrades', 'Hard forks', 'Soft forks', 'Cryptographic primitives', 'SHA256', 'Keccak256', 'Secp256k1', 'BLS signatures', 'Threshold signatures', 'VRF', 'zkSNARKs', 'zkSTARKs', 'Pedersen commitments', 'Poseidon hash', 'Circuit design', 'Noir', 'Circom', 'Token standards', 'ERC20', 'ERC721', 'ERC1155', 'ERC4626', 'Metadata standards', 'Price oracles', 'Chainlink', 'TWAP oracles', 'On chain randomness', 'VRF based randomness', 'Treasury tokens', 'Stablecoin mechanics', 'Collateralization models', 'Liquid staking protocols', 'Restaking protocols', 'Eigenlayer', 'AVS systems', 'DeFi primitives', 'AMMs', 'Lending protocols', 'Derivatives on chain', 'Liquidation engines', 'Insurance funds', 'Yield aggregators', 'Fiat on ramps', 'Fiat off ramps', 'KYC modules', 'Compliance tooling', 'Fraud detection', 'Analytics pipelines', 'Block explorers', 'Indexers', 'Subgraphs', 'Infrastructure automation', 'CI CD for smart contracts', 'Development frameworks', 'Hardhat', 'Foundry', 'Truffle', 'Testing frameworks', 'Fork testing', 'Local devnets', 'Mainnet forking'
];

export const BLOCKCHAIN_CONCEPTS_STRING = blockchainConceptList.join(', ');

export const BLOCKCHAIN_CONCEPTS = [
  {
    category: "Consensus & Network",
    topics: ['Consensus mechanisms', 'Proof of Stake', 'Delegated Proof of Stake', 'Proof of Work', 'Byzantine Fault Tolerance', 'Validator nodes', 'Staking pools', 'Slashing conditions', 'Block production', 'Finality gadgets', 'Mempool design', 'Gossip protocols'],
    description: "The core protocols that allow decentralized networks to agree on the state of the blockchain, ensuring security and consistency without a central authority."
  },
  {
    category: "State & Data Structures",
    topics: ['Blockchain state', 'State roots', 'Merkle trees', 'Merkle Patricia trees', 'Account based models', 'UTXO models'],
    description: "The fundamental ways blockchains store and organize data, from transaction records to account balances, ensuring data integrity and efficient verification."
  },
  {
    category: "EVM & Smart Contracts",
    topics: ['EVM', 'EVM opcodes', 'EVM bytecode', 'Smart contract ABIs', 'Solidity', 'Vyper', 'Gas markets', 'Contract deployment pipelines'],
    description: "The virtual machine and programming languages that power decentralized applications, enabling complex, automated agreements on the blockchain."
  },
  {
    category: "Nodes & Clients",
    topics: ['Light clients', 'Full nodes', 'Archive nodes', 'Sync algorithms', 'Snap sync', 'State sync', 'RPC endpoints'],
    description: "The different types of software that participants run to interact with the blockchain, maintain the network, and validate transactions."
  },
  {
    category: "Scalability & Interoperability",
    topics: ['Rollups', 'Optimistic rollups', 'ZK rollups', 'Sidechains', 'DA layers', 'Blob transactions', 'Danksharding', 'Bridging protocols', 'IBC', 'Cross chain messaging'],
    description: "Solutions designed to increase transaction throughput (Layer 2s) and enable communication and asset transfer between different blockchains."
  },
  {
    category: "Frameworks & Ecosystems",
    topics: ['Substrate framework', 'Cosmos SDK', 'Tendermint', 'Polkadot relay chain'],
    description: "The foundational software development kits and platforms that developers use to build custom blockchains and decentralized applications."
  },
  {
    category: "Tokenomics & Governance",
    topics: ['Token economics', 'Inflation schedules', 'Token emissions', 'Governance mechanisms', 'On chain governance', 'Off chain governance', 'DAO frameworks', 'Treasury management'],
    description: "The economic principles and voting systems that govern a token's value, supply, and the decision-making process of a decentralized project."
  },
  {
    category: "Wallets & Security",
    topics: ['Custodial wallets', 'Non custodial wallets', 'Key management', 'MPC wallets', 'BIP32', 'BIP39', 'BIP44', 'Security audits', 'Formal verification', 'Slashing protection modules'],
    description: "The tools and practices for securely storing crypto assets and interacting with dApps, alongside methods for ensuring smart contracts are free from vulnerabilities."
  },
  {
    category: "Cryptography Primitives",
    topics: ['SHA256', 'Keccak256', 'Secp256k1', 'BLS signatures', 'zkSNARKs', 'zkSTARKs', 'VRF', 'Poseidon hash'],
    description: "The fundamental cryptographic building blocks that provide security, privacy, and verifiability in blockchain systems."
  },
  {
    category: "DeFi & Token Standards",
    topics: ['ERC20', 'ERC721', 'ERC1155', 'ERC4626', 'DeFi primitives', 'AMMs', 'Lending protocols', 'Liquid staking protocols', 'Restaking protocols', 'Price oracles'],
    description: "The established standards for tokens and the core financial applications that form the foundation of decentralized finance."
  },
  {
    category: "Infrastructure & Tooling",
    topics: ['Block explorers', 'Indexers', 'Subgraphs', 'Hardhat', 'Foundry', 'Truffle', 'Fork testing', 'CI CD for smart contracts'],
    description: "The essential developer tools and services that support the entire lifecycle of building, testing, deploying, and monitoring blockchain applications."
  }
];
