package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LivroResponseDtoTest {

    public static final String FANTASIA = "Fantasia";
    public static final String HARRY_POTTER = "Harry Potter";
    public static final String ROCCO = "Rocco";
    public static final String J_K_ROWLING = "J.K. Rowling";

    @Test
    void testConstructorWithValidData() {
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, date, "");

        assertNotNull(dto);
        assertEquals(1L, dto.livroId());
        assertEquals(HARRY_POTTER, dto.titulo());
        assertEquals(autor, dto.autor());
        assertEquals(editora, dto.editora());
        assertEquals(FANTASIA, dto.descricao());
        assertEquals(date, dto.anoLancamento());
    }

    @Test
    void testEquality() {
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto1 = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, date, "");
        LivroResponseDto dto2 = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, date, "");
        LivroResponseDto dto3 = new LivroResponseDto(2L, HARRY_POTTER, autor, editora, FANTASIA, date, "");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroResponseDto dto1 = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, date, "");
        LivroResponseDto dto2 = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, date, "");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}