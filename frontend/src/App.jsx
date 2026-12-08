import { useEffect, useState } from 'react'
import { api, erroDe } from './api'
import Login from './pages/Login.jsx'
import Livros from './pages/Livros.jsx'
import Emprestimos from './pages/Emprestimos.jsx'
import Devolucoes from './pages/Devolucoes.jsx'
import Relatorios from './pages/Relatorios.jsx'

const paginas = {
  inicio: { menu: 'Início', titulo: 'Sistema de Biblioteca' },
  livros: { menu: 'Acervo de livros', titulo: 'Gerenciamento do Acervo', Tela: Livros },
  emprestimos: { menu: 'Empréstimos', titulo: 'Registro de Empréstimos', Tela: Emprestimos },
  devolucoes: { menu: 'Devoluções', titulo: 'Registro de Devoluções', Tela: Devolucoes },
  relatorios: { menu: 'Relatórios', titulo: 'Relatórios de Empréstimos', Tela: Relatorios },
}

export default function App() {
  const [logado, setLogado] = useState(false)
  const [pagina, setPagina] = useState('inicio')
  const [alerta, setAlerta] = useState(null)

  useEffect(() => {
    api.get('/sessao').then((r) => setLogado(r.data.logado)).catch(() => {})
  }, [])

  async function executar(acao) {
    try {
      const r = await acao()
      setAlerta({ tipo: 'success', texto: r.data.mensagem })
      return true
    } catch (e) {
      if (e.response?.status === 401) setLogado(false)
      setAlerta({ tipo: 'error', texto: erroDe(e) })
      return false
    }
  }

  function abrir(nova) {
    setPagina(nova)
    setAlerta(null)
  }

  async function sair() {
    await api.post('/logout')
    setLogado(false)
    abrir('inicio')
  }

  if (!logado) return <Login aoEntrar={() => { setAlerta(null); setLogado(true) }} />

  const { titulo, Tela } = paginas[pagina]

  return (
    <>
      <aside className="sidebar">
        <h1 className="logo">Biblioteca</h1>
        <nav className="menu">
          {Object.entries(paginas).map(([chave, p]) => (
            <a key={chave} href="#" onClick={(e) => { e.preventDefault(); abrir(chave) }}>{p.menu}</a>
          ))}
          <a href="#" onClick={(e) => { e.preventDefault(); sair() }}>Sair</a>
        </nav>
      </aside>
      <main className="conteudo">
        <header className="cabecalho">
          <h2>{titulo}</h2>
          <p>Gerenciamento do acervo e circulação de livros</p>
        </header>
        {alerta && <div className={`alerta ${alerta.tipo}`}>{alerta.texto}</div>}
        {Tela && <Tela executar={executar} />}
      </main>
    </>
  )
}
