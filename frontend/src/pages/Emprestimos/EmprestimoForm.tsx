import { useState, useEffect } from 'react';
import { Modal, Input, Select, Button, Loading } from '../../components/ui';
import { useEmprestimosStore } from '../../stores/emprestimosStore';
import { useLivrosStore } from '../../stores/livrosStore';
import type { Emprestimo } from '../../types/entities';

interface EmprestimoFormProps {
  open: boolean;
  onClose: () => void;
  emprestimo?: Emprestimo | null;
}

export function EmprestimoForm({ open, onClose, emprestimo }: EmprestimoFormProps) {
  const { create, update, loading: storeLoading } = useEmprestimosStore();
  const { livros, fetchAll: fetchLivros, loading: livrosLoading } = useLivrosStore();

  const [formData, setFormData] = useState({
    livroId: 0,
    nomePessoa: '',
    dataEmprestimo: '',
    dataDevolucaoPrevista: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      fetchLivros();
      if (emprestimo) {
        setFormData({
          livroId: emprestimo.livro.livroId,
          nomePessoa: emprestimo.nomePessoa,
          dataEmprestimo: emprestimo.dataEmprestimo.split('T')[0],
          dataDevolucaoPrevista: '', 
        });
      } else {
        setFormData({
          livroId: 0,
          nomePessoa: '',
          dataEmprestimo: new Date().toISOString().split('T')[0],
          dataDevolucaoPrevista: '',
        });
      }
    }
  }, [open, emprestimo, fetchLivros]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.livroId) return;
    
    setIsSubmitting(true);
    try {
      if (emprestimo) {
        await update(emprestimo.emprestimoId, formData);
      } else {
        await create(formData);
      }
      onClose();
    } catch (error) {
      console.error('Error saving loan:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const loading = storeLoading || isSubmitting;
  const livroOptions = livros.map(l => ({ value: l.livroId, label: l.titulo }));

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      title={emprestimo ? 'Editar Empréstimo' : 'Novo Empréstimo'}
    >
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <Select
          label="Livro"
          value={formData.livroId}
          onChange={(e) => setFormData({ ...formData, livroId: Number(e.target.value) })}
          required
          disabled={loading || livrosLoading}
          options={livroOptions}
          placeholder="Selecione um livro..."
        />

        <Input
          label="Nome da Pessoa"
          value={formData.nomePessoa}
          onChange={(e) => setFormData({ ...formData, nomePessoa: e.target.value })}
          required
          disabled={loading}
          placeholder="Para quem você emprestou?"
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Data Empréstimo"
            type="date"
            value={formData.dataEmprestimo}
            onChange={(e) => setFormData({ ...formData, dataEmprestimo: e.target.value })}
            required
            disabled={loading}
          />

          <Input
            label="Devolução Prevista"
            type="date"
            value={formData.dataDevolucaoPrevista}
            onChange={(e) => setFormData({ ...formData, dataDevolucaoPrevista: e.target.value })}
            required
            disabled={loading}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-apple-gray-100">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </Button>
          <Button type="submit" disabled={loading || !formData.livroId}>
            {loading ? <Loading size="sm" /> : emprestimo ? 'Atualizar' : 'Salvar'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
