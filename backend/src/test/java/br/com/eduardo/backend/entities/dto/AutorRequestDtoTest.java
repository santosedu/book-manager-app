package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class AutorRequestDtoTest {

    @Test
    void testConstructorWithValidData() {
        AutorRequestDto dto = new AutorRequestDto("J.K. Rowling");

        assertNotNull(dto);
        assertEquals("J.K. Rowling", dto.nome());
    }

    @Test
    void testEquality() {
        AutorRequestDto dto1 = new AutorRequestDto("J.K. Rowling");
        AutorRequestDto dto2 = new AutorRequestDto("J.K. Rowling");
        AutorRequestDto dto3 = new AutorRequestDto("Stephen King");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        AutorRequestDto dto1 = new AutorRequestDto("J.K. Rowling");
        AutorRequestDto dto2 = new AutorRequestDto("J.K. Rowling");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}