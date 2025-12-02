import { group } from "../../domain/GroupOrders";
import OrderDAO from "../../infra/dao/OrderDAO";
import { inject } from "../../infra/di/Registry";
import OrderRepository from "../../infra/repository/OrderRepository";

export default class GetDepthQuery {
    @inject("orderDAO")
    orderDAO!: OrderDAO;

    async execute (marketId: string): Promise<any> {
        const depth = await this.orderDAO.getDepth(marketId);
        return depth;
    }
}

