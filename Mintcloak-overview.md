# Mintcloak

**Launch openly. Shield your balance.**

Site: **https://mintcloak.vercel.app** · X: **https://x.com/mintcloak**

Mintcloak is a Solana token launchpad, like pump.fun, with one difference: once you own a token, you can keep your balance encrypted.

## How a launch works

1. **Launch.** Anyone can create a token with a name, ticker, picture, description and links (website, X, Telegram). Supply is fixed at 1 billion, and nobody can ever mint more. The creator can optionally buy first inside the launch transaction itself, so they get the starting price before anyone else can trade.
2. **Trade on the curve.** The token starts at about a $2K market cap. Anyone can buy and sell from the first second, and the price rises as SOL comes in. Every trade is public.
3. **Graduate.** At about a $30K market cap (85 SOL into the curve), the token graduates. Its liquidity moves into a Meteora pool and is **locked forever**, so nobody can pull it. Trading carries on from the same token page.

The launch rules are enforced on-chain. Neither the creator nor Mintcloak can change the fee, mint more tokens, or remove the liquidity after launch. Every token page lists these rules so buyers can check them.

## What's private

On a normal launchpad, anyone can look up a wallet and see every token it holds and how much.

On Mintcloak you can move tokens into a **private balance** built on Helius **Privacy Rings**. After that:

- **Private:** how much you hold, and anything you send privately.
- **Public:** wallet addresses, launching, buying and selling, and moving tokens into or out of your private balance.

Token pages show what share of a token is held privately, without showing who holds it.

## Fees

Every trade pays a fixed fee of 2%, 3% or 4%; the creator picks it at launch. Meteora (the protocol underneath) takes 20% of that fee. The rest is split:

- **80% to the creator**, claimable any time from their Portfolio.
- **20% to Mintcloak.**

The same split applies to the locked pool's fees after graduation.

## What's on the site

- **Discover:** every launch, with filters for New, On the curve, About to graduate, Graduated and Watchlist.
- **Token pages:** a live chart (1s to 4h candles, market cap or price, USD or SOL), live trades with trader wallets, top holders, a bubble map of linked wallets, stats, and a buy/sell box that keeps working after graduation.
- **Launch:** create a token, with an optional first buy.
- **Portfolio:** your tokens, your creator fees to claim, and your private balance.

## Status

Live on **Solana mainnet**, early.

- Private balances are in **beta**. They run on Helius's Privacy Rings SDK, which is still in alpha.
- The trading and graduation contracts are Meteora's. Mintcloak has no contract of its own, but the site itself hasn't had an independent security review yet.
- Start with small amounts.
