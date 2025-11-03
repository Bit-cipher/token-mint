import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { TokenMint } from "../target/types/token_mint";
import {
  PublicKey,
  Keypair,
  SystemProgram,
} from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  ASSOCIATED_TOKEN_PROGRAM_ID,
  getAssociatedTokenAddressSync,
} from "@solana/spl-token";
import { assert } from "chai";

describe("cipher_token", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.TokenMint as Program<TokenMint>;

  const CIPHER_MINT = new PublicKey("7kzim6gHW3yVXbMzwobNPpg7uq7zP2nNUAQyQhJcbgQY");

  const recipient = Keypair.generate(); // new wallet to receive tokens
  let mintConfigPda: PublicKey;
  let recipientTokenAccount: PublicKey;

  before(async () => {
    console.log("🚀 Using existing CIPHER mint:", CIPHER_MINT.toBase58());

    let sig1 = await provider.connection.requestAirdrop(provider.wallet.publicKey, 1e9);
    let sig2 = await provider.connection.requestAirdrop(recipient.publicKey, 1e9);
    await provider.connection.confirmTransaction(sig1);
    await provider.connection.confirmTransaction(sig2);
  });

  it("Derives existing mint config PDA", async () => {
    [mintConfigPda] = PublicKey.findProgramAddressSync(
      [Buffer.from("mint_config"), CIPHER_MINT.toBuffer()],
      program.programId
    );

    console.log("MintConfig PDA:", mintConfigPda.toBase58());
  });

  it("Mint more CIPHER tokens to new wallet", async () => {
    const mintAmount = new anchor.BN(200); // 2.00 CIPHER (2 decimals)

    recipientTokenAccount = getAssociatedTokenAddressSync(
      CIPHER_MINT,
      recipient.publicKey
    );

    const tx = await program.methods
      .mintTokens(mintAmount)
      .accounts({
        mint: CIPHER_MINT,
        mintConfig: mintConfigPda,
        recipientTokenAccount,
        recipient: recipient.publicKey,
        authority: provider.wallet.publicKey,
        systemProgram: SystemProgram.programId,
        tokenProgram: TOKEN_PROGRAM_ID,
        associatedTokenProgram: ASSOCIATED_TOKEN_PROGRAM_ID,
        rent: anchor.web3.SYSVAR_RENT_PUBKEY,
      })
      .rpc();

    console.log("\n✅ Minted 2.00 CIPHER to recipient");
    console.log("Recipient ATA:", recipientTokenAccount.toBase58());
    console.log("Transaction:", tx);

    const mintState = await program.account.mintConfig.fetch(mintConfigPda);
    assert.ok(mintState.totalMinted.gte(mintAmount));
  });
});
