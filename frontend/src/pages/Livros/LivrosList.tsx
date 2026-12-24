import { useEffect, useState, useMemo, useCallback } from 'react';
import { useLivrosStore } from '../../stores/livrosStore';
import { Header } from '../../components/layout/Header';
import { Button, Table, Loading, EmptyState } from '../../components/ui';
import type { Livro } from '../../types/entities';
import { LivroForm } from './LivroForm';

export function LivrosList() {
  const { livros, loading, error, fetchAll, delete: deleteLivro } = useLivrosStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [livroToEdit, setLivroToEdit] = useState<Livro | null>(null);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleDelete = useCallback(async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este livro?')) {
      await deleteLivro(id);
    }
  }, [deleteLivro]);

  const handleEdit = useCallback((livro: Livro) => {
    setLivroToEdit(livro);
    setModalOpen(true);
  }, []);

  const handleNew = useCallback(() => {
    setLivroToEdit(null);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const columns = useMemo(() => [
    { 
      key: 'capa', 
      header: 'Capa',
      className: 'w-16',
      render: (item: Livro) => (
        <div className="w-12 h-16 rounded overflow-hidden bg-apple-gray-100 flex-shrink-0 flex items-center justify-center border border-apple-gray-200">
          {item.urlImagem ? (
            <img 
              src={item.urlImagem} 
              alt={`Capa do livro ${item.titulo}`} 
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; // prevents looping
                target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20'/%3E%3C/svg%3E";
                target.className = "w-6 h-6 object-contain opacity-50";
              }}
            />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-apple-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          )}
        </div>
      )
    },
    { key: 'titulo', header: 'Título', render: (item: Livro) => <span className="font-medium text-apple-gray-900">{item.titulo}</span> },
    { key: 'autor', header: 'Autor', render: (item: Livro) => item.autor.nome },
    { key: 'editora', header: 'Editora', render: (item: Livro) => item.editora.nome },
    { key: 'anoLancamento', header: 'Ano' },
    {
      key: 'acoes',
      header: 'Ações',
      className: 'text-right',
      render: (item: Livro) => (
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => handleEdit(item)}>
            Editar
          </Button>
          <Button variant="danger" onClick={() => handleDelete(item.livroId)}>
            Excluir
          </Button>
        </div>
      ),
    },
  ], [handleEdit, handleDelete]);

  if (loading && livros.length === 0) {
    return (
      <div>
        <Header title="Livros" />
        <div className="p-6 flex justify-center">
          <Loading />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header title="Livros" />
      
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-apple-gray-900">Seus Livros</h2>
            <p className="text-sm text-apple-gray-500 mt-1">Gerencie sua coleção de livros.</p>
          </div>
          <Button onClick={handleNew}>
            Novo Livro
          </Button>
        </div>

        {error && (
          <div className="bg-apple-red/10 text-apple-red p-4 rounded-lg text-sm">
            Erro ao carregar livros: {error}
          </div>
        )}

        {!loading && livros.length === 0 && !error ? (
          <EmptyState
            title="Nenhum livro encontrado"
            description="Você ainda não cadastrou nenhum livro."
            action={
              <Button onClick={handleNew}>
                Cadastrar Primeiro Livro
              </Button>
            }
          />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-apple-gray-100 overflow-hidden">
            <Table
              columns={columns}
              data={livros}
              keyExtractor={(item) => item.livroId}
              emptyMessage="Nenhum livro encontrado"
            />
          </div>
        )}

        <LivroForm 
          open={modalOpen} 
          onClose={handleCloseModal} 
          livro={livroToEdit}
        />
      </div>
    </div>
  );
}
