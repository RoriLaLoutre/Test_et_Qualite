import { CreateOrderRepository } from './createOrderRepository';
import { ProductReadRepository } from '../../product/productRepository';
import { Order } from '../Order';

export class CreateOrderUseCase {
    private orderRepository: CreateOrderRepository;
    private productReadRepository: ProductReadRepository;

    constructor(orderRepository: CreateOrderRepository) {
        this.orderRepository = orderRepository;
        this.productReadRepository = new ProductReadRepository();
    }

    async execute({
        productIds,
    }: {
        productIds: number[];
    }): Promise<void> {


        let totalPrice: number = 0;

        const products = await this.productReadRepository.findByIds(productIds);

        products.forEach(product => {
            totalPrice += product.price
        });


        const order = new Order({ productIds, totalPrice});

        try {
            await this.orderRepository.save(order);
        } catch (error) {
            throw new Error('erreur lors de la création du produit');
        }
    }

}
