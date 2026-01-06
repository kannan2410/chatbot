import { getPrismaClient } from "../dbprisma/prisma"

const prisma = getPrismaClient();

export const productRepository = {
    getProduct(productId:number){
        return prisma.product.findUnique({
            where: { id: productId}
        })
    }
}