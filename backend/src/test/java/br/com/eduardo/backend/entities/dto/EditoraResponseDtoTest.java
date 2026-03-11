package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class EditoraResponseDtoTest {

    @Test
    void testConstructorWithValidData() {
        EditoraResponseDto dto = new EditoraResponseDto(1L, "Rocco");

        assertNotNull(dto);
        assertEquals(1L, dto.editoraId());
        assertEquals("Rocco", dto.nome());
    }

    @Test
    void testEquality() {
        EditoraResponseDto dto1 = new EditoraResponseDto(1L, "Rocco");
        EditoraResponseDto dto2 = new EditoraResponseDto(1L, "Rocco");
        EditoraResponseDto dto3 = new EditoraResponseDto(2L, "Rocco");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        EditoraResponseDto dto1 = new EditoraResponseDto(1L, "Rocco");
        EditoraResponseDto dto2 = new EditoraResponseDto(1L, "Rocco");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}