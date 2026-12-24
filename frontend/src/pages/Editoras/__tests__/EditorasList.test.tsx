import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EditorasList } from '../EditorasList';
import { useEditorasStore } from '../../../stores/editorasStore';

vi.mock('../../../stores/editorasStore', () => ({
  useEditorasStore: vi.fn(),
}));

vi.mock('../../../components/layout/Header', () => ({
  Header: ({ title }: { title: string }) => <h1>{title}</h1>,
}));

vi.mock('../../../components/ui/Button', () => ({
  Button: ({ children, onClick, disabled, loading, variant, className, ...props }: any) => (
    <button onClick={onClick} disabled={disabled || loading} {...props}>
      {loading ? 'Carregando...' : children}
    </button>
  ),
}));

vi.mock('../../../components/ui/Card', () => ({
  Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock('../../../components/ui/Table', () => ({
  Table: ({ columns, data, emptyMessage }: any) => (
    <table>
      <thead>
        <tr>
          {columns.map((col: any) => (
            <th key={col.key}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length}>{emptyMessage}</td>
          </tr>
        ) : (
          data.map((item: any) => (
            <tr key={item.editoraId}>
              {columns.map((col: any) => (
                <td key={col.key}>
                  {col.render ? col.render(item) : item[col.key]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  ),
}));

vi.mock('../../../components/ui/Loading', () => ({
  Loading: ({ message }: { message: string }) => <div>{message}</div>,
}));

const mockStore: any = {
  editoras: [],
  loading: false,
  error: null,
  fetchAll: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};

describe('EditorasList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useEditorasStore as any).mockReturnValue(mockStore);
    mockStore.editoras = [];
    mockStore.loading = false;
    mockStore.error = null;
  });

  it('should render EditorasList component', () => {
    render(<EditorasList />);
    expect(screen.getByText('Editoras')).toBeInTheDocument();
    expect(screen.getByText('Gerenciar Editoras')).toBeInTheDocument();
    expect(screen.getByText('Nova Editora')).toBeInTheDocument();
  });

  it('should show loading state', () => {
    mockStore.loading = true;
    render(<EditorasList />);
    expect(screen.getByText('Carregando editoras...')).toBeInTheDocument();
  });

  it('should show error state', () => {
    mockStore.error = 'Erro ao carregar' as any;
    render(<EditorasList />);
    expect(screen.getByText(/Erro ao carregar editoras:/)).toBeInTheDocument();
    expect(screen.getByText('Tentar novamente')).toBeInTheDocument();
  });

  it('should show empty state when no editoras', () => {
    render(<EditorasList />);
    expect(screen.getByText('Nenhuma editora cadastrada')).toBeInTheDocument();
  });

  it('should display editoras in table', () => {
    mockStore.editoras = [
      { editoraId: 1, nome: 'Editora A' },
      { editoraId: 2, nome: 'Editora B' },
    ];
    render(<EditorasList />);
    expect(screen.getByText('Editora A')).toBeInTheDocument();
    expect(screen.getByText('Editora B')).toBeInTheDocument();
  });

  it('should call fetchAll on mount', () => {
    render(<EditorasList />);
    expect(mockStore.fetchAll).toHaveBeenCalled();
  });

  it('should open form modal when clicking Nova Editora', async () => {
    const user = userEvent.setup();
    render(<EditorasList />);
    const buttons = screen.getAllByRole('button');
    const novaEditoraBtn = buttons.find(btn => btn.textContent === 'Nova Editora');
    await user.click(novaEditoraBtn!);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Nova Editora', { selector: 'h2' })).toBeInTheDocument();
  });

  it('should open edit modal when clicking Editar', async () => {
    mockStore.editoras = [{ editoraId: 1, nome: 'Editora Teste' }];
    const user = userEvent.setup();
    render(<EditorasList />);
    await user.click(screen.getByText('Editar'));
    expect(screen.getByText('Editar Editora')).toBeInTheDocument();
  });

  it('should open delete modal when clicking Excluir', async () => {
    mockStore.editoras = [{ editoraId: 1, nome: 'Editora Teste' }];
    const user = userEvent.setup();
    render(<EditorasList />);
    await user.click(screen.getByText('Excluir'));
    expect(screen.getByText('Confirmar Exclusão')).toBeInTheDocument();
  });
});
