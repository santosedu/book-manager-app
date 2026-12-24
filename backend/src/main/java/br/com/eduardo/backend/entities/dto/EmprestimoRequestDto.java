package br.com.eduardo.backend.entities.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.io.Serializable;
import java.time.LocalDate;

public record EmprestimoRequestDto(Long livroId,
                                   @NotBlank String nomePessoa,
                                   @NotNull LocalDate dataEmprestimo,
                                   LocalDate dataDevolucao) implements Serializable {
}
