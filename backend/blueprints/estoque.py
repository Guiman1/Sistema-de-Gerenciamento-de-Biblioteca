from flask import Blueprint, request, jsonify
from services.livro_service import LivroService

estoque_bp = Blueprint('estoque', __name__, url_prefix='/api/estoque')

CAMPOS = ['id', 'titulo', 'autor', 'genero', 'ano_publicacao', 'isbn',
          'total_exemplares', 'total_disponivel']

@estoque_bp.get('/<int:id>')
def buscar_livro(id):
    livro = LivroService.buscar_livro_id(id)
    if livro is None:
        return jsonify(mensagem='Livro não encontrado.'), 404
    return jsonify({c: getattr(livro, c) for c in CAMPOS})

@estoque_bp.get('/disponiveis')
def listar_disponiveis():
    livros = LivroService.listar_disponiveis()
    return jsonify([{c: getattr(l, c) for c in CAMPOS} for l in livros])

@estoque_bp.put('/<int:id>')
def atualizar_estoque(id):
    dados = request.get_json()
    mensagem = LivroService.atualizar_livro(id, int(dados['total_exemplares']), int(dados['total_disponivel']))
    return jsonify(mensagem=mensagem), 200 if 'sucesso' in mensagem else 400