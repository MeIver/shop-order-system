// 模拟User模型
export default class User {
    id: number = 0;
    email: string = '';
    name: string = '';
    
    static async findById(id: number): Promise<User | null> {
        // 模拟数据库查询
        const user = new User();
        user.id = id;
        user.email = `user${id}@example.com`;
        user.name = `用户${id}`;
        return user;
    }
}