from datetime import datetime
from flask import Blueprint, request, jsonify
from modelos.emprestimo import Emprestimo
from services.emprestimo_service import EmprestimoService
from reposit.emprestimoDAO import EmprestimoDAO

emprestimos_bp = Blueprint('emprestimos', __name__, url_prefix='/api/emprestimos')

def para_json(e):
    prevista = e.data_prevista_devolucao
    return {'id': e.id, 'titulo': e.livro.titulo, 'status': e.status,
            'data_emprestimo': e.data_emprestimo.date().isoformat(),
            'data_prevista_devolucao': prevista.date().isoformat() if prevista else None}

@emprestimos_bp.get('')
def listar_emprestimos():
    return jsonify([para_json(e) for e in EmprestimoDAO.listar_emprestimos()])

@emprestimos_bp.post('')
def registrar_emprestimo():
    dados = request.get_json()
    emprestimo = Emprestimo(
        livro_id=int(dados['livro_id']),
        data_emprestimo=datetime.fromisoformat(dados['data_emprestimo']),
        data_prevista_devolucao=datetime.fromisoformat(dados['data_prevista_devolucao']),
        status=False)
    mensagem = EmprestimoService.registrar_emprestimo(emprestimo)
    return jsonify(mensagem=mensagem), 201 if 'sucesso' in mensagem else 400
