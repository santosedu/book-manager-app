import { useEffect } from 'react';
import { useLivrosStore } from '../../stores/livrosStore';
import { useAutoresStore } from '../../stores/autoresStore';
import { useEditorasStore } from '../../stores/editorasStore';
import { useEmprestimosStore } from '../../stores/emprestimosStore';
import { DashboardCard } from './DashboardCard';
import { Header } from '../../components/layout/Header';

export function Dashboard() {
  const { livros, fetchAll: fetchLivros } = useLivrosStore();
  const { autores, fetchAll: fetchAutores } = useAutoresStore();
  const { editoras, fetchAll: fetchEditoras } = useEditorasStore();
  const { emprestimos, fetchAll: fetchEmprestimos } = useEmprestimosStore();

  useEffect(() => {
    fetchLivros();
    fetchAutores();
    fetchEditoras();
    fetchEmprestimos();
  }, [fetchLivros, fetchAutores, fetchEditoras, fetchEmprestimos]);

  const emprestimosAtivos = emprestimos.filter((e) => e.ativo).length;
  const emprestimosDevolvidos = emprestimos.filter((e) => !e.ativo).length;

  return (
    <div>
      <Header title="Dashboard" />
      
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard 
          title="Livros" 
          value={livros.length} 
          icon="📚"
          color="blue"
        />
        <DashboardCard 
          title="Autores" 
          value={autores.length} 
          icon="✍️"
          color="purple"
        />
        <DashboardCard 
          title="Editoras" 
          value={editoras.length} 
          icon="🏢"
          color="green"
        />
        <DashboardCard 
          title="Empréstimos Ativos" 
          value={emprestimosAtivos} 
          icon="📤"
          color="orange"
        />
        <DashboardCard 
          title="Empréstimos Devolvidos" 
          value={emprestimosDevolvidos} 
          icon="✅"
          color="gray"
        />
      </div>
    </div>
  );
}
