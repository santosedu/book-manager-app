package br.com.eduardo.backend.entities.dto;

import jakarta.validation.constraints.NotBlank;

import java.io.Serializable;

public record AutorRequestDto(@NotBlank String nome) implements Serializable {
}