use anchor_lang::prelude::*;

#[event]
pub struct TokenMinted {
    pub mint: Pubkey,
    pub to: Pubkey,
    pub amount: u64,
    pub timestamp: i64,
}