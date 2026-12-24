import { useEffect, useState } from 'react';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Loading } from '../../components/ui/Loading';
import { useAutoresStore } from '../../stores/autoresStore';
import { AutorForm } from './AutorForm';
import { AutorDelete } from './AutorDelete';
import type { Autor } from '../../types/entities';

export function AutoresList() {
  const { autores, loading, error, fetchAll, create, update, delete: deleteAutor } = useAutoresStore();
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [autorToEdit, setAutorToEdit] = useState<Autor | null>(null);
  const [autorToDelete, setAutorToDelete] = useState<Autor | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleCreate = () => {
    setAutorToEdit(null);
    setFormOpen(true);
  };

  const handleEdit = (autor: Autor) => {
    setAutorToEdit(autor);
    setFormOpen(true);
  };

  const handleDeleteClick = (autor: Autor) => {
    setAutorToDelete(autor);
    setDeleteOpen(true);
  };
  const handleFormSubmit = async (nome: string) => {
    setActionLoading(true);
    try {
      if (autorToEdit) {
        await update(autorToEdit.autorId, { nome });
      } else {
        await create({ nome });
      }
      await fetchAll();
    } finally {
      setActionLoading(false);
    }
  };
  const handleDeleteConfirm = async () => {
    if (!autorToDelete) return;
    setActionLoading(true);
    try {
      await deleteAutor(autorToDelete.autorId);
      await fetchAll();
    } finally {
      setActionLoading(false);
      setDeleteOpen(false);
    }
  };

  const columns = [
    { key: 'autorId', header: 'ID' },
    { key: 'nome', header: 'Nome' },
    {
      key: 'actions',
      header: 'Ações',
      render: (autor: Autor) => (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => handleEdit(autor)} className="text-sm px-3 py-1">
            Editar
          </Button>
          <Button variant="danger" onClick={() => handleDeleteClick(autor)} className="text-sm px-3 py-1">
            Excluir
          </Button>
        </div>
      ),
    },
  ];

  if (loading) {
    return <Loading message="Carregando autores..." />;
  }

  if (error) {
    return (
      <div className="p-6">
        <Card className="border-apple-red/50">
          <p className="text-apple-red">Erro ao carregar autores: {error}</p>
          <Button onClick={() => fetchAll()} className="mt-4">
            Tentar novamente
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Header title="Autores" />
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-apple-gray-900">
            Gerenciar Autores
          </h2>
          <Button onClick={handleCreate}>
            Novo Autor
          </Button>
        </div>

        <Card>
          <Table
            columns={columns}
            data={autores}
            keyExtractor={(autor) => autor.autorId}
            emptyMessage="Nenhum autor cadastrado"
          />
        </Card>

        <AutorForm
          isOpen={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleFormSubmit}
          autor={autorToEdit}
          loading={actionLoading}
        />

        <AutorDelete
          isOpen={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={handleDeleteConfirm}
          autor={autorToDelete}
          loading={actionLoading}
        />
      </div>
    </div>
  );
}
