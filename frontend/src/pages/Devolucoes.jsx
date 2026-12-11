import { useEffect, useState } from 'react'
import { api, dataBR } from '../api'

export default function Devolucoes({ executar }) {
  const [pendentes, setPendentes] = useState([])
  const hoje = new Date().toLocaleDateString('en-CA') // AAAA-MM-DD

  const carregar = () =>
    api.get('/emprestimos').then((r) => setPendentes(r.data.filter((e) => !e.status)))

  useEffect(() => { carregar() }, [])

  async function devolver(id) {
    if (await executar(() => api.post(`/devolucoes/${id}`))) carregar()
  }

  return (
    <section className="painel">
      <h3>Empréstimos aguardando devolução</h3>
      <div className="tabela-container">
        <table>
          <thead><tr><th>Livro</th><th>Data do empréstimo</th><th>Devolução prevista</th><th>Situação</th><th>Ação</th></tr></thead>
          <tbody>
            {pendentes.map((e) => {
              const atrasado = e.data_prevista_devolucao && e.data_prevista_devolucao < hoje
              return (
                <tr key={e.id}>
                  <td>{e.titulo}</td>
                  <td>{dataBR(e.data_emprestimo)}</td>
                  <td>{dataBR(e.data_prevista_devolucao)}</td>
                  <td><span className={`status ${atrasado ? 'atrasado' : 'ativo'}`}>{atrasado ? 'Atrasado' : 'No prazo'}</span></td>
                  <td><button className="botao" onClick={() => devolver(e.id)}>Registrar devolução</button></td>
                </tr>
              )
            })}
            {pendentes.length === 0 && <tr><td colSpan="5" className="vazio">Não existem empréstimos aguardando devolução.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  )
}
