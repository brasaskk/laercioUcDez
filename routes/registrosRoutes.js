import { Router } from "express"
import controller from '../controllers/registrosController.js'

const router = Router()
/*
router.get('/', controller.listar)
router.get('/:codReg', controller.listarPorId)
router.post('/', controller.cadastrar)
router.put('/:codReg', controller.alterar)
router.delete('/:codReg', controller.excluir)
*/
router.get('/', controller.listar2)
router.get('/:codInstrutor', controller.listarPorId2)
router.post('/', controller.cadastrar2)
router.put('/:codInstrutor', controller.alterar2)
router.delete('/:codInstrutor', controller.excluir2)

export default router
