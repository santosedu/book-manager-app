import { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import type { Editora } from '../../types/entities';

interface EditoraFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (nome: string) => Promise<void>;
  editora: Editora | null;
  loading: boolean;
}

export function EditoraForm({ isOpen, onClose, onSubmit, editora, loading }: EditoraFormProps) {
  const [nome, setNome] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNome(editora?.nome || '');
      setError('');
    }
  }, [isOpen, editora]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    try {
      await onSubmit(nome.trim());
      onClose();
    } catch {
      setError('Erro ao salvar editora');
    }
  };

  const handleClose = () => {
    setNome('');
    setError('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={editora ? 'Editar Editora' : 'Nova Editora'}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            {editora ? 'Salvar' : 'Criar'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <Input
          label="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          error={error}
          placeholder="Digite o nome da editora"
          disabled={loading}
          autoFocus
        />
      </form>
    </Modal>
  );
}
