export interface IProduct {
    _id: string;
    name: string;
    desc: string;
    price: number;
    stock: number;
    imgURL: string;
    slug: string;
    category?: string;
}

export interface IProductsRes {
    message: string;
    data: IProduct[];
}

export interface IPaginatedProductsRes {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    data: IProduct[];
}

export interface IProductRes {
    message: string;
    data: IProduct;
}

export interface ICartItem {
    product: IProduct;
    quantity: number;
}

export interface IOrder {
    _id?: string;
    user: any;
    items: {
        product: IProduct;
        quantity: number;
        price: number;
    }[];
    totalPrice: number;
    status: 'pending' | 'preparing' | 'shipped' | 'delivered' | 'cancelled by admin' | 'cancelled by user';
    shippingAddress: string;
    createdAt?: Date;
}