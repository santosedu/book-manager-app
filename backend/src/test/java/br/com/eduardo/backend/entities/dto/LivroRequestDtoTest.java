package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LivroRequestDtoTest {

    @Test
    void testConstructorWithValidData() {
        LivroRequestDto dto = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", LocalDate.of(1997, 6, 26));

        assertNotNull(dto);
        assertEquals("Harry Potter", dto.titulo());
        assertEquals(1L, dto.autorId());
        assertEquals(1L, dto.editoraId());
        assertEquals("Fantasia", dto.descricao());
        assertEquals(LocalDate.of(1997, 6, 26), dto.anoLancamento());
    }

    @Test
    void testEquality() {
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroRequestDto dto1 = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", date);
        LivroRequestDto dto2 = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", date);
        LivroRequestDto dto3 = new LivroRequestDto("Senhor dos Anéis", 1L, 1L, "Fantasia", date);

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroRequestDto dto1 = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", date);
        LivroRequestDto dto2 = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", date);

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}