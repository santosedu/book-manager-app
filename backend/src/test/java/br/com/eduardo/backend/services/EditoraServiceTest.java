package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.dto.EditoraRequestDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.repositories.EditoraRepository;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class EditoraServiceTest {

    @Mock
    private EditoraRepository editoraRepository;

    @InjectMocks
    private EditoraService editoraService;

    @Test
    void testCreate() {
        EditoraRequestDto dto = new EditoraRequestDto("Rocco");
        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome("Rocco");

        when(editoraRepository.save(any(Editora.class))).thenReturn(editora);

        EditoraResponseDto result = editoraService.create(dto);

        assertNotNull(result);
        assertEquals(1L, result.editoraId());
        assertEquals("Rocco", result.nome());
        verify(editoraRepository, times(1)).save(any(Editora.class));
    }

    @Test
    void testFindAll() {
        Editora editora1 = new Editora();
        editora1.setEditoraId(1L);
        editora1.setNome("Rocco");

        Editora editora2 = new Editora();
        editora2.setEditoraId(2L);
        editora2.setNome("Sextante");

        when(editoraRepository.findAll()).thenReturn(Arrays.asList(editora1, editora2));

        List<EditoraResponseDto> result = editoraService.findAll();

        assertEquals(2, result.size());
        assertEquals("Rocco", result.get(0).nome());
        assertEquals("Sextante", result.get(1).nome());
        verify(editoraRepository, times(1)).findAll();
    }

    @Test
    void testFindById() {
        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome("Rocco");

        when(editoraRepository.findById(1L)).thenReturn(Optional.of(editora));

        EditoraResponseDto result = editoraService.findById(1L);

        assertNotNull(result);
        assertEquals(1L, result.editoraId());
        assertEquals("Rocco", result.nome());
        verify(editoraRepository, times(1)).findById(1L);
    }

    @Test
    void testFindByIdNotFound() {
        when(editoraRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> editoraService.findById(1L));
        verify(editoraRepository, times(1)).findById(1L);
    }

    @Test
    void testUpdate() {
        EditoraRequestDto dto = new EditoraRequestDto("Rocco Updated");
        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome("Rocco");

        when(editoraRepository.findById(1L)).thenReturn(Optional.of(editora));
        when(editoraRepository.save(any(Editora.class))).thenReturn(editora);

        EditoraResponseDto result = editoraService.update(1L, dto);

        assertNotNull(result);
        assertEquals(1L, result.editoraId());
        assertEquals("Rocco Updated", result.nome());
        verify(editoraRepository, times(1)).findById(1L);
        verify(editoraRepository, times(1)).save(any(Editora.class));
    }

    @Test
    void testUpdateNotFound() {
        EditoraRequestDto dto = new EditoraRequestDto("Rocco Updated");
        when(editoraRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> editoraService.update(1L, dto));
        verify(editoraRepository, times(1)).findById(1L);
    }

    @Test
    void testDelete() {
        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome("Rocco");

        when(editoraRepository.findById(1L)).thenReturn(Optional.of(editora));
        doNothing().when(editoraRepository).delete(any(Editora.class));

        editoraService.delete(1L);

        verify(editoraRepository, times(1)).findById(1L);
        verify(editoraRepository, times(1)).delete(any(Editora.class));
    }

    @Test
    void testDeleteNotFound() {
        when(editoraRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> editoraService.delete(1L));
        verify(editoraRepository, times(1)).findById(1L);
    }
}