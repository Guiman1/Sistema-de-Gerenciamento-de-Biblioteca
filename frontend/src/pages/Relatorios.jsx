import { useEffect, useState } from 'react'
import { api, dataBR } from '../api'

const abas = { ativos: 'Ativos', atrasados: 'Atrasados', devolvidos: 'Devolvidos' }
const classes = { ativos: 'ativo', atrasados: 'atrasado', devolvidos: 'devolvido' }

export default function Relatorios() {
  const [aba, setAba] = useState('ativos')
  const [resumo, setResumo] = useState({})
  const [lista, setLista] = useState([])

  useEffect(() => {
    api.get('/relatorios/resumo').then((r) => setResumo(r.data))
  }, [])

  useEffect(() => {
    api.get(`/relatorios/${aba}`).then((r) => setLista(r.data))
  }, [aba])

  return (
    <>
      <div className="cards">
        <div className="card"><h3>{resumo.total_livros ?? '-'}</h3><p>Livros cadastrados</p></div>
        <div className="card"><h3>{resumo.livros_disponiveis ?? '-'}</h3><p>Livros disponíveis</p></div>
        <div className="card"><h3>{resumo.emprestimos_ativos ?? '-'}</h3><p>Empréstimos ativos</p></div>
      </div>

      <section className="painel" style={{ marginTop: 25 }}>
        <h3>Empréstimos</h3>
        <div className="busca">
          {Object.entries(abas).map(([chave, nome]) => (
            <button key={chave} className="botao" onClick={() => setAba(chave)}>{nome}</button>
          ))}
        </div>
        <div className="tabela-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Livro</th>
                <th>Empréstimo</th>
                <th>Previsão</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((e) => (
                <tr key={e.id}>
                  <td>{e.id}</td>
                  <td>{e.titulo}</td>
                  <td>{dataBR(e.data_emprestimo)}</td>
                  <td>{dataBR(e.data_prevista_devolucao)}</td>
                  <td><span className={`status ${classes[aba]}`}>{abas[aba]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          {lista.length === 0 && <p className="vazio">Nenhum empréstimo encontrado.</p>}
        </div>
      </section>
    </>
  )
}