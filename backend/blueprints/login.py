from flask import Blueprint, request, session, jsonify

login_bp = Blueprint('login', __name__, url_prefix='/api')

EMAIL = 'admin@gmail.com'
SENHA = 'admin'

@login_bp.before_app_request
def exigir_login():
    if request.blueprint != 'login' and not session.get('logado'):
        return jsonify(mensagem='Faça login.'), 401

@login_bp.get('/sessao')
def sessao():
    return jsonify(logado=bool(session.get('logado')))

@login_bp.post('/login')
def entrar():
    dados = request.get_json()
    if dados.get('email') == EMAIL and dados.get('senha') == SENHA:
        session['logado'] = True
        return jsonify(logado=True)
    return jsonify(mensagem='Email ou senha inválidos.'), 401

@login_bp.post('/logout')
def sair():
    session.clear()
    return jsonify(logado=False)
