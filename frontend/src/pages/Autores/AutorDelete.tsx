import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import type { Autor } from '../../types/entities';

interface AutorDeleteProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  autor: Autor | null;
  loading: boolean;
}

export function AutorDelete({ isOpen, onClose, onConfirm, autor, loading }: AutorDeleteProps) {
  if (!autor) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmar Exclusão"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading}>
            Excluir
          </Button>
        </>
      }
    >
      <p className="text-apple-gray-600">
        Tem certeza que deseja excluir o autor{' '}
        <strong className="text-apple-gray-900">{autor.nome}</strong>? Esta ação não pode ser desfeita.
      </p>
    </Modal>
  );
}
