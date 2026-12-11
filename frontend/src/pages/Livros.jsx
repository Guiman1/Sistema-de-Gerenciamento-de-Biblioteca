import { useEffect, useState } from 'react'
import { api } from '../api'

const campos = [
  ['titulo', 'Título', { maxLength: 100, required: true }],
  ['autor', 'Autor', { maxLength: 50, required: true }],
  ['isbn', 'ISBN', { maxLength: 13, required: true }],
  ['genero', 'Categoria', { maxLength: 20, required: true }],
  ['ano_publicacao', 'Ano de publicação', { type: 'number', min: 1 }],
  ['quantidade_total', 'Quantidade total', { type: 'number', min: 1, defaultValue: 1, required: true }],
]

export default function Livros({ executar }) {
  const [livros, setLivros] = useState([])
  const [busca, setBusca] = useState('')

  const carregar = (termo = busca) =>
    api.get('/livros', { params: { busca: termo } }).then((r) => setLivros(r.data))

  useEffect(() => { carregar() }, [])

  async function cadastrar(e) {
    e.preventDefault()
    const form = e.target
    const ok = await executar(() => api.post('/livros', Object.fromEntries(new FormData(form))))
    if (ok) { form.reset(); carregar() }
  }

  async function excluir(livro) {
    if (!window.confirm(`Excluir "${livro.titulo}" e o histórico de empréstimos dele?`)) return
    if (await executar(() => api.delete(`/livros/${livro.id}`))) carregar()
  }

  return (
    <>
      <section className="painel">
        <h3>Cadastrar livro</h3>
        <form className="formulario" onSubmit={cadastrar}>
          {campos.map(([nome, rotulo, props]) => (
            <label className="campo" key={nome}>{rotulo}<input name={nome} {...props} /></label>
          ))}
          <button className="botao">Cadastrar livro</button>
        </form>
      </section>

      <section className="painel">
        <h3>Livros cadastrados</h3>
        <form className="busca" onSubmit={(e) => { e.preventDefault(); carregar() }}>
          <input type="search" placeholder="Pesquisar por título ou autor"
                 value={busca} onChange={(e) => setBusca(e.target.value)} />
          <button className="botao">Pesquisar</button>
        </form>
        <div className="tabela-container">
          <table>
            <thead>
              <tr><th>Título</th><th>Autor</th><th>ISBN</th><th>Disponíveis</th><th>Total</th><th>Ações</th></tr>
            </thead>
            <tbody>
              {livros.map((l) => (
                <tr key={l.id}>
                  <td>{l.titulo}</td><td>{l.autor}</td><td>{l.isbn}</td>
                  <td>{l.total_disponivel}</td><td>{l.total_exemplares}</td>
                  <td><button className="botao-excluir" onClick={() => excluir(l)}>Excluir</button></td>
                </tr>
              ))}
              {livros.length === 0 && <tr><td colSpan="6" className="vazio">Nenhum livro encontrado.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
