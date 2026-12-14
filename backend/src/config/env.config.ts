import dotenv from 'dotenv';

dotenv.config();

export const env ={
    PORT: process.env.PORT || 3999,
    ENV: process.env.ENV || 'development'
}