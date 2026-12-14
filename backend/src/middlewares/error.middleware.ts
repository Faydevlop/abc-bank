import { NextFunction, Request, Response } from 'express';

import {env} from '../config/env.config';

export const errorMiddleware = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    console.error(err);
    if (env.ENV === 'development') {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            timestamp: new Date().toISOString(),
            error: err
        });
    } else {
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            timestamp: new Date().toISOString()
        });
    }
}
