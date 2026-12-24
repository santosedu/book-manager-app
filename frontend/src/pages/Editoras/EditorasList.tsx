import { useEffect, useState } from 'react';
import { Header } from '../../components/layout/Header';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';
import { Loading } from '../../components/ui/Loading';
import { useEditorasStore } from '../../stores/editorasStore';
import { EditoraForm } from './EditoraForm';
import { EditoraDelete } from './EditoraDelete';
import type { Editora } from '../../types/entities';

export function EditorasList() {
  const { editoras, loading, error, fetchAll, create, update, delete: deleteEditora } = useEditorasStore();
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editoraToEdit, setEditoraToEdit] = useState<Editora | null>(null);
  const [editoraToDelete, setEditoraToDelete] = useState<Editora | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleCreate = () => {
    setEditoraToEdit(null);
    setFormOpen(true);
  };

  const handleEdit = (editora: Editora) => {
    setEditoraToEdit(editora);
    setFormOpen(true);
  };

  const handleDeleteClick = (editora: Editora) => {
    setEditoraToDelete(editora);
    setDeleteOpen(true);
  };

  const handleFormSubmit = async (nome: string) => {
    setActionLoading(true);
    try {
      if (editoraToEdit) {
        await update(editoraToEdit.editoraId, { nome });
      } else {
        await create({ nome });
      }
      await fetchAll();
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!editoraToDelete) return;
    setActionLoading(true);
    try {
      await deleteEditora(editoraToDelete.editoraId);
      await fetchAll();
    } finally {
      setActionLoading(false);
      setDeleteOpen(false);
    }
  };

  const columns = [
    { key: 'editoraId', header: 'ID' },
    { key: 'nome', header: 'Nome' },
    {
      key: 'actions',
      header: 'Ações',
      render: (editora: Editora) => (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => handleEdit(editora)} className="text-sm px-3 py-1">
            Editar
          </Button>
          <Button variant="danger" onClick={() => handleDeleteClick(editora)} className="text-sm px-3 py-1">
            Excluir
          </Button>
        </div>
      ),
    },
  ];

  if (loading) {
    return <Loading message="Carregando editoras..." />;
  }

  if (error) {
    return (
      <div className="p-6">
        <Card className="border-apple-red/50">
          <p className="text-apple-red">Erro ao carregar editoras: {error}</p>
          <Button onClick={() => fetchAll()} className="mt-4">
            Tentar novamente
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Header title="Editoras" />
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-apple-gray-900">
            Gerenciar Editoras
          </h2>
          <Button onClick={handleCreate}>
            Nova Editora
          </Button>
        </div>

        <Card>
          <Table
            columns={columns}
            data={editoras}
            keyExtractor={(editora) => editora.editoraId}
            emptyMessage="Nenhuma editora cadastrada"
          />
        </Card>

        <EditoraForm
          isOpen={formOpen}
          onClose={() => setFormOpen(false)}
          onSubmit={handleFormSubmit}
          editora={editoraToEdit}
          loading={actionLoading}
        />

        <EditoraDelete
          isOpen={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          onConfirm={handleDeleteConfirm}
          editora={editoraToDelete}
          loading={actionLoading}
        />
      </div>
    </div>
  );
}
