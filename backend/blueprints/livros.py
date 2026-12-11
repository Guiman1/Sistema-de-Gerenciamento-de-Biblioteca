from flask import Blueprint, request, jsonify
from modelos.livro import Livro
from services.livro_service import LivroService

livros_bp = Blueprint('livros', __name__, url_prefix='/api/livros')

CAMPOS = ['id', 'titulo', 'autor', 'genero', 'ano_publicacao', 'isbn',
          'total_exemplares', 'total_disponivel']

@livros_bp.get('')
def listar_livros():
    busca = request.args.get('busca', '')
    livros = LivroService.pesquisar_livros(busca) if busca else LivroService.listar_livros()
    return jsonify([{c: getattr(l, c) for c in CAMPOS} for l in livros])

@livros_bp.post('')
def cadastrar_livro():
    dados = request.get_json()
    total = int(dados['quantidade_total'])
    ano = dados.get('ano_publicacao')
    livro = Livro(titulo=dados['titulo'],
                  autor=dados['autor'],
                  isbn=dados['isbn'],
                  genero=dados['genero'],
                  ano_publicacao=int(ano) if ano else None,
                  total_exemplares=total,
                  total_disponivel=total)
    mensagem = LivroService.cadastrar_livro(livro)
    return jsonify(mensagem=mensagem), 201 if 'sucesso' in mensagem else 400

@livros_bp.delete('/<int:id>')
def excluir_livro(id):
    mensagem = LivroService.remover_livro(id)
    return jsonify(mensagem=mensagem), 200 if 'sucesso' in mensagem else 400
