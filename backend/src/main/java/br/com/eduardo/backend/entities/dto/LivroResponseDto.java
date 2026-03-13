package br.com.eduardo.backend.entities.dto;

import java.io.Serializable;
import java.time.LocalDate;

public record LivroResponseDto(Long livroId,
                               String titulo,
                               AutorResponseDto autor,
                               EditoraResponseDto editora,
                               String descricao,
                               LocalDate anoLancamento,
                               String urlImagem) implements Serializable {
}