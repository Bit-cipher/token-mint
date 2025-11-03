use anchor_lang::prelude::*;
pub mod error;
pub mod events;
pub mod state;
pub mod instructions;

use instructions::*;
declare_id!("7hFUpUEvQ7H1qUBm7BkAjjLt7iChLPrnaru5TC9vVefv");

#[program]
pub mod token_mint {
    use super::*;

   
    pub fn initialize_mint(ctx: Context<InitializeMint>) -> Result<()> {
        instructions::initialize_mint(ctx)
    }

    pub fn mint_tokens(ctx: Context<MintTokens>, amount: u64) -> Result<()> {
        instructions::mint_tokens(ctx, amount)
    }
}

#[derive(Accounts)]
pub struct Initialize {}
