// 上帝类 - 承担过多职责
export default class Order {
    id: number = 0;
    userId: number = 0;
    productIds: number[] = [];
    totalAmount: number = 0;
    discount: number = 0;
    shippingInfo: any = {};
    status: string = 'pending';
    createdAt: Date = new Date();
    updatedAt: Date = new Date();

    // 数据验证方法（应该放在服务层）
    validate(): boolean {
        if (this.userId <= 0) return false;
        if (this.productIds.length === 0) return false;
        if (this.totalAmount <= 0) return false;
        if (!this.shippingInfo.address) return false;
        return true;
    }

    // 业务逻辑方法（应该放在服务层）
    calculateTax(): number {
        return this.totalAmount * 0.1;
    }

    // 格式化方法（应该放在DTO或展示层）
    toJSON(): any {
        return {
            id: this.id,
            userId: this.userId,
            productCount: this.productIds.length,
            totalAmount: this.totalAmount,
            discount: this.discount,
            status: this.status,
            createdAt: this.createdAt.toISOString()
        };
    }

    // 数据库操作方法（应该放在Repository层）
    static async findById(id: number): Promise<Order | null> {
        // 模拟数据库查询
        return null;
    }

    async save(): Promise<boolean> {
        // 模拟保存到数据库
        return true;
    }

    // 通知方法（应该放在单独的通知服务）
    sendConfirmationEmail(): void {
        console.log(`发送订单确认邮件，订单ID: ${this.id}`);
    }
}