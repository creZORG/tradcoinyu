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
    description: "The economic principles and voting systems that govern a token's value, a project's decision-making process, and its long-term sustainability."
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
