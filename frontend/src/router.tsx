import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { LivrosList } from './pages/Livros/LivrosList';
import { LivroForm } from './pages/Livros/LivroForm';
import { AutoresList } from './pages/Autores/AutoresList';
import { EditorasList } from './pages/Editoras/EditorasList';
import { EmprestimosList } from './pages/Emprestimos/EmprestimosList';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'livros', element: <LivrosList /> },
      { path: 'livros/novo', element: <LivroForm /> },
      { path: 'livros/:id/editar', element: <LivroForm /> },
      { path: 'autores', element: <AutoresList /> },
      { path: 'editoras', element: <EditorasList /> },
      { path: 'emprestimos', element: <EmprestimosList /> },
    ],
  },
]);
