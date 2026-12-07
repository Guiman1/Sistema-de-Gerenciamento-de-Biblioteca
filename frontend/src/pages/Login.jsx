import { useState } from 'react'
import { api, erroDe } from '../api'

export default function Login({ aoEntrar }) {
  const [erro, setErro] = useState('')

  async function entrar(e) {
    e.preventDefault()
    try {
      await api.post('/login', Object.fromEntries(new FormData(e.target)))
      aoEntrar()
    } catch (err) {
      setErro(erroDe(err))
    }
  }

  return (
    <main style={{ maxWidth: 400, margin: '80px auto', padding: '0 20px' }}>
      <section className="painel">
        <h3>Entrar na Biblioteca</h3>
        {erro && <div className="alerta error">{erro}</div>}
        <form onSubmit={entrar} style={{ display: 'grid', gap: 18 }}>
          <label className="campo">Email<input type="email" name="email" required /></label>
          <label className="campo">Senha<input type="password" name="senha" required /></label>
          <button className="botao">Entrar</button>
        </form>
      </section>
    </main>
  )
}
