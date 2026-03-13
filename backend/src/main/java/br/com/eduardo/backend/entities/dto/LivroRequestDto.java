package br.com.eduardo.backend.entities.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.io.Serializable;
import java.time.LocalDate;

public record LivroRequestDto(String titulo,
                               @NotNull Long autorId,
                               @NotNull Long editoraId,
                               @NotBlank String descricao,
                               @NotNull LocalDate anoLancamento,
                               String urlImagem) implements Serializable {
}