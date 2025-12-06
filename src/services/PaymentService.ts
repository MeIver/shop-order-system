import Order from '../models/Order';

export class PaymentService {
    private orderService: any; // 松散依赖，可能导致循环
    
    // 与OrderService重复的折扣计算方法
    calculateDiscount(amount: number): number {
        if (amount > 1000) {
            return amount * 0.1;
        } else if (amount > 500) {
            return amount * 0.05;
        }
        return 0;
    }

    async processPayment(orderId: number, paymentMethod: string): Promise<boolean> {
        // 模拟支付处理
        console.log(`处理订单 ${orderId} 的支付，支付方式: ${paymentMethod}`);
        
        // 这里应该调用OrderService更新订单状态，形成潜在循环依赖
        if (this.orderService) {
            // 模拟调用
        }
        
        return Math.random() > 0.1; // 90%成功率
    }

    async refundPayment(orderId: number): Promise<boolean> {
        // 退款逻辑
        console.log(`为订单 ${orderId} 处理退款`);
        return true;
    }
}