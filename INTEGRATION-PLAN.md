# DEX → NFT → Wallet integration sequence

## 1. DEX
- Uniswap V2-compatible core/periphery package integration.
- API readiness/config endpoints.
- Viem read-only pair/reserve reader.
- Required verified values: APZ RPC, numeric chain ID, factory, router and wrapped-native token address.
- Before enabling swaps: quote route validation, allowance UX, slippage bounds, deadline, transaction simulation, chain checks, audit and fork tests.

## 2. NFT
- OpenZeppelin ERC-721 URIStorage and ERC-1155 collection templates.
- Hardhat tests for owner mint permissions, supply cap and multi-token mint.
- Viem read-only balance readers.
- Required: verified deployed contract addresses, metadata URI scheme, indexer and marketplace/escrow contract audit.

## 3. Wallet
- Browser-side EIP-1193 account request and native balance read via viem.
- Private keys/seed phrases are never requested or sent to backend.
- Before signing transactions: allowlisted chain IDs, account/chain change listeners, clear human-readable transaction preview, simulation and user confirmation.
- No server-side signing or custodial key storage.

## Mainnet activation gate
No APZ Mainnet deployment or transaction feature should be enabled until chain identity and contract addresses are verified from authoritative APZ sources. The blank environment variables are deliberate safety controls.
