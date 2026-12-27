# DEX / NFT / Wallet operational notes

## DEX behavior
The frontend provides read-only pair/reserve lookup and router quote calls, ERC-20 allowance approval, and `swapExactTokensForTokens` submission. A calling UI must:
1. Confirm wallet chain ID against a trusted configured chain ID.
2. Fetch a fresh quote and derive `minAmountOut` from user-selected slippage.
3. Display route, token symbols/decimals, fee, slippage and recipient.
4. Simulate the transaction and require explicit wallet confirmation.
5. Track receipt and reorg/failure state.
The helper intentionally does not choose token paths or calculate slippage automatically.

## NFT behavior
ERC-721 balance/owner/tokenURI and ERC-1155 balance reads are provided. The sample ERC-721 is not Enumerable; enumerate token IDs through a trusted indexer or ERC-721 Transfer event index. Marketplace, escrow, AMM and royalties are not yet deployed.

## Wallet behavior
EIP-1193 connect, native balance read and native transfer request are client-side. Transfer helper triggers a wallet signature prompt. It does not custody keys. Production UI must add chain/account change listeners, address checksum validation and transaction simulation.

## Mainnet activation
No real network address is embedded. Populate `.env` only after independently verifying APZ RPC/chain identity and deployed addresses. Never use local Hardhat deployment addresses on APZ Mainnet.
