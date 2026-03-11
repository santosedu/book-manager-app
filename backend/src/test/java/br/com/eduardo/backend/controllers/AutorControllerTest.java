package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.AutorRequestDto;
import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.services.AutorService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AutorController.class)
class AutorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AutorService autorService;

    @Test
    void testFindAll() throws Exception {
        AutorResponseDto autor1 = new AutorResponseDto(1L, "J.K. Rowling");
        AutorResponseDto autor2 = new AutorResponseDto(2L, "Stephen King");
        List<AutorResponseDto> autores = Arrays.asList(autor1, autor2);

        when(autorService.findAll()).thenReturn(autores);

        mockMvc.perform(get("/api/autores"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].autorId").value(1L))
                .andExpect(jsonPath("$[0].nome").value("J.K. Rowling"))
                .andExpect(jsonPath("$[1].autorId").value(2L))
                .andExpect(jsonPath("$[1].nome").value("Stephen King"));
    }

    @Test
    void testFindById() throws Exception {
        AutorResponseDto autor = new AutorResponseDto(1L, "J.K. Rowling");

        when(autorService.findById(1L)).thenReturn(autor);

        mockMvc.perform(get("/api/autores/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.autorId").value(1L))
                .andExpect(jsonPath("$.nome").value("J.K. Rowling"));
    }

    @Test
    void testCreate() throws Exception {
        AutorRequestDto requestDto = new AutorRequestDto("J.K. Rowling");
        AutorResponseDto responseDto = new AutorResponseDto(1L, "J.K. Rowling");

        when(autorService.create(any(AutorRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/autores")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.autorId").value(1L))
                .andExpect(jsonPath("$.nome").value("J.K. Rowling"));
    }

    @Test
    void testUpdate() throws Exception {
        AutorRequestDto requestDto = new AutorRequestDto("J.K. Rowling Updated");
        AutorResponseDto responseDto = new AutorResponseDto(1L, "J.K. Rowling Updated");

        when(autorService.update(anyLong(), any(AutorRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(put("/api/autores/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.autorId").value(1L))
                .andExpect(jsonPath("$.nome").value("J.K. Rowling Updated"));
    }

    @Test
    void testDelete() throws Exception {
        mockMvc.perform(delete("/api/autores/1"))
                .andExpect(status().isNoContent());
    }
}