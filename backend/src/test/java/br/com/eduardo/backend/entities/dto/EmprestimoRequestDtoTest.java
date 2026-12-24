package br.com.eduardo.backend.entities.dto;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;

class EmprestimoRequestDtoTest {

    @Test
    void testCreateEmprestimoRequestDto() {
        EmprestimoRequestDto dto = new EmprestimoRequestDto(1L, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7));

        assertEquals(1L, dto.livroId());
        assertEquals("João Silva", dto.nomePessoa());
        assertEquals(LocalDate.now(), dto.dataEmprestimo());
        assertEquals(LocalDate.now().plusDays(7), dto.dataDevolucao());
    }

    @Test
    void testCreateEmprestimoRequestDtoSemLivro() {
        EmprestimoRequestDto dto = new EmprestimoRequestDto(null, "Maria Santos", LocalDate.now(), null);

        assertNull(dto.livroId());
        assertEquals("Maria Santos", dto.nomePessoa());
        assertEquals(LocalDate.now(), dto.dataEmprestimo());
        assertNull(dto.dataDevolucao());
    }
}
