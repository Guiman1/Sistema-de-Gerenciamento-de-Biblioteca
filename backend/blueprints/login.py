from flask import Blueprint, request, jsonify
from flask_login import LoginManager, UserMixin, login_user, logout_user, current_user

login_bp = Blueprint('login', __name__, url_prefix='/api')
login_manager = LoginManager()

EMAIL = 'admin@gmail.com'
SENHA = 'admin'

class Usuario(UserMixin):
    id = EMAIL

@login_manager.user_loader
def carregar_usuario(usuario_id):
    if usuario_id == EMAIL:
        return Usuario()
    return None

@login_bp.before_app_request
def exigir_login():
    if request.blueprint != 'login' and not current_user.is_authenticated:
        return jsonify(mensagem='Faça login.'), 401

@login_bp.get('/sessao')
def sessao():
    return jsonify(logado=current_user.is_authenticated)

@login_bp.post('/login')
def entrar():
    dados = request.get_json()
    if dados.get('email') == EMAIL and dados.get('senha') == SENHA:
        login_user(Usuario())
        return jsonify(logado=True)
    return jsonify(mensagem='Email ou senha inválidos.'), 401

@login_bp.post('/logout')
def sair():
    logout_user()
    return jsonify(logado=False)