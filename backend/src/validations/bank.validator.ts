import *  as z from 'zod'

export const openBankAccountSchema = z.object({
    accountNumber : z.number(),
    balance : z.number().default(0),
    
})
