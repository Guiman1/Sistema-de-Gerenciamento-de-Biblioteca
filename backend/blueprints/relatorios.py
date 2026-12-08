from flask import Blueprint, jsonify
from blueprints.emprestimos import para_json
from services.emprestimo_service import EmprestimoService
from services.livro_service import LivroService

relatorios_bp = Blueprint('relatorios', __name__, url_prefix='/api/relatorios')

@relatorios_bp.get('/ativos')
def listar_ativos():
    return jsonify([para_json(e) for e in EmprestimoService.listar_ativos()])

@relatorios_bp.get('/devolvidos')
def listar_devolvidos():
    return jsonify([para_json(e) for e in EmprestimoService.listar_devolvidos()])

@relatorios_bp.get('/atrasados')
def listar_atrasados():
    return jsonify([para_json(e) for e in EmprestimoService.listar_atrasados()])

@relatorios_bp.get('/resumo')
def resumo():
    return jsonify(total_livros=len(LivroService.listar_livros()),
                   livros_disponiveis=len(LivroService.listar_disponiveis()),
                   emprestimos_ativos=len(EmprestimoService.listar_ativos()),
                   emprestimos_atrasados=len(EmprestimoService.listar_atrasados()),
                   emprestimos_devolvidos=len(EmprestimoService.listar_devolvidos()))