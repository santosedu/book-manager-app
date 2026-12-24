package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.EmprestimoRequestDto;
import br.com.eduardo.backend.entities.dto.EmprestimoResponseDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.services.EmprestimoService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EmprestimoController.class)
class EmprestimoControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private EmprestimoService emprestimoService;

    @Test
    void testFindAll() throws Exception {
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        
        EmprestimoResponseDto emprestimo1 = new EmprestimoResponseDto(1L, livro, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7), false, true);
        EmprestimoResponseDto emprestimo2 = new EmprestimoResponseDto(2L, null, "Maria Santos", LocalDate.now(), null, true, false);
        List<EmprestimoResponseDto> emprestimos = Arrays.asList(emprestimo1, emprestimo2);

        when(emprestimoService.findAll()).thenReturn(emprestimos);

        mockMvc.perform(get("/api/emprestimos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].emprestimoId").value(1L))
                .andExpect(jsonPath("$[0].nomePessoa").value("João Silva"))
                .andExpect(jsonPath("$[1].emprestimoId").value(2L))
                .andExpect(jsonPath("$[1].nomePessoa").value("Maria Santos"));
    }

    @Test
    void testFindById() throws Exception {
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        EmprestimoResponseDto emprestimo = new EmprestimoResponseDto(1L, livro, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7), false, true);

        when(emprestimoService.findById(1L)).thenReturn(emprestimo);

        mockMvc.perform(get("/api/emprestimos/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.emprestimoId").value(1L))
                .andExpect(jsonPath("$.nomePessoa").value("João Silva"));
    }

    @Test
    void testCreateComLivro() throws Exception {
        EmprestimoRequestDto requestDto = new EmprestimoRequestDto(1L, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7));
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        EmprestimoResponseDto responseDto = new EmprestimoResponseDto(1L, livro, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7), false, true);

        when(emprestimoService.create(any(EmprestimoRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/emprestimos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.emprestimoId").value(1L))
                .andExpect(jsonPath("$.nomePessoa").value("João Silva"));
    }

    @Test
    void testCreateSemLivro() throws Exception {
        EmprestimoRequestDto requestDto = new EmprestimoRequestDto(null, "Maria Santos", LocalDate.now(), null);
        EmprestimoResponseDto responseDto = new EmprestimoResponseDto(1L, null, "Maria Santos", LocalDate.now(), null, false, true);

        when(emprestimoService.create(any(EmprestimoRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/emprestimos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.emprestimoId").value(1L))
                .andExpect(jsonPath("$.nomePessoa").value("Maria Santos"));
    }

    @Test
    void testUpdate() throws Exception {
        EmprestimoRequestDto requestDto = new EmprestimoRequestDto(1L, "João Atualizado", LocalDate.now(), LocalDate.now().plusDays(14));
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        EmprestimoResponseDto responseDto = new EmprestimoResponseDto(1L, livro, "João Atualizado", LocalDate.now(), LocalDate.now().plusDays(14), false, true);

        when(emprestimoService.update(anyLong(), any(EmprestimoRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(put("/api/emprestimos/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.emprestimoId").value(1L))
                .andExpect(jsonPath("$.nomePessoa").value("João Atualizado"));
    }

    @Test
    void testFinalizarEmprestimo() throws Exception {
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", null, null, "Fantasia", LocalDate.of(1997, 6, 26), "");
        EmprestimoResponseDto responseDto = new EmprestimoResponseDto(1L, livro, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7), true, false);

        when(emprestimoService.finalizarEmprestimo(1L)).thenReturn(responseDto);

        mockMvc.perform(put("/api/emprestimos/1/finalizar"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.emprestimoId").value(1L))
                .andExpect(jsonPath("$.devolvido").value(true))
                .andExpect(jsonPath("$.ativo").value(false));
    }

    @Test
    void testDelete() throws Exception {
        mockMvc.perform(delete("/api/emprestimos/1"))
                .andExpect(status().isNoContent());
    }
}
