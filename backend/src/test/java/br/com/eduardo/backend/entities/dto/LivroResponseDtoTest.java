package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LivroResponseDtoTest {

    @Test
    void testConstructorWithValidData() {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", date);

        assertNotNull(dto);
        assertEquals(1L, dto.livroId());
        assertEquals("Harry Potter", dto.titulo());
        assertEquals(autor, dto.autor());
        assertEquals(editora, dto.editora());
        assertEquals("Fantasia", dto.descricao());
        assertEquals(date, dto.anoLancamento());
    }

    @Test
    void testEquality() {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto1 = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", date);
        LivroResponseDto dto2 = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", date);
        LivroResponseDto dto3 = new LivroResponseDto(2L, "Harry Potter", autor, editora, "Fantasia", date);

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto1 = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", date);
        LivroResponseDto dto2 = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", date);

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}