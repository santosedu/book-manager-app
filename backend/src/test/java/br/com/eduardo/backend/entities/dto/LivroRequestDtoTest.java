package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class LivroRequestDtoTest {

    public static final String FANTASIA = "Fantasia";
    public static final String HARRY_POTTER = "Harry Potter";

    @Test
    void testConstructorWithValidData() {
        LivroRequestDto dto = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, LocalDate.of(1997, 6, 26), "");

        assertNotNull(dto);
        assertEquals(HARRY_POTTER, dto.titulo());
        assertEquals(1L, dto.autorId());
        assertEquals(1L, dto.editoraId());
        assertEquals(FANTASIA, dto.descricao());
        assertEquals(LocalDate.of(1997, 6, 26), dto.anoLancamento());
    }

    @Test
    void testEquality() {
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroRequestDto dto1 = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, date, "");
        LivroRequestDto dto2 = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, date, "");
        LivroRequestDto dto3 = new LivroRequestDto("Senhor dos Anéis", 1L, 1L, FANTASIA, date, "");

        assertEquals(dto1, dto2);
        assertNotEquals(dto1, dto3);
    }

    @Test
    void testHashCode() {
        LocalDate date = LocalDate.of(1997, 6, 26);
        LivroRequestDto dto1 = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, date, "");
        LivroRequestDto dto2 = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, date, "");

        assertEquals(dto1.hashCode(), dto2.hashCode());
    }
}