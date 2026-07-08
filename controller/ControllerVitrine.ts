import VitrineDAO from '../dao/VitrineDAO';

class ControllerVitrine {

    async listProdutos() {
        const data = await VitrineDAO.allProdutos();
        return data;
    }

    async listCategorias() {
        const data = await VitrineDAO.allCategorias();
        return data;
    }

    async listSubCategorias() {
        const data = await VitrineDAO.allSubCategorias();
        return data;
    }

    async find(id) {
        const data = await VitrineDAO.find(id);
        return data;
    }

    async create(data: {nome: string, descricao: string, valor: number, quantidade: number, disponibilidade: number}) {
        const returnData = await VitrineDAO.create(data);

        return data;
    }

    async updateDescription(data){
        const returnData = await VitrineDAO.updateDescription(data.id, data.description);
        console.log("Return Data: ", returnData)
        return returnData;
    }

    async updateStartDate(data){
        const returnData = await VitrineDAO.updateStartDate(data.id, data.start_date);
        console.log("Return Data: ", returnData)
        return returnData;
    }

    async updateEndDate(data){
        const returnData = await VitrineDAO.updateEndDate(data.id, data.end_date);
        console.log("Return Data: ", returnData)
        return returnData;
    }

}

export default new ControllerVitrine();