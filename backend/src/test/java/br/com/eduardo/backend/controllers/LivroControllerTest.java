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
import static org.springframework.test.web.servlet.resultMvcResultMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;

@WebMvcTest(LivroController.class)
class LivroControllerTest {

    public static final String FANTASIA = "Fantasia";
    public static final String HARRY_POTTER = "Harry Potter";
    public static final String HARRY_POTTER_UPDATED = "Harry Potter Updated";
    public static final String ROCCO = "Rocco";
    public static final String J_K_ROWLING = "J.K. Rowling";
    public static final String LIVRO_ID = "$.livroId";
    public static final String TITULO = "$.titulo";
    public static final String API_LIVRO_URL = "/api/livros/1";
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private LivroService livroService;

    @Test
    void testFindAll() throws Exception {
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        
        LivroResponseDto livro1 = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, LocalDate.of(1997, 6, 26), "");
        LivroResponseDto livro2 = new LivroResponseDto(2L, "Senhor dos Anéis", autor, editora, FANTASIA, LocalDate.of(1954, 7, 29), "");
        List<LivroResponseDto> livros = Arrays.asList(livro1, livro2);

        when(livroService.findAll()).thenReturn(livros);

        mockMvc.perform(get("/api/livros"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].livroId").value(1L))
                .andExpect(jsonPath("$[0].titulo").value(HARRY_POTTER))
                .andExpect(jsonPath("$[1].livroId").value(2L))
                .andExpect(jsonPath("$[1].titulo").value("Senhor dos Anéis"));
    }

    @Test
    void testFindById() throws Exception {
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LivroResponseDto livro = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, LocalDate.of(1997, 6, 26), "");

        when(livroService.findById(1L)).thenReturn(livro);

        mockMvc.perform(get(API_LIVRO_URL))
                .andExpect(status().isOk())
                .andExpect(jsonPath(LIVRO_ID).value(1L))
                .andExpect(jsonPath(TITULO).value(HARRY_POTTER));
    }

    @Test
    void testCreate() throws Exception {
        LivroRequestDto requestDto = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, LocalDate.of(1997, 6, 26), "");
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LivroResponseDto responseDto = new LivroResponseDto(1L, HARRY_POTTER, autor, editora, FANTASIA, LocalDate.of(1997, 6, 26), "");

        when(livroService.create(any(LivroRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/livros")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath(LIVRO_ID).value(1L))
                .andExpect(jsonPath(TITULO).value(HARRY_POTTER));
    }

    @Test
    void testUpdate() throws Exception {
        LivroRequestDto requestDto = new LivroRequestDto(HARRY_POTTER_UPDATED, 1L, 1L, "Fantasia Updated", LocalDate.of(1997, 6, 26), "");
        AutorResponseDto autor = new AutorResponseDto(1L, J_K_ROWLING);
        EditoraResponseDto editora = new EditoraResponseDto(1L, ROCCO);
        LivroResponseDto responseDto = new LivroResponseDto(1L, HARRY_POTTER_UPDATED, autor, editora, "Fantasia Updated", LocalDate.of(1997, 6, 26), "");

        when(livroService.update(anyLong(), any(LivroRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(put(API_LIVRO_URL)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath(LIVRO_ID).value(1L))
                .andExpect(jsonPath(TITULO).value(HARRY_POTTER_UPDATED));
    }

    @Test
    void testDelete() throws Exception {
        mockMvc.perform(delete(API_LIVRO_URL))
                .andExpect(status().isNoContent());
    }
}