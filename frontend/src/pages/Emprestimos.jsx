import { useEffect, useState } from 'react'
import { api, dataBR } from '../api'

export default function Emprestimos({ executar }) {
  const [livros, setLivros] = useState([])
  const [emprestimos, setEmprestimos] = useState([])

  function carregar() {
    api.get('/livros').then((r) => setLivros(r.data))
    api.get('/emprestimos').then((r) => setEmprestimos(r.data))
  }

  useEffect(carregar, [])

  async function registrar(e) {
    e.preventDefault()
    const form = e.target
    const ok = await executar(() => api.post('/emprestimos', Object.fromEntries(new FormData(form))))
    if (ok) { form.reset(); carregar() }
  }

  return (
    <>
      <section className="painel">
        <h3>Novo empréstimo</h3>
        <form className="formulario" onSubmit={registrar}>
          <label className="campo">Livro disponível
            <select name="livro_id" required>
              <option value="">Selecione um livro</option>
              {livros.filter((l) => l.total_disponivel > 0).map((l) => (
                <option key={l.id} value={l.id}>{l.titulo} — {l.autor} ({l.total_disponivel} disponíveis)</option>
              ))}
            </select>
          </label>
          <label className="campo">Data do empréstimo<input type="date" name="data_emprestimo" required /></label>
          <label className="campo">Previsão de devolução<input type="date" name="data_prevista_devolucao" required /></label>
          <button className="botao">Registrar empréstimo</button>
        </form>
      </section>

      <section className="painel">
        <h3>Empréstimos registrados</h3>
        <div className="tabela-container">
          <table>
            <thead><tr><th>Livro</th><th>Data do empréstimo</th><th>Devolução prevista</th><th>Status</th></tr></thead>
            <tbody>
              {emprestimos.map((e) => (
                <tr key={e.id}>
                  <td>{e.titulo}</td>
                  <td>{dataBR(e.data_emprestimo)}</td>
                  <td>{dataBR(e.data_prevista_devolucao)}</td>
                  <td><span className={`status ${e.status ? 'devolvido' : 'ativo'}`}>{e.status ? 'Devolvido' : 'Ativo'}</span></td>
                </tr>
              ))}
              {emprestimos.length === 0 && <tr><td colSpan="4" className="vazio">Nenhum empréstimo registrado.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
