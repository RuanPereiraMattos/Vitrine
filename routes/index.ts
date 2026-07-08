import { Router, type Request, type Response } from 'express';
import ControllerVitrine from '../controller/ControllerVitrine';

const router = Router();

router.get('/list/produtos', async (req: Request, resp: Response) => {
    try {
        const data = await ControllerVitrine.listProdutos();
        resp.json(data);
    } catch (error) {
        console.error(error);
        resp.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/list/categorias', async (req: Request, resp: Response) => {
    try {
        const data = await ControllerVitrine.listCategorias();
        resp.json(data);
    } catch (error) {
        console.error(error);
        resp.status(500).json({ error: 'Internal server error' });
    }
});

router.get('/list/subcategorias', async (req: Request, resp: Response) => {
    try {
        const data = await ControllerVitrine.listSubCategorias();
        resp.json(data);
    } catch (error) {
        console.error(error);
        resp.status(500).json({ error: 'Internal server error' });
    }
});

// router.get('/find/:id', async (req: Request, resp: Response) => {
//     try {
//         console.log({ params: req.params });

//         const id = req.params.id;
//         const data = await ControllerVitrine.find(id);
//         resp.json(data);
//     } catch (error) {
//         console.error(error);
//         resp.status(500).json({ error: 'Internal server error' });
//     }
// });

router.post('/create', async (req: Request, resp: Response) => {
    try {
        const data = req.body;
        const returnData = await ControllerVitrine.create(data);
        resp.status(201).json(returnData);
    } catch (error) {
        console.error(error);
        resp.status(500).json({ error: 'Internal server error' });
    }
});

// router.put('/update/description/:id', async (req: Request, resp: Response) => {
//     try {
//         const id = req.params.id;
//         const { description } = req.body;
//         const returnData = await ControllerVitrine.updateDescription({id, description});
//         resp.status(201).json(returnData);
//     } catch (error) {
//         console.error(error);
//         resp.status(500).json({ error: 'Internal server error' });
//     }
// });

// router.put('/update/start_date/:id', async (req: Request, resp: Response) => {
//     try {
//         const id = req.params.id;
//         const { start_date } = req.body;
//         const returnData = await ControllerVitrine.updateStartDate({id, start_date});
//         resp.status(201).json(returnData);
//     } catch (error) {
//         console.error(error);
//         resp.status(500).json({ error: 'Internal server error' });
//     }
// });

// router.put('/update/end_date/:id', async (req: Request, resp: Response) => {
//     try {
//         const id = req.params.id;
//         const { end_date } = req.body;
//         const returnData = await ControllerVitrine.updateEndDate({id, end_date});
//         resp.status(201).json(returnData);
//     } catch (error) {
//         console.error(error);
//         resp.status(500).json({ error: 'Internal server error' });
//     }
// });

export default router;