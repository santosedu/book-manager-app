import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EditoraForm } from '../EditoraForm';

vi.mock('../../../components/ui/Modal', () => ({
  Modal: ({ isOpen, title, children, footer }: any) => 
    isOpen ? (
      <div role="dialog">
        <h2>{title}</h2>
        {children}
        <div>{footer}</div>
      </div>
    ) : null,
}));

vi.mock('../../../components/ui/Input', () => ({
  Input: ({ label, value, onChange, error, placeholder, disabled, autoFocus }: any) => (
    <div>
      <label>{label}</label>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-label={label}
      />
      {error && <span>{error}</span>}
    </div>
  ),
}));

vi.mock('../../../components/ui/Button', () => ({
  Button: ({ children, onClick, disabled, loading }: any) => (
    <button onClick={onClick} disabled={disabled || loading}>
      {loading ? 'Carregando...' : children}
    </button>
  ),
}));

describe('EditoraForm', () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockOnSubmit.mockResolvedValue(undefined);
  });

  it('should render form for creating new editora', () => {
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    expect(screen.getByText('Nova Editora')).toBeInTheDocument();
    expect(screen.getByLabelText('Nome')).toBeInTheDocument();
    expect(screen.getByText('Criar')).toBeInTheDocument();
    expect(screen.getByText('Cancelar')).toBeInTheDocument();
  });

  it('should render form for editing existing editora', () => {
    const editora = { editoraId: 1, nome: 'Editora Teste' };
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={editora}
        loading={false}
      />
    );

    expect(screen.getByText('Editar Editora')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Editora Teste')).toBeInTheDocument();
    expect(screen.getByText('Salvar')).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(
      <EditoraForm
        isOpen={false}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('should call onClose when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    await user.click(screen.getByText('Cancelar'));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should show validation error when name is empty', async () => {
    const user = userEvent.setup();
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    await user.click(screen.getByText('Criar'));
    expect(screen.getByText('Nome é obrigatório')).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should call onSubmit with trimmed name', async () => {
    const user = userEvent.setup();
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    const input = screen.getByLabelText('Nome');
    await user.type(input, '  Nova Editora  ');
    await user.click(screen.getByText('Criar'));

    expect(mockOnSubmit).toHaveBeenCalledWith('Nova Editora');
  });

  it('should call onClose after successful submit', async () => {
    const user = userEvent.setup();
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    const input = screen.getByLabelText('Nome');
    await user.type(input, 'Nova Editora');
    await user.click(screen.getByText('Criar'));

    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should show error when submit fails', async () => {
    mockOnSubmit.mockRejectedValueOnce(new Error('API Error'));
    const user = userEvent.setup();
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={false}
      />
    );

    const input = screen.getByLabelText('Nome');
    await user.type(input, 'Nova Editora');
    await user.click(screen.getByText('Criar'));

    expect(screen.getByText('Erro ao salvar editora')).toBeInTheDocument();
    expect(mockOnClose).not.toHaveBeenCalled();
  });

  it('should show loading state', () => {
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={true}
      />
    );

    expect(screen.getByText('Carregando...')).toBeInTheDocument();
    expect(screen.getByText('Cancelar')).toBeDisabled();
  });

  it('should disable input when loading', () => {
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={null}
        loading={true}
      />
    );

    expect(screen.getByLabelText('Nome')).toBeDisabled();
  });

  it('should pre-populate form when editing', () => {
    const editora = { editoraId: 1, nome: 'Editora Existente' };
    render(
      <EditoraForm
        isOpen={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        editora={editora}
        loading={false}
      />
    );

    expect(screen.getByDisplayValue('Editora Existente')).toBeInTheDocument();
  });
});
