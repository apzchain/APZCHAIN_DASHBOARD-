APZ Chain Dashboard — Core + DEX/NFT/Wallet integration foundation (0.2.0)
This monorepo now contains:

React + TypeScript + Vite Persian RTL dashboard.
Express API gateway with DEX, NFT and wallet readiness endpoints.
Docker Compose for PostgreSQL, Redis, API and web.
DEX integration boundary based on the canonical Uniswap V2 core/periphery packages.
OpenZeppelin ERC-721 and ERC-1155 collection templates with Hardhat tests.
Browser-side EIP-1193 wallet adapter and viem read-only helpers for DEX/NFT.
Critical deployment status
This is a buildable integration foundation, not an audited exchange, live APZ Mainnet deployment, or signed Android APK. No real APZ RPC, chain ID, wrapped-native address, DEX router/factory, NFT addresses, balances or liquidity are invented. DEX trading remains disabled until verified addresses and security checks are supplied.

Run
Requirements: Node.js 20+, pnpm 9, Docker Compose.

cp .env.example .env
pnpm install
pnpm dev:infra
pnpm dev
Docker:

cp .env.example .env
docker compose up --build
Contracts
cd smart-contracts
pnpm install
pnpm exec hardhat compile
pnpm exec hardhat test
Local NFT deployment:

pnpm exec hardhat node
# second terminal
pnpm deploy:local --network localhost
The deployment script deploys the NFT templates to a local Hardhat node. It does not deploy to APZ Mainnet.

API
GET /api/health
GET /api/v1/status
GET /api/v1/dex/status
GET /api/v1/dex/config
GET /api/v1/nft/status
GET /api/v1/nft/config
GET /api/v1/wallet/status
Android
Responsive frontend can be used in a modern Android browser. Native Android 13+ APK/AAB packaging is a separate build target and is not included in this ZIP.

Local Devnet / DEX / NFT verification
Use Node.js 20+ and npm. From smart-contracts/:

npm install
npm run compile
npm test
To keep a persistent local JSON-RPC node running, use two terminals:

# Terminal 1
npm run devnet

# Terminal 2
npm run deploy:localhost
Hardhat local network uses chain ID 31337. The deployment script prints local-only addresses. They are ephemeral development artifacts and must never be copied into APZ Mainnet configuration. The swap test seeds a local V2 pool and executes an ERC-20 exact-input swap; NFT tests cover ERC-721 owner mint/supply cap and ERC-1155 batch mint.

Wallet UI
Select کیف پول چندارزی in the dashboard and connect an EIP-1193 wallet. The panel displays the connected public address, provider-selected chain ID and native balance, and offers a native-asset transfer form. The transfer is submitted to the wallet for explicit approval. It does not store private keys or recovery phrases. Confirm the network and transaction details in the wallet before signing.

APZ Mainnet gate
Mainnet remains disabled/unconfigured until independently verified values are supplied: official RPC endpoint, EVM chain ID, explorer URL, native currency symbol/decimals, canonical wrapped-native token, DEX factory/router deployment addresses, NFT contract addresses and deployment transaction references. Verify the RPC chain ID against the official chain specification and verify each contract bytecode/address on the official explorer before enabling writes. Never reuse Hardhat addresses on Mainnet. Contracts in this repository are templates and have not undergone an independent security audit.# APZCHAIN_DASHBOARD-
