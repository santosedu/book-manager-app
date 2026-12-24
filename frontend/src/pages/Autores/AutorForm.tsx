import { useState, useEffect } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import type { Autor } from '../../types/entities';

interface AutorFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (nome: string) => Promise<void>;
  autor: Autor | null;
  loading: boolean;
}

export function AutorForm({ isOpen, onClose, onSubmit, autor, loading }: AutorFormProps) {
  const [nome, setNome] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNome(autor?.nome || '');
      setError('');
    }
  }, [isOpen, autor]);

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
      setError('Erro ao salvar autor');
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
      title={autor ? 'Editar Autor' : 'Novo Autor'}
      footer={
        <>
          <Button variant="secondary" onClick={handleClose} disabled={loading}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            {autor ? 'Salvar' : 'Criar'}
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
          placeholder="Digite o nome do autor"
          disabled={loading}
          autoFocus
        />
      </form>
    </Modal>
  );
}
