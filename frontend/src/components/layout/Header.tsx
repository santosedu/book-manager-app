interface HeaderProps {
  title?: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-apple-gray-200 px-6 flex items-center">
      {title && (
        <h2 className="text-xl font-semibold text-apple-gray-900">
          {title}
        </h2>
      )}
    </header>
  );
}
