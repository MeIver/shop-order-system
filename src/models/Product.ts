export default class Product {
    id: number = 0;
    name: string = '';
    price: number = 0;
    stock: number = 0;
    category: string = '';
    
    static async findById(id: number): Promise<Product | null> {
        // 模拟数据库查询
        const product = new Product();
        product.id = id;
        product.name = `产品${id}`;
        product.price = 100 + id * 10;
        product.stock = 50;
        product.category = '电子产品';
        return product;
    }
    
    async save(): Promise<boolean> {
        // 模拟保存
        return true;
    }
}