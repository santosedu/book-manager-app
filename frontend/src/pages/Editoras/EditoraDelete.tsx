import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import type { Editora } from '../../types/entities';

interface EditoraDeleteProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  editora: Editora | null;
  loading: boolean;
}

export function EditoraDelete({ isOpen, onClose, onConfirm, editora, loading }: EditoraDeleteProps) {
  if (!editora) return null;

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
        Tem certeza que deseja excluir a editora{' '}
        <strong className="text-apple-gray-900">{editora.nome}</strong>? Esta ação não pode ser desfeita.
      </p>
    </Modal>
  );
}
