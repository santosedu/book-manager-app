import { useState, useEffect } from 'react';
import { Button, Table, Loading, Card, CardBody, EmptyState } from '../../components/ui';
import { useEmprestimosStore } from '../../stores/emprestimosStore';
import type { Emprestimo } from '../../types/entities';
import { EmprestimoForm } from './EmprestimoForm';

export function EmprestimosList() {
  const { 
    emprestimos, 
    loading, 
    error, 
    fetchAll, 
    finalizar, 
    delete: deleteEmprestimo 
  } = useEmprestimosStore();

  const [formOpen, setFormOpen] = useState(false);
  const [emprestimoToEdit, setEmprestimoToEdit] = useState<Emprestimo | null>(null);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleCreate = () => {
    setEmprestimoToEdit(null);
    setFormOpen(true);
  };

  const handleEdit = (emprestimo: Emprestimo) => {
    setEmprestimoToEdit(emprestimo);
    setFormOpen(true);
  };

  const handleFinalizar = async (id: number) => {
    if (window.confirm('Marcar empréstimo como devolvido?')) {
      await finalizar(id);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este empréstimo?')) {
      await deleteEmprestimo(id);
    }
  };

  const columns = [
    { 
      key: 'livro', 
      header: 'Livro', 
      render: (item: Emprestimo) => item.livro.titulo 
    },
    { 
      key: 'pessoa', 
      header: 'Pessoa', 
      render: (item: Emprestimo) => item.nomePessoa 
    },
    { 
      key: 'dataEmprestimo', 
      header: 'Data Empréstimo',
      render: (item: Emprestimo) => new Date(item.dataEmprestimo).toLocaleDateString()
    },
    { 
      key: 'dataDevolucao', 
      header: 'Data Devolução',
      render: (item: Emprestimo) => item.dataDevolucao ? new Date(item.dataDevolucao).toLocaleDateString() : '-'
    },
    { 
      key: 'ativo', 
      header: 'Status', 
      render: (item: Emprestimo) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          item.ativo
            ? 'bg-green-100 text-green-700'
            : 'bg-apple-gray-100 text-apple-gray-600'
        }`}>
          {item.ativo ? 'Ativo' : 'Devolvido'}
        </span>
      ) 
    },
    {
      key: 'acoes',
      header: 'Ações',
      render: (item: Emprestimo) => (
        <div className="flex gap-2">
          {item.ativo && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleFinalizar(item.emprestimoId)}
            >
              Finalizar
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEdit(item)}
          >
            Editar
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleDelete(item.emprestimoId)}
          >
            Excluir
          </Button>
        </div>
      ),
    },
  ];

  if (loading && emprestimos.length === 0) {
    return <Loading message="Carregando empréstimos..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-apple-gray-900">Empréstimos</h1>
          <p className="text-apple-gray-500">Gerencie os empréstimos de seus livros para amigos.</p>
        </div>
        <Button onClick={handleCreate}>Novo Empréstimo</Button>
      </div>

      {error && (
        <Card className="border-apple-red/50 bg-apple-red/5">
          <CardBody>
            <p className="text-apple-red">Erro ao carregar empréstimos: {error}</p>
            <Button variant="secondary" onClick={() => fetchAll()} className="mt-4">
              Tentar novamente
            </Button>
          </CardBody>
        </Card>
      )}

      {!loading && emprestimos.length === 0 && !error ? (
        <EmptyState
          title="Nenhum empréstimo encontrado"
          description="Você ainda não registrou nenhum empréstimo de seus livros."
          action={
            <Button onClick={handleCreate}>Registrar Primeiro Empréstimo</Button>
          }
        />
      ) : (
        <Card className="overflow-hidden">
          <Table
            columns={columns}
            data={emprestimos}
            keyExtractor={(item) => item.emprestimoId}
            emptyMessage="Nenhum empréstimo encontrado"
          />
        </Card>
      )}

      <EmprestimoForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        emprestimo={emprestimoToEdit}
      />
    </div>
  );
}
