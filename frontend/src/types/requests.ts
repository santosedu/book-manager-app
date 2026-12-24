export interface LivroRequest {
  titulo: string;
  autorId: number;
  editoraId: number;
  descricao: string;
  anoLancamento: string;
  urlImagem: string;
}

export interface AutorRequest {
  nome: string;
}

export interface EditoraRequest {
  nome: string;
}

export interface EmprestimoRequest {
  livroId: number;
  nomePessoa: string;
  dataEmprestimo: string;
  dataDevolucaoPrevista: string;
}
