import { useEffect, useState, useMemo, useCallback } from 'react';
import { useLivrosStore } from '../../stores/livrosStore';
import { useAutoresStore } from '../../stores/autoresStore';
import { useEditorasStore } from '../../stores/editorasStore';
import { Button, Input, Select, Textarea, Modal } from '../../components/ui';
import type { Livro } from '../../types/entities';

interface LivroFormProps {
  open: boolean;
  onClose: () => void;
  livro: Livro | null;
}

export function LivroForm({ open, onClose, livro }: LivroFormProps) {
  const { create, update, loading } = useLivrosStore();
  const { autores, fetchAll: fetchAutores } = useAutoresStore();
  const { editoras, fetchAll: fetchEditoras } = useEditorasStore();

  const [formData, setFormData] = useState({
    titulo: '',
    autorId: 0,
    editoraId: 0,
    descricao: '',
    anoLancamento: '',
    urlImagem: '',
  });

  useEffect(() => {
    if (open) {
      // Parallelize independent data fetching (Rule 1.4)
      void Promise.all([fetchAutores(), fetchEditoras()]);

      if (livro) {
        setFormData({
          titulo: livro.titulo,
          autorId: livro.autor.autorId,
          editoraId: livro.editora.editoraId,
          descricao: livro.descricao || '',
          anoLancamento: livro.anoLancamento ? livro.anoLancamento.substring(0, 4) : '',
          urlImagem: livro.urlImagem || '',
        });
      } else {
        setFormData({
          titulo: '',
          autorId: 0,
          editoraId: 0,
          descricao: '',
          anoLancamento: '',
          urlImagem: '',
        });
      }
    }
  }, [open, livro, fetchAutores, fetchEditoras]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let formattedAnoLancamento = formData.anoLancamento;
    if (formattedAnoLancamento && /^\d{4}$/.test(formattedAnoLancamento)) {
      formattedAnoLancamento = `${formattedAnoLancamento}-01-01`;
    }

    const payload = {
      ...formData,
      anoLancamento: formattedAnoLancamento
    };

    if (livro) {
      await update(livro.livroId, payload);
    } else {
      await create(payload);
    }
    onClose();
  };

  const handleInputChange = useCallback((field: keyof typeof formData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const autoresOptions = useMemo(() => 
    autores.map(a => ({ value: a.autorId, label: a.nome })), 
    [autores]
  );

  const editorasOptions = useMemo(() => 
    editoras.map(e => ({ value: e.editoraId, label: e.nome })), 
    [editoras]
  );

  return (
    <Modal 
      isOpen={open} 
      onClose={onClose}
      title={livro ? 'Editar Livro' : 'Novo Livro'}
      footer={
        <>
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" loading={loading} onClick={handleSubmit}>
            {livro ? 'Atualizar' : 'Salvar'}
          </Button>
        </>
      }
    >
      <form id="livro-form" onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Título" 
          value={formData.titulo} 
          onChange={(e) => handleInputChange('titulo', e.target.value)} 
          required 
          disabled={loading}
        />

        <Select 
          label="Autor" 
          value={formData.autorId || ''} 
          onChange={(e) => handleInputChange('autorId', Number(e.target.value))} 
          required
          disabled={loading}
          options={autoresOptions}
          placeholder="Selecione um autor..."
        />

        <Select 
          label="Editora" 
          value={formData.editoraId || ''} 
          onChange={(e) => handleInputChange('editoraId', Number(e.target.value))} 
          required
          disabled={loading}
          options={editorasOptions}
          placeholder="Selecione uma editora..."
        />

        <Textarea 
          label="Descrição" 
          value={formData.descricao} 
          onChange={(e) => handleInputChange('descricao', e.target.value)} 
          disabled={loading}
          rows={3}
        />

        <Input 
          label="Ano Lançamento" 
          type="number" 
          value={formData.anoLancamento} 
          onChange={(e) => handleInputChange('anoLancamento', e.target.value)} 
          disabled={loading}
        />

        <Input 
          label="URL da Imagem da Capa" 
          type="text" 
          value={formData.urlImagem} 
          onChange={(e) => handleInputChange('urlImagem', e.target.value)} 
          disabled={loading}
          placeholder="https://exemplo.com/capa.jpg"
        />
      </form>
    </Modal>
  );
}