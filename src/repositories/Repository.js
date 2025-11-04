const IRepository = require('../interfaces/IRepository');

class Repository extends IRepository {
    constructor(model) {
        super();
        this.model = model;
    }

    async create(data){
        return await this.model.create(data);
    }

    async findAll(include){
        return await this.model.findMany({include});
    }

    async findById(id){
        return await this.model.findById({where: {id}, include});
    }

    async update(id, data){
        return await this.model.update({where: {id}, data});
    }

    async delete(id){
        return await this.model.delete({id});
    }
}

module.exports = Repository;