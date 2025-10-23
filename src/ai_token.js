import { Connection, PublicKey } from "@solana/web3.js";
import { getMint } from "@solana/spl-token";

const RPC = process.env.SOLANA_RPC || "https://api.devnet.solana.com";
const conn = new Connection(RPC, "confirmed");

async function readMint(mintAddr) {
  const mint = new PublicKey(mintAddr);
  const info = await getMint(conn, mint);
  console.log("Mint:", mint.toBase58(), "Decimals:", info.decimals);
}
const [,, cmd, mint] = process.argv;
if (cmd === "read") readMint(mint);
else console.log("Usage: node src/ai_token.js read <MINT_ADDRESS>");
