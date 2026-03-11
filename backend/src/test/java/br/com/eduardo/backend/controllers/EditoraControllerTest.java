package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.EditoraRequestDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.services.EditoraService;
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

@WebMvcTest(EditoraController.class)
class EditoraControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private EditoraService editoraService;

    @Test
    void testFindAll() throws Exception {
        EditoraResponseDto editora1 = new EditoraResponseDto(1L, "Rocco");
        EditoraResponseDto editora2 = new EditoraResponseDto(2L, "Sextante");
        List<EditoraResponseDto> editoras = Arrays.asList(editora1, editora2);

        when(editoraService.findAll()).thenReturn(editoras);

        mockMvc.perform(get("/api/editoras"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].editoraId").value(1L))
                .andExpect(jsonPath("$[0].nome").value("Rocco"))
                .andExpect(jsonPath("$[1].editoraId").value(2L))
                .andExpect(jsonPath("$[1].nome").value("Sextante"));
    }

    @Test
    void testFindById() throws Exception {
        EditoraResponseDto editora = new EditoraResponseDto(1L, "Rocco");

        when(editoraService.findById(1L)).thenReturn(editora);

        mockMvc.perform(get("/api/editoras/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.editoraId").value(1L))
                .andExpect(jsonPath("$.nome").value("Rocco"));
    }

    @Test
    void testCreate() throws Exception {
        EditoraRequestDto requestDto = new EditoraRequestDto("Rocco");
        EditoraResponseDto responseDto = new EditoraResponseDto(1L, "Rocco");

        when(editoraService.create(any(EditoraRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(post("/api/editoras")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.editoraId").value(1L))
                .andExpect(jsonPath("$.nome").value("Rocco"));
    }

    @Test
    void testUpdate() throws Exception {
        EditoraRequestDto requestDto = new EditoraRequestDto("Rocco Updated");
        EditoraResponseDto responseDto = new EditoraResponseDto(1L, "Rocco Updated");

        when(editoraService.update(anyLong(), any(EditoraRequestDto.class))).thenReturn(responseDto);

        mockMvc.perform(put("/api/editoras/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(requestDto)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.editoraId").value(1L))
                .andExpect(jsonPath("$.nome").value("Rocco Updated"));
    }

    @Test
    void testDelete() throws Exception {
        mockMvc.perform(delete("/api/editoras/1"))
                .andExpect(status().isNoContent());
    }
}