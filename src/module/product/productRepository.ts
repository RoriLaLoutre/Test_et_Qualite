import AppDataSource from '../../config/db.config';
import { Product } from '../product/Product';

export class ProductReadRepository {
    async findByIds(ids: number[]) {
        const repo = AppDataSource.getRepository(Product);
        return repo.findBy({ id: ids as any });
    }
}