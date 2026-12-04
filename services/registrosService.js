import repository from '../repository/registrosRepository.js'
/*
async function listar(atividade) {
    if (atividade) {
        const linhas = await repository.buscarPorNome(atividade)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum atividade foi encontrada'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }

}
async function listarPorId(codReg) {
    const registro = await repository.buscarPorId(codReg)
    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado.'
        }
    }
    return { dados: registro }

}
async function cadastrar(atividade, status_atv) {
    if (!atividade) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Erro ao cadastrar'
        }
    }
    const novoRegistro = await repository.inserir(atividade, status_atv)
    return { dados: novoRegistro }
}
async function alterar(codReg, atividade, status_atv) {
    const atualizado = await repository.atualizar(codReg, atividade, status_atv)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser alterado.'
        }
    }
    return {
        dados: {
            codReg: Number(codReg),
            atividade,
            status_atv
        }
    }
}
async function excluir(codReg) {
    const excluido = await repository.deletar(codReg)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro diário não encontrado para ser excluído.'
        }
    }
    return {
        erro: false
    }

}


*/
//codLaércio↑

//codBryan↓

async function listar2(nome_i) {
    if (nome_i) {
        const linhas = await repository.buscarPorNome2(nome_i)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum instrutor foi encontrado'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscartodos2()
    return { dados: linhas }
}

async function listarPorId2(codInstrutor) {
    const instrutor = await repository.buscarPorId2(codInstrutor)
    if (!instrutor) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado.'
        }
    }
    return { dados: instrutor }
}

async function cadastrar2(nome_i, especialidade, telefone) {
    if (!nome_i || !especialidade || !telefone) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Erro ao cadastrar'
        }
    }
    const novoInstrutor = await repository.inserir2(nome_i, especialidade, telefone)
    return { dados: novoInstrutor }
}

async function alterar2(codInstrutor, nome_i, especialidade, telefone) {
    const atualizado = await repository.atualizar2(codInstrutor, nome_i, especialidade, telefone)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser alterado.'
        }
    }
    return {
        dados: {
            codInstrutor: Number(codInstrutor),
            nome_i,
            especialidade,
            telefone
        }
    }
}

async function excluir2(codInstrutor) {
    const excluido = await repository.deletar2(codInstrutor)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não encontrado para ser excluído.'
        }
    }
    return {
        erro: false
    }
}

export default { listar, listarPorId, cadastrar, alterar, excluir,
     listar2, listarPorId2, cadastrar2, alterar2, excluir2 }