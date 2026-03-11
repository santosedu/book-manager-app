package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AutorResponseDtoTest {

    @Test
    void testConstructorWithValidData() {
        AutorResponseDto dto = new AutorResponseDto(1L, "J.K. Rowling");

        assertNotNull(dto);
        assertEquals(1L, dto.autorId());
        assertEquals("J.K. Rowling", dto.nome());
    }

    @Test
    void testEquality() {
        AutorResponseDto dto1 = new AutorResponseDto(1L, "J.K. Rowling");
        AutorResponseDto dto2 = new AutorResponseDto(1L, "J.K. Rowling");
        AutorResponseDto dto3 = new AutorResponseDto(2L, "J.K. Rowling");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        AutorResponseDto dto1 = new AutorResponseDto(1L, "J.K. Rowling");
        AutorResponseDto dto2 = new AutorResponseDto(1L, "J.K. Rowling");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}