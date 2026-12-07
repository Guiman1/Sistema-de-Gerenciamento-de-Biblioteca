from flask import Blueprint, jsonify
from services.emprestimo_service import EmprestimoService
from reposit.emprestimoDAO import EmprestimoDAO

devolucoes_bp = Blueprint('devolucoes', __name__, url_prefix='/api/devolucoes')

@devolucoes_bp.post('/<int:id>')
def registrar_devolucao(id):
    emprestimo = EmprestimoDAO.buscar_emprestimo_id(id)
    if emprestimo is None:
        return jsonify(mensagem='Empréstimo não encontrado.'), 404
    mensagem = EmprestimoService.registrar_devolucao(emprestimo)
    return jsonify(mensagem=mensagem), 200 if 'sucesso' in mensagem else 400
