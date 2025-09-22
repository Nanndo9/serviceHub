import 'dotenv/config';
import { DataSource, EntityTarget, ObjectLiteral, Repository } from 'typeorm';
import 'reflect-metadata';


export const AppDataSource = new DataSource({
    type: 'postgres',
    url: process.env.DATABASE_URL, 
    entities: [`${__dirname}/../../../domain/entities/*{.js,.ts}`],
    migrations: [`${__dirname}/../../migrations/*{.js,.ts}`],
    ssl: true,
    logging: true,
});


export const getDataSource = (): DataSource => AppDataSource;

export const getTypeORMRepository = <T extends ObjectLiteral>(
    model: EntityTarget<T>,
): Repository<T> => getDataSource().getRepository(model);