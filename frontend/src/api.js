import axios from 'axios'

export const api = axios.create({ baseURL: '/api' })

export const erroDe = (e) => e.response?.data?.mensagem || 'Não foi possível falar com o servidor.'

export const dataBR = (d) => (d ? d.split('-').reverse().join('/') : '-')
