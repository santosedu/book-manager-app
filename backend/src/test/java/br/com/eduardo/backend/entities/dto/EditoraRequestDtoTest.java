package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class EditoraRequestDtoTest {

    @Test
    void testConstructorWithValidData() {
        EditoraRequestDto dto = new EditoraRequestDto("Rocco");

        assertNotNull(dto);
        assertEquals("Rocco", dto.nome());
    }

    @Test
    void testEquality() {
        EditoraRequestDto dto1 = new EditoraRequestDto("Rocco");
        EditoraRequestDto dto2 = new EditoraRequestDto("Rocco");
        EditoraRequestDto dto3 = new EditoraRequestDto("Sextante");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        EditoraRequestDto dto1 = new EditoraRequestDto("Rocco");
        EditoraRequestDto dto2 = new EditoraRequestDto("Rocco");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}