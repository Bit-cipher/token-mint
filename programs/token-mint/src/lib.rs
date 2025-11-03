use anchor_lang::prelude::*;

declare_id!("7hFUpUEvQ7H1qUBm7BkAjjLt7iChLPrnaru5TC9vVefv");

#[program]
pub mod token_mint {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
