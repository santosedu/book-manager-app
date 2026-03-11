package br.com.eduardo.backend.entities.dto;

import java.io.Serializable;

public record EditoraResponseDto(Long editoraId, String nome) implements Serializable {
}