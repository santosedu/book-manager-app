package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.entities.dto.LivroRequestDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.services.LivroService;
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

@WebMvcTest(LivroController.class)
class LivroControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private LivroService livroService;

    @Test
    void testFindAll() throws Exception {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        
        LivroResponseDto livro1 = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", LocalDate.of(1997, 6, 26));
        LivroResponseDto livro2 = new LivroResponseDto(2L, "Senhor dos Anéis", autor, editora, "Fantasia", LocalDate.of(1954, 7, 29));
        List<LivroResponseDto> livros = Arrays.asList(livro1, livro2);

        when(livroService.findAll()).thenReturn(livros);

        mockMvc.perform(get("/api/livros"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].livroId").value(1L))
                .andExpect(jsonPath("$[0].titulo").value("Harry Potter"))
                .andExpect(jsonPath("$[1].livroId").value(2L))
                .andExpect(jsonPath("$[1].titulo").value("Senhor dos Anéis"));
    }

    @Test
    void testFindById() throws Exception {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LivroResponseDto livro = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", LocalDate.of(1997, 6, 26));

        when(livroService.findById(1L)).thenReturn(livro);

        mockMvc.perform(get("/api/livros/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.livroId").value(1L))
                .andExpect(jsonPath("$.titulo").value("Harry Potter"));
    }

    @Test
    void testCreate() throws Exception {
        LivroRequestDto requestDto = new LivroRequestDto("Harry Potter", 1L, 1L, "Fantasia", LocalDate.of(1997, 6, 26));
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LivroResponseDto responseDto = new LivroResponseDto(1L, "Harry Potter", autor, editora, "Fantasia", LocalDate.of(1997, 6, 26));

        when(livroService.create(any(LivroRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/livros")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.livroId").value(1L))
                .andExpect(jsonPath("$.titulo").value("Harry Potter"));
    }

    @Test
    void testUpdate() throws Exception {
        LivroRequestDto requestDto = new LivroRequestDto("Harry Potter Updated", 1L, 1L, "Fantasia Updated", LocalDate.of(1997, 6, 26));
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");
        LivroResponseDto responseDto = new LivroResponseDto(1L, "Harry Potter Updated", autor, editora, "Fantasia Updated", LocalDate.of(1997, 6, 26));

        when(livroService.update(anyLong(), any(LivroRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(put("/api/livros/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.livroId").value(1L))
                .andExpect(jsonPath("$.titulo").value("Harry Potter Updated"));
    }

    @Test
    void testDelete() throws Exception {
        mockMvc.perform(delete("/api/livros/1"))
                .andExpect(status().isNoContent());
    }
}