import { json } from 'express';
import service from '../services/registrosService.js'
/*
async function listar(req, res) {
    try {
        const { atividade } = req.query
        const resultado = await service.listar(atividade)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as atividades no banco de dados'
        })
    }

}
async function listarPorId(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await service.listarPorId(codReg)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar as registros diários no banco de dados'
        })
    }

}
async function cadastrar(req, res) {
    try {
        const { atividade, status_atv } = req.body
        const resultado = await service.cadastrar(atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Registro cadastrado com sucesso.',
            registro: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar registros diários no banco de dados'
        })
    }

}
async function alterar(req, res) {
    try {
        const { codReg } = req.params
        const { atividade, status_atv } = req.body
        const resultado = await service.alterar(codReg, atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Registro diário alterado com sucesso.',
            registro: resultado.dados1
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar registros diários no banco de dados'
        })
    }

}
async function excluir(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await service.excluir(codReg)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Registro diário excluído com sucesso.'
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir registros diários no banco de dados'
        })
    }

}


    
*/
//codLaércio↑

//codBryan↓

async function listar2(req, res) {
    try {
        const { nome_i } = req.query
        const resultado = await service.listar2(nome_i)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar instrutores no banco de dados'
        })
    }
}

async function listarPorId2(req, res) {
    try {
        const { codInstrutor } = req.params
        const resultado = await service.listarPorId2(codInstrutor)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar instrutores no banco de dados'
        })
    }
}

async function cadastrar2(req, res) {
    try {
        const { nome_i, especialidade, telefone } = req.body
        const resultado = await service.cadastrar2(nome_i, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.status(201).json({
            mensagem: 'Instrutor cadastrado com sucesso.',
            instrutor: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar instrutor no banco de dados'
        })
    }
}

async function alterar2(req, res) {
    try {
        const { codInstrutor } = req.params
        const { nome_i, especialidade, telefone } = req.body
        const resultado = await service.alterar2(codInstrutor, nome_i, especialidade, telefone)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }

        res.json({
            mensagem: 'Instrutor alterado com sucesso.',
            instrutor: resultado.dados
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao alterar instrutor no banco de dados'
        })
    }
}


async function excluir2(req, res) {
    try {
        const { codInstrutor } = req.params
        const resultado = await service.excluir2(codInstrutor)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Instrutor excluído com sucesso.'
        })
    }catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao excluir instrutor no banco de dados'
        })
    }
}




export default {
    listar, listarPorId, cadastrar, alterar, excluir,
     listar2, listarPorId2, cadastrar2, alterar2, excluir2
}