export function getFriendlyErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    // Handling API errors with status codes
    if ('status' in error) {
      const status = (error as any).status;
      const msg = error.message;
      
      // Se o backend enviar uma mensagem específica, utilizamos ela.
      if (msg && !msg.startsWith('Erro inesperado:')) {
        return msg;
      }

      switch (status) {
        case 400:
          return 'Dados inválidos. Verifique as informações fornecidas.';
        case 401:
          return 'Não autorizado. Por favor, faça login novamente.';
        case 403:
          return 'Você não tem permissão para realizar esta ação.';
        case 404:
          return 'Recurso não encontrado.';
        case 409:
          return 'Conflito ao salvar os dados. Verifique se o item já existe.';
        case 500:
          return 'Erro interno no servidor. Tente novamente mais tarde.';
        default:
          return `Ocorreu um erro inesperado (Status: ${status}).`;
      }
    }

    if (error.message === 'Failed to fetch') {
      return 'Não foi possível conectar ao servidor. Verifique sua conexão e se o backend está rodando.';
    }

    return error.message;
  }

  return 'Ocorreu um erro desconhecido.';
}
