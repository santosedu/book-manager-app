import { NavLink } from 'react-router-dom';

const menuItems = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/livros', label: 'Livros', icon: '📚' },
  { path: '/autores', label: 'Autores', icon: '✍️' },
  { path: '/editoras', label: 'Editoras', icon: '🏢' },
  { path: '/emprestimos', label: 'Empréstimos', icon: '📤' },
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-white border-r border-apple-gray-200 p-4 flex flex-col">
      <h1 className="text-xl font-semibold text-apple-gray-900 mb-8 px-2">
        Book Manager
      </h1>
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition-colors flex items-center gap-3 ${
                isActive
                  ? 'bg-apple-blue text-white'
                  : 'text-apple-gray-600 hover:bg-apple-gray-100'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
