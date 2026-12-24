package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class EmprestimoResponseDtoTest {

    @Test
    void testCreateEmprestimoResponseDtoComLivro() {
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        EmprestimoResponseDto dto = new EmprestimoResponseDto(1L, livro, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7), false, true);

        assertEquals(1L, dto.emprestimoId());
        assertEquals("João Silva", dto.nomePessoa());
        assertEquals(LocalDate.now(), dto.dataEmprestimo());
        assertEquals(LocalDate.now().plusDays(7), dto.dataDevolucao());
        assertFalse(dto.devolvido());
        assertTrue(dto.ativo());
        assertNotNull(dto.livro());
    }

    @Test
    void testCreateEmprestimoResponseDtoSemLivro() {
        EmprestimoResponseDto dto = new EmprestimoResponseDto(1L, null, "Maria Santos", LocalDate.now(), null, true, false);

        assertEquals(1L, dto.emprestimoId());
        assertEquals("Maria Santos", dto.nomePessoa());
        assertTrue(dto.devolvido());
        assertFalse(dto.ativo());
        assertNull(dto.livro());
    }
}
