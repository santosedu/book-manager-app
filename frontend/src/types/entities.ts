export interface Autor {
  autorId: number;
  nome: string;
}

export interface Editora {
  editoraId: number;
  nome: string;
}

export interface Livro {
  livroId: number;
  titulo: string;
  autor: Autor;
  editora: Editora;
  descricao: string;
  anoLancamento: string;
  urlImagem: string;
}

export interface Emprestimo {
  emprestimoId: number;
  livro: Livro;
  nomePessoa: string;
  dataEmprestimo: string;
  dataDevolucao: string | null;
  devolvido: boolean;
  ativo: boolean;
}
