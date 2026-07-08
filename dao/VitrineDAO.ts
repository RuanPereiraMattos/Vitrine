import Connection from "./Connection";

class VitrineDAO extends Connection {

    async allProdutos() {
        const db = await this.db;
        return db?.all('select * from produtos');
    }
    
    async allCategorias() {
        const db = await this.db;
        return db?.all('select * from categorias');
    }

    async allSubCategorias() {
        const db = await this.db;
        return db?.all('select * from sub_categorias');
    }

    async find(id) {
        const db = await this.db;
        return db?.get(`select * from produtos where id = ?`, [id]);

    }

    async create(data) {
        /* {
            "data": {
                "description": 'tarefa 1'
            }
        } */

        const db = await this.db;
        return db?.run(`insert into produtos(nome, descricao, valor, quantidade, disponibilidade) values(?, ?, ?, ?, ?)`, [data.nome, data.descricao, data.valor, data.quantidade, data.disponibilidade]);
        // "update produtos set description = ? where id = ?";
        // "update produtos set status = 1, start_date = ? where id = ?";
        // "update produtos set status = 2, finish_date = ? where id = ?";
    }

    async updateDescription(id, description){
        const db = await this.db;
        return db?.run(`UPDATE produtos SET description = ? WHERE id = ?`, [description, id]);
    }

    async updateStartDate(id, start_date){
        const db = await this.db;
        return db?.run(`UPDATE produtos SET status = 1, start_date = ? WHERE id = ?`, [start_date, id]);
    }

    async updateEndDate(id, end_date){
        const db = await this.db;
        return db?.run(`UPDATE produtos SET status = 1, end_date = ? WHERE id = ?`, [end_date, id]);
    }

}

export default new VitrineDAO();
