const Repository = require('./Repository');

class ProductRepository extends Repository {
    constructor(prisma) {
        super(prisma.produto);
    }
}

module.exports = ProductRepository;