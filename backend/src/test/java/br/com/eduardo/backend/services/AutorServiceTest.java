package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.dto.AutorRequestDto;
import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.repositories.AutorRepository;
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
class AutorServiceTest {

    @Mock
    private AutorRepository autorRepository;

    @InjectMocks
    private AutorService autorService;

    @Test
    void testCreate() {
        AutorRequestDto dto = new AutorRequestDto("J.K. Rowling");
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome("J.K. Rowling");

        when(autorRepository.save(any(Autor.class))).thenReturn(autor);

        AutorResponseDto result = autorService.create(dto);

        assertNotNull(result);
        assertEquals(1L, result.autorId());
        assertEquals("J.K. Rowling", result.nome());
        verify(autorRepository, times(1)).save(any(Autor.class));
    }

    @Test
    void testFindAll() {
        Autor autor1 = new Autor();
        autor1.setAutorId(1L);
        autor1.setNome("J.K. Rowling");

        Autor autor2 = new Autor();
        autor2.setAutorId(2L);
        autor2.setNome("Stephen King");

        when(autorRepository.findAll()).thenReturn(Arrays.asList(autor1, autor2));

        List<AutorResponseDto> result = autorService.findAll();

        assertEquals(2, result.size());
        assertEquals("J.K. Rowling", result.get(0).nome());
        assertEquals("Stephen King", result.get(1).nome());
        verify(autorRepository, times(1)).findAll();
    }

    @Test
    void testFindById() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome("J.K. Rowling");

        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));

        AutorResponseDto result = autorService.findById(1L);

        assertNotNull(result);
        assertEquals(1L, result.autorId());
        assertEquals("J.K. Rowling", result.nome());
        verify(autorRepository, times(1)).findById(1L);
    }

    @Test
    void testFindByIdNotFound() {
        when(autorRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> autorService.findById(1L));
        verify(autorRepository, times(1)).findById(1L);
    }

    @Test
    void testUpdate() {
        AutorRequestDto dto = new AutorRequestDto("J.K. Rowling Updated");
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome("J.K. Rowling");

        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));
        when(autorRepository.save(any(Autor.class))).thenReturn(autor);

        AutorResponseDto result = autorService.update(1L, dto);

        assertNotNull(result);
        assertEquals(1L, result.autorId());
        assertEquals("J.K. Rowling Updated", result.nome());
        verify(autorRepository, times(1)).findById(1L);
        verify(autorRepository, times(1)).save(any(Autor.class));
    }

    @Test
    void testUpdateNotFound() {
        AutorRequestDto dto = new AutorRequestDto("J.K. Rowling Updated");
        when(autorRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> autorService.update(1L, dto));
        verify(autorRepository, times(1)).findById(1L);
    }

    @Test
    void testDelete() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome("J.K. Rowling");

        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));
        doNothing().when(autorRepository).delete(any(Autor.class));

        autorService.delete(1L);

        verify(autorRepository, times(1)).findById(1L);
        verify(autorRepository, times(1)).delete(any(Autor.class));
    }

    @Test
    void testDeleteNotFound() {
        when(autorRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> autorService.delete(1L));
        verify(autorRepository, times(1)).findById(1L);
    }
}