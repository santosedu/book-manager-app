package br.com.eduardo.backend.entities.dto;

import java.io.Serializable;

public record AutorResponseDto(Long autorId, String nome) implements Serializable {
}