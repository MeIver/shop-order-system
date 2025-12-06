import Order from '../models/Order';
import Product from '../models/Product';
import User from '../models/User';

export class OrderService {
    private orders: Order[] = [];
    private nextOrderId = 1;

    // 超长方法示例 - 处理整个订单流程
    async processOrder(userId: number, productIds: number[], shippingInfo: any): Promise<any> {
        try {
            // 验证用户
            const user = await User.findById(userId);
            if (!user) throw new Error('用户不存在');
            
            // 验证产品
            const products: Product[] = [];
            let totalAmount = 0;
            
            for (const productId of productIds) {
                const product = await Product.findById(productId);
                if (!product) throw new Error(`产品 ${productId} 不存在`);
                if (product.stock <= 0) throw new Error(`产品 ${product.name} 缺货`);
                
                products.push(product);
                totalAmount += product.price;
            }
            
            // 计算折扣（重复逻辑，也在PaymentService中存在）
            let discount = 0;
            if (totalAmount > 1000) {
                discount = totalAmount * 0.1;
            } else if (totalAmount > 500) {
                discount = totalAmount * 0.05;
            }
            
            // 验证收货信息
            if (!shippingInfo.address) throw new Error('收货地址不能为空');
            if (!shippingInfo.phone) throw new Error('联系电话不能为空');
            if (!/^1\d{10}$/.test(shippingInfo.phone)) throw new Error('联系电话格式错误');
            
            // 创建订单
            const order = new Order();
            order.id = this.nextOrderId++;
            order.userId = userId;
            order.productIds = productIds;
            order.totalAmount = totalAmount - discount;
            order.discount = discount;
            order.shippingInfo = shippingInfo;
            order.status = 'pending';
            order.createdAt = new Date();
            
            // 更新库存
            for (const product of products) {
                product.stock -= 1;
                await product.save();
            }
            
            this.orders.push(order);
            
            // 发送通知（应该拆分为单独的服务）
            console.log(`订单 ${order.id} 创建成功，用户: ${user.email}`);
            
            return order;
        } catch (error) {
            console.error('订单处理失败:', error);
            throw error;
        }
    }

    // 与PaymentService中重复的方法
    calculateDiscount(amount: number): number {
        if (amount > 1000) {
            return amount * 0.1;
        } else if (amount > 500) {
            return amount * 0.05;
        }
        return 0;
    }

    async getUserOrders(userId: number): Promise<Order[]> {
        return this.orders.filter(order => order.userId === userId);
    }

    async cancelOrder(orderId: number): Promise<boolean> {
        const order = this.orders.find(o => o.id === orderId);
        if (!order) return false;
        
        order.status = 'cancelled';
        order.updatedAt = new Date();
        
        // 恢复库存
        for (const productId of order.productIds) {
            const product = await Product.findById(productId);
            if (product) {
                product.stock += 1;
                await product.save();
            }
        }
        
        return true;
    }
}