import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export enum OrderStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    SHIPPED = 'SHIPPED',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED'
}

const MAX_PRODUCTS_LENGHT = 5
const MIN_PRODUCTS_LENGHT = 1

const MAX_TOTAL_PRICE = 500
const MIN_TOTAL_PRICE = 2

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column('simple-array')
    public productIds: number[];

    @Column({ type: 'float' })
    public totalPrice: number;

    @CreateDateColumn()
    public createdAt: Date;

    @Column({
        type: 'varchar',
        length: 50,
        default: OrderStatus.PENDING
    })
    public status: OrderStatus;



    constructor({
        productIds,
        totalPrice,
    }: {
        productIds: number[];
        totalPrice: number;
    }) {
        this.validateTotalPrice(totalPrice);
        this.validateProductIds(productIds);
        this.productIds = productIds;
        this.totalPrice = totalPrice;
        this.createdAt = new Date();
        this.status = OrderStatus.PENDING;
    }

    update(productIds: number[], totalPrice: number, createdAt: Date, status: OrderStatus) {
        this.validateTotalPrice(totalPrice);
        this.validateProductIds(productIds);
        this.productIds = productIds;
        this.totalPrice = totalPrice;
        this.createdAt = createdAt
        this.status = status;
    }

    private validateProductIds(productIds: number[]) {
        if (productIds.length < MIN_PRODUCTS_LENGHT) {
            throw new Error('minimum 1 produit');
        }
        if (productIds.length > MAX_PRODUCTS_LENGHT) {
            throw new Error('maximum 5 produits');
        }
    }

    private validateTotalPrice(totalPrice: number) {
        if (totalPrice < MIN_TOTAL_PRICE) {
            throw new Error('le prix doit être supérieur à 2');
        }

        if (totalPrice > MAX_TOTAL_PRICE) {
            throw new Error('le prix doit être superieur à 500');
        }
    }
}
