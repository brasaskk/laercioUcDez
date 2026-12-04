import conexao from '../config/db.js'

/*async function buscarTodos() {
    const [linhas] = await conexao.query('select * from tbregistrosdiarios')
    return linhas
}
async function buscarPorNome(atividade) {
    const sql = 'select * from tbregistrosdiarios where atividade like ?'
    const [linhas] = await conexao.query(sql, [`%${atividade}%`])
    return linhas
}
async function buscarPorId(codReg) {
    const [linhas] = await conexao.query(
        'select * from tbregistrosdiarios where codReg = ?', [codReg])
    return linhas[0]

}
async function inserir(atividade, status_atv) {
    const sql = 'insert into tbregistrosdiarios(atividade,status_atv)values(?,?)'
    const [resultado] = await conexao.query(sql, [atividade, status_atv])

    return {
        codReg: resultado.insertId,
        atividade,
        status_atv
    }

}
async function atualizar(codReg, atividade, status_atv) {
    const sql = 'update tbregistrosdiarios set atividade = ?, status_atv = ? where codReg = ?'
    const [resultado] = await conexao.query(sql, [atividade, status_atv, codReg])
    return resultado.affectedRows > 0

}
async function deletar(codReg) {
    const sql = 'delete from tbregistrosdiarios where codReg = ?'
    const [resultado] = await conexao.query(sql, [codReg])
    return resultado.affectedRows > 0

}*/

//codLaércio↑

//codBryan↓


async function buscartodos2() {
    const [linhas] = await conexao.query('select * from tbInstrutores')
    return linhas
}

async function buscarPorNome2(nome_i) {
    const sql = 'select * from tbInstrutores where nome_i like ?'
    const [linhas] = await conexao.query(sql, [`%${nome_i}%`])
    return linhas
}

async function buscarPorId2(codInstrutor) {
    const [linhas] = await conexao.query(
        'select * from tbInstrutores where codInstrutor = ?', [codInstrutor])
    return linhas
}

async function inserir2(nome_i, especialidade, telefone) {
    const sql = 'insert into tbInstrutores(nome_i, especialidade, telefone)values(?,?,?)'
    const [resultado] = await conexao.query(sql, [nome_i, especialidade, telefone])
    return resultado.affectedRows > 0
}

async function atualizar2(codInstrutor, nome_i, especialidade, telefone) {
    const sql = 'update tbInstrutores set nome_i = ?, especialidade = ?, telefone = ? where codInstrutor = ?'
    const [resultado] = await conexao.query(sql, [nome_i, especialidade, telefone, codInstrutor])
    return resultado.affectedRows > 0
}

async function deletar2(codInstrutor) {
    const sql = 'delete from tbInstrutores where codInstrutor = ?'
    const [resultado] = await conexao.query(sql, [codInstrutor])
    return resultado.affectedRows > 0
}

export default {
    buscarTodos, buscarPorNome,
    buscarPorId, inserir,
    atualizar, deletar,
    buscartodos2, buscarPorNome2,
    buscarPorId2, inserir2,
    atualizar2, deletar2
}