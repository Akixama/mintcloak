# Mintcloak project notes

Everything known about the project as of 2026-12-15, written after the local folder was deleted and recreated from GitHub. No secrets are in this file.

## What it is

**Mintcloak** (called **Noxmint** until 2026-12-12, then **Noxxmint** until the rebrand on 2026-12-15) is a Solana token launchpad in the style of pump.fun. Anyone can launch a token on a bonding curve. Trading is public. Holders can move tokens into an encrypted private balance built on Helius **Privacy Rings**. That privacy layer is the difference from other launchpads.

- Tagline: "Launch openly. Shield your balance." (earlier: "Launch openly. Hold unseen.")
- Status: live on **Solana mainnet** since about 2026-11-27. No real launch has happened yet. Two labelled demo launches fill the market.

## Links and accounts

| What | Where |
|---|---|
| Site | https://noxxmint.com (custom domain; was being connected on 2026-12-12) and https://noxmint.vercel.app |
| X | https://x.com/noxxmint |
| Code | https://github.com/Akixama/noxxmint (private; renamed from noxmint, the old URL redirects), branch `main`, gh account `Akixama` |
| Vercel | project **`noxxmint`** (`prj_8vY0ZWIdAXFKFgz25Zg3CLK3auKo`), team `akixamas-projects`, CLI user `akixama` |
| Local copy | `C:\Users\hp\Desktop\noxmint` (recreated 2026-12-15; the old copy under `Documents\Codex\2026-11-23\...\work\noxmint` was deleted) |

## How a launch works

1. **Launch.** Name, ticker, picture, description, website/X/Telegram links. Supply is fixed at 1,000,000,000 and the mint authority is revoked. Optional **first buy** inside the launch transaction, so the creator buys at the opening price before anyone else.
2. **Curve.** Meteora Dynamic Bonding Curve (DBC). The "pump" curve sells 800M tokens for **85 SOL**. Market cap goes from about **26.6 SOL** (≈$1.9K) to **425 SOL** (≈$30K at $70 SOL).
3. **Graduation.** At 85 SOL in, the pool migrates to **Meteora DAMM v2** with the remaining 200M tokens plus the 85 SOL. LP is **100% permanently locked**. The token page keeps trading through the DAMM v2 pool.

Graduation needs a separate migration transaction once the curve fills. Meteora's bots are expected to send it on mainnet; that hasn't been observed yet. If a pool gets stuck, add a "migrate" button.

## Money

- Each trade pays a fixed fee of 2%, 3% or 4%, chosen at launch.
- Meteora takes **20%** of every fee (protocol fee, on both DBC and DAMM v2).
- The rest splits **80% creator / 20% Mintcloak**. At 3% that is 1.92% of volume to the creator and **0.48% to Mintcloak**.
- After graduation, Mintcloak owns 20% of the locked LP, so it keeps earning 20% of that pool's fees.
- No launch fee or graduation fee (both 0). Both could be added in new configs.
- **Fee claimer (mainnet): `GgaSh5Tghc3wpQgKgxQs86yfyfXoaLK25Z6QmJWXFuGQ`** (the owner's Phantom). Claim from `#/fees` with that wallet connected (**Claim all**), or with `npm run claim:fees` on devnet.
- Creators claim their 80% from Portfolio.

## Onchain addresses

**Mainnet** (`public/mainnet-configs.json`), pump curve, 80/20:
- 2%: `6Xw72chpRGJthQxv2f6or5qekSC16QGh6ZYQR5aUmeiL`
- 3%: `9aK5V9hi6SqqQ2EWqKvNJK3H4whn1xXPFAmS3NheGyno`
- 4%: `vn6qktQD5ubdBZLA3JTeYjezKxZBdMaJSH94D7MKAAz`
- Deployer `FcnBftJrRgHwfy5SGwG4YkiTEV5aqjN7D5adf3AFL4AQ`: paid rent only, no fee rights. **Its key was lost in the deletion; its 0.082 SOL is unrecoverable.**

**Devnet** (`public/devnet-configs.json`): `configs` (pump curve, 80/20), `earlyConfigs` (10 SOL curve, 80/20), `legacyConfigs` (10 SOL curve, 30/70).
- Test operator `8n61SgBxwiDD57tZrQywKSByoHrFxhnymzmPhk2Dc2Zc`. **Key lost in the deletion** (devnet only, no real value).
- NOXTEST: mint `CaaJd7pMLWFfE1QBYDcGaY5toKSVSE6M33XqaUEYedGW`, curve pool `E3Q6k6uCQWNx7WCNQ1b2MM4s7obDXwW9gbSphJSGXtMw`, graduated DAMM v2 pool `4qHMb71u5BkBGVhvxj4BuMiQfJmmGs9bdPZFMJuVs65B`. Launched, traded, fee-claimed and graduated on the old 10 SOL curve.

## Site features

- **Home:** canvas hero (curve and moon), launch terms, market section, steps.
- **Discover:** filters (All, New, On the curve, About to graduate, Graduated, Watchlist), sorting (Newest, Market cap, Volume, Last trade, Closest to graduation, Most trades), search, cards led by market cap.
- **Token page:**
  - **Chart:** TradingView Lightweight Charts, candles or line, 1s to 4h, MCap/Price, USD/SOL.
  - **Stats:** 24h volume, holders, all-time high, bonding curve progress, last trade, price change 5m/1h/6h/24h, an audit panel and a pool panel.
  - **Tabs:**
    - **Trades:** with trader wallets.
    - **Holders:** labels the curve, DAMM pool, creator, Privacy Rings vault and you.
    - **Bubbles:** a bubble map that links wallets with the same first funder.
    - **Bonding curve.**
    - **Launch rules.**
  - **Swap box:** balances, sell 25/50/75/100%, live quotes. Trades on the curve, then on DAMM v2 after graduation.
  - **Live reads:** the page re-reads the chain every 20s while open.
- **Launch:** form, Telegram link, first buy, wallet-signed metadata upload to Vercel Blob.
- **Portfolio:** wallet, your tokens and their value, creator fee claims, your launches, and the **private balance** (Privacy Rings).
- **How it works:** steps, who-sees-what table, FAQ.
- **Fees (`#/fees`, hidden):** the platform fee sweep.
- **Header:** live SOL price chip.
- **Demos:** two **Sample** launches (Lantern Moth, Night Ferry) on mainnet. They can't be traded and hide once 4 real launches exist.

## Privacy Rings

- SDK `@heliuslabs/spr` **0.9.0-alpha**. Helius says it is unaudited; Mintcloak labels it **beta**.
- Flow: sign one derivation message, then keys live in memory until Lock. Create private balance (register), Move in (deposit SOL or SPL), Send (private transfer to a registered wallet), Move out (withdraw).
- **Private:** private balances and private transfer amounts and recipients. **Public:** launches, trades, deposits, withdrawals and wallet addresses.
- Transactions are Solana **version 1**, signed through Wallet Standard. Ledger can't sign them yet.
- `/api/spr` forwards indexer and prover calls to Helius's `/v1/spr` gateway so the API key stays server-side. It forwards the `Spr-Tee*` and `X-Sync`/`X-Async` headers.
- Devnet smoke test passed end to end (register, SOL and NOXTEST deposits, private transfer, withdrawals, one withdrawal through the site proxies). The mainnet gateway is reachable with the current Helius plan. **Not yet tested with a real wallet on mainnet.**

## Code map

Vite + TypeScript single-page app with hash routes (`#/`, `#/discover`, `#/token/<mint>`, `#/launch`, `#/portfolio`, `#/how`, `#/fees`).

- `index.html`, `site.css`: all markup and styles.
- `src/main.ts`: app logic and rendering.
- `src/network.ts`: the devnet/mainnet switch.
- `src/chain.ts`: config checks, pool listing, launch, creator fees.
- `src/trade.ts`: curve and DAMM v2 quotes and swaps.
- `src/live.ts`: live pool reads, swaps, holders, funders, balances.
- `src/privacy.ts`: Privacy Rings session.
- `src/partner-fees.mjs`: platform fee sweep, shared with the CLI.
- `src/ui/*`: chart, bubbles, data (curve math, sample data), kit (formatters, art), hero and scenes (canvas art), forms, select (custom dropdown).
- `api/`: `rpc.ts` (allowlisted Helius RPC proxy), `spr.ts` (Privacy Rings proxy), `sol-price.ts` (Coinbase → CoinGecko → Kraken), `metadata.ts` (signed uploads to Blob), `index.ts` and `reindex.mjs` (devnet index, daily cron).
- `scripts/`: curve preset, devnet and mainnet config setup, devnet smoke tests (launch, trade, claim, graduate, metadata, privacy), devnet indexer, fee claim.
- `tests/`: amount, metadata, rpc (4 tests). CI at `.github/workflows/ci.yml`.

**Environment** (Vercel, production): `VITE_NETWORK=mainnet`, `NOXMINT_NETWORK=mainnet` (the code also accepts `NOXXMINT_NETWORK`), `HELIUS_MAINNET_RPC_URL`, `HELIUS_DEVNET_RPC_URL`, `CRON_SECRET`, `BLOB_READ_WRITE_TOKEN`. Local and preview builds default to devnet.

**Commands:** `npm run dev`, `npm run build`, `npm test`, `npx vercel deploy --prod` (production), `npm run claim:fees`, `SOLANA_RPC_URL=… node scripts/setup-mainnet.mjs --fee-claimer=<address> [--deploy]`.

**Dependencies of note:** Meteora DBC SDK, Meteora cp-amm SDK 1.5.1, `@heliuslabs/spr`, `@solana/kit`, `@solana/web3.js`, `lightweight-charts` 5.2.1 (Apache-2.0, credit shown under the chart), `@wallet-standard/app`.

## Design

- Black palette with an off-white "moon" (`#f4f2e9`).
- **One accent across the site: mint `#5ad19a`**, used for buttons, active states, live dots, gains and the chart line. Drops are coral `#d4574e`.
- Fonts: Overused Grotesk (UI) and Newsreader (serif display).
- **Logo: the keyhole coin**, a mint coin with a keyhole cut through it (only your key opens the balance). Used in the header, footer, `public/favicon.svg`, `public/apple-touch-icon.png` and `public/og-image.png`. Source files, a no-words logo and the 1500×500 X banner are in `C:\\Users\\hp\\Desktop\\mintcloak-logos`.
- Progress motif: a keyhole coin whose ring fills with curve progress and locks into the logo (solid mint) at graduation, when liquidity is locked. Used in the home hero, the Discover, Launch and How scenes, the chart marker, badges and token art. Replaced the moon on 2026-12-15.
- Credits for Unslop (CC BY 4.0) and React Bits CountUp in `site.css` and `THIRD_PARTY_NOTICES.md`.

## Lost in the 2026-12-15 deletion

Only files that were never in git:

- `.local/mainnet-deployer.json`: gone; 0.082 SOL stranded. It held no fee rights.
- `.local/devnet-operator.json`: gone; devnet only. Future devnet smoke tests and devnet fee claims need a new operator and new devnet configs, or can be skipped.
- `.local/helius-rpc-url.txt` (devnet URL): gone locally; still set in Vercel. `.local/helius-mainnet-url.txt` was recreated.
- `.local` receipts, the devnet trade SQLite database and the cron secret copy: gone; the cron secret is still in Vercel.
- `Noxmint-overview.md`: recreated as `Noxxmint-overview.md`, renamed `Mintcloak-overview.md` in the rebrand.

## Open items

1. **Rotate the Helius mainnet API key.** It was pasted in a chat; update `HELIUS_MAINNET_RPC_URL` in Vercel and `.local/helius-mainnet-url.txt`.
2. **Do a first real launch with a small buy**, then test swaps, the private balance and fee claims with Phantom on mainnet.
3. Watch the first graduation. If Meteora's bot doesn't migrate it, add a migrate button.
4. **Get an independent security review.** Resolve or accept the dependency advisories (16 reported on 2026-11-23).
5. The Vercel Hobby plan doesn't allow commercial use; move to Pro when it earns.
6. The board's volume figures come from the daily devnet index. Mainnet needs live or more frequent indexing.
7. Ideas: comment threads, profiles for other wallets, notifications, a live price on cards for graduated tokens.
8. An empty Vercel project named **`noxmint`** was created by mistake on 2026-12-15 while relinking. Delete it in the Vercel dashboard; the real project is `noxxmint`.

## Rebrand to Mintcloak (2026-12-15)

The visible name, logo, favicon and social preview changed. Kept on purpose:

- **Domain and X:** the footer still shows noxxmint.com, the Follow on X links go to x.com/noxxmint and `og:image` points at noxxmint.com. Change them once mintcloak.com and the new X handle exist.
- **Vercel project, GitHub repo and local folder** are still named noxxmint / noxmint.
- **Env names:** the code reads `MINTCLOAK_*` first, then `NOXXMINT_*` and `NOXMINT_*`, so the existing Vercel env keeps working.
- **Storage:** the watchlist moves from `noxxmint:watch` / `noxmint:watch` to `mintcloak:watch` on first save.
- **Seeds** for sample data, sky stars and the launch preview art keep their old strings so the demo numbers and pictures stay the same.
- **Signed metadata message** is now `Mintcloak token metadata`; client and server changed together.

## History

- **2026-11-23:** Started (Codex). Devnet launch, trade, fee and graduation smoke tests with NOXTEST.
- **2026-11-24/25:** Front-end redesign, page scenes, card redesign. TradingView chart, terminal-style token page, custom dropdowns, USD prices.
- **2026-11-25/26:** Privacy Rings flows built and smoke-tested on devnet. Card cleanup. Pump-sized curve configs deployed. Live token data, holders, first buy, Telegram, creator fee claims, watchlist. DAMM v2 trading after graduation. Platform fee sweep.
- **2026-11-26/27:** Switched to **mainnet**: configs deployed with fee claimer `GgaSh5…`. SOL price chip, the mint accent across the site, two demo launches, the bubble map.
- **2026-12-12/14** (with Codex): Rebranded to **Noxxmint**, prepared noxxmint.com, epoch RPC reads, privacy wording, X links, launch terms on the home page.
- **2026-12-15:** Local folder deleted and restored from GitHub. Checked that the live site (noxxmint.com and noxmint.vercel.app) is built from exactly `ed5072b`: same script and stylesheet, and the page differs only in line endings. Nothing deployed was lost. GitHub has only `main`, with no other branches or PRs.
- **2026-12-15:** Rebranded to **Mintcloak** with the keyhole coin logo.
