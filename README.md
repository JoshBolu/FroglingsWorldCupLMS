# Froglings Last Man Standing

Production-ready Web3 World Cup survivor pool using Next.js 15, MongoDB, Wagmi/RainbowKit, and a Foundry Solidity contract.

## Quick start
1. Copy `.env.example` to `.env.local` and fill MongoDB, chain, contract, WalletConnect, and admin wallets.
2. `npm install`
3. `npm run seed`
4. `npm run dev`

## Contract
Install Foundry dependencies, then deploy:

```bash
forge install OpenZeppelin/openzeppelin-contracts foundry-rs/forge-std
forge build
forge script script/Deploy.s.sol --rpc-url $NEXT_PUBLIC_RPC_URL --broadcast
```

`LastManStanding` only collects fees, stores finalized winners, and pays claims. All football, picks, eliminations, and winner calculation are backend responsibilities.

## Architecture
- `app/api/*`: wallet-only API routes.
- `lib/models/*`: Mongoose schemas for Player, Round, Pick, Tournament.
- `lib/services/game.ts`: round resolution and winner calculation.
- `app/admin`: admin dashboard gated by `ADMIN_WALLETS` in API routes.
- `contracts/LastManStanding.sol`: minimal, pausable, owner-controlled prize pool.
