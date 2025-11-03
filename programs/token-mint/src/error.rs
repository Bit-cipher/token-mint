use anchor_lang::prelude::*;

#[error_code]
pub enum TokenMintError {
    #[msg("Invalid mint authority")]
    InvalidMintAuthority,
    #[msg("Mint amount exceeds maximum")]
    MintAmountTooLarge,
}