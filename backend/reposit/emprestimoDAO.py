from configdb import db
from modelos.emprestimo import Emprestimo
from datetime import datetime

class EmprestimoDAO:

    @staticmethod
    def criar_emprestimo(emprestimo):
        db.session.add(emprestimo)
        db.session.commit()

    @staticmethod
    def buscar_emprestimo_id(emprestimo_id):
        return db.session.get(Emprestimo, emprestimo_id)

    @staticmethod
    def listar_emprestimos():
        return Emprestimo.query.all()

    @staticmethod
    def existe_emprestimo_ativo_do_livro(livro_id):
        return Emprestimo.query.filter_by(livro_id=livro_id, status=False).first() is not None

    @staticmethod
    def atualizar_emprestimo(emprestimo):
        db.session.add(emprestimo)
        db.session.commit()

    @staticmethod
    def listar_por_status(status):
        return Emprestimo.query.filter_by(status=status).all()

    @staticmethod
    def listar_atrasados():
        return Emprestimo.query.filter(
            Emprestimo.status == False,
            Emprestimo.data_prevista_devolucao < datetime.now()).all()