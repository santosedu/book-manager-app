package br.com.eduardo.backend.entities.dto;

import java.io.Serializable;
import java.time.LocalDate;

public record EmprestimoResponseDto(Long emprestimoId,
                                    LivroResponseDto livro,
                                    String nomePessoa,
                                    LocalDate dataEmprestimo,
                                    LocalDate dataDevolucao,
                                    boolean devolvido,
                                    boolean ativo) implements Serializable {
}
