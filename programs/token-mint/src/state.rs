use anchor_lang::prelude::*;

#[account]
pub struct MintConfig {
    pub authority: Pubkey,
    pub mint: Pubkey,
    pub total_minted: u64,
    pub bump: u8,
}

impl MintConfig {
    pub const LEN: usize = 8 + 32 + 32 + 8 + 1;
}