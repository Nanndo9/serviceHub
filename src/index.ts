import logger from './infrastructure/database/config/logger';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { AppDataSource } from './infrastructure/database/config/DataSource';

import { errorHandler } from './infrastructure/http/middlewares/errorHandlerMiddleware';
import { clientRoute } from './infrastructure/http/controllers/ClientController';
dotenv.config();

AppDataSource.initialize()
    .then(() => {
        const app = express();
        app.use(express.json());
        app.use(express.urlencoded({ extended: true }));
        app.use(cors());
        app.use("/cliente", clientRoute.getRoute())
        app.use(errorHandler)
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            logger.info(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        logger.error('Error initializing database:', err);
    });