package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.Livro;
import br.com.eduardo.backend.entities.dto.LivroRequestDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.repositories.AutorRepository;
import br.com.eduardo.backend.repositories.EditoraRepository;
import br.com.eduardo.backend.repositories.LivroRepository;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LivroServiceTest {

    public static final String HARRY_POTTER = "Harry Potter";
    public static final String FANTASIA = "Fantasia";
    public static final String ROCCO = "Rocco";
    public static final String J_K_ROWLING = "J.K. Rowling";
    @Mock
    private LivroRepository livroRepository;

    @Mock
    private AutorRepository autorRepository;

    @Mock
    private EditoraRepository editoraRepository;

    @InjectMocks
    private LivroService livroService;

    @Test
    void testCreate() {
        LivroRequestDto dto = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, LocalDate.of(1997, 6, 26), "");
        
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome(ROCCO);

        Livro livro = new Livro();
        livro.setLivroId(1L);
        livro.setTitulo(HARRY_POTTER);
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(FANTASIA);
        livro.setAnoLancamento(LocalDate.of(1997, 6, 26));

        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));
        when(editoraRepository.findById(1L)).thenReturn(Optional.of(editora));
        when(livroRepository.save(any(Livro.class))).thenReturn(livro);

        LivroResponseDto result = livroService.create(dto);

        assertNotNull(result);
        assertEquals(1L, result.livroId());
        assertEquals(HARRY_POTTER, result.titulo());
        assertEquals(FANTASIA, result.descricao());
        assertEquals(LocalDate.of(1997, 6, 26), result.anoLancamento());
        verify(autorRepository, times(1)).findById(1L);
        verify(editoraRepository, times(1)).findById(1L);
        verify(livroRepository, times(1)).save(any(Livro.class));
    }

    @Test
    void testCreateAutorNotFound() {
        LivroRequestDto dto = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, LocalDate.of(1997, 6, 26), "");

        when(autorRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> livroService.create(dto));
        verify(autorRepository, times(1)).findById(1L);
    }

    @Test
    void testCreateEditoraNotFound() {
        LivroRequestDto dto = new LivroRequestDto(HARRY_POTTER, 1L, 1L, FANTASIA, LocalDate.of(1997, 6, 26), "");
        
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));
        when(editoraRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> livroService.create(dto));
        verify(autorRepository, times(1)).findById(1L);
        verify(editoraRepository, times(1)).findById(1L);
    }

    @Test
    void testFindAll() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome(ROCCO);

        Livro livro1 = new Livro();
        livro1.setLivroId(1L);
        livro1.setTitulo(HARRY_POTTER);
        livro1.setAutor(autor);
        livro1.setEditora(editora);
        livro1.setDescricao(FANTASIA);
        livro1.setAnoLancamento(LocalDate.of(1997, 6, 26));

        Livro livro2 = new Livro();
        livro2.setLivroId(2L);
        livro2.setTitulo("Senhor dos Anéis");
        livro2.setAutor(autor);
        livro2.setEditora(editora);
        livro2.setDescricao(FANTASIA);
        livro2.setAnoLancamento(LocalDate.of(1954, 7, 29));

        when(livroRepository.findAll()).thenReturn(Arrays.asList(livro1, livro2));

        List<LivroResponseDto> result = livroService.findAll();

        assertEquals(2, result.size());
        assertEquals(HARRY_POTTER, result.get(0).titulo());
        assertEquals("Senhor dos Anéis", result.get(1).titulo());
        verify(livroRepository, times(1)).findAll();
    }

    @Test
    void testFindById() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome(ROCCO);

        Livro livro = new Livro();
        livro.setLivroId(1L);
        livro.setTitulo(HARRY_POTTER);
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(FANTASIA);
        livro.setAnoLancamento(LocalDate.of(1997, 6, 26));

        when(livroRepository.findById(1L)).thenReturn(Optional.of(livro));

        LivroResponseDto result = livroService.findById(1L);

        assertNotNull(result);
        assertEquals(1L, result.livroId());
        assertEquals(HARRY_POTTER, result.titulo());
        verify(livroRepository, times(1)).findById(1L);
    }

    @Test
    void testFindByIdNotFound() {
        when(livroRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> livroService.findById(1L));
        verify(livroRepository, times(1)).findById(1L);
    }

    @Test
    void testUpdate() {
        LivroRequestDto dto = new LivroRequestDto("Harry Potter Updated", 1L, 1L, "Fantasia Updated", LocalDate.of(1997, 6, 26), "");
        
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome(ROCCO);

        Livro livro = new Livro();
        livro.setLivroId(1L);
        livro.setTitulo(HARRY_POTTER);
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(FANTASIA);
        livro.setAnoLancamento(LocalDate.of(1997, 6, 26));

        when(livroRepository.findById(1L)).thenReturn(Optional.of(livro));
        when(autorRepository.findById(1L)).thenReturn(Optional.of(autor));
        when(editoraRepository.findById(1L)).thenReturn(Optional.of(editora));
        when(livroRepository.save(any(Livro.class))).thenReturn(livro);

        LivroResponseDto result = livroService.update(1L, dto);

        assertNotNull(result);
        assertEquals(1L, result.livroId());
        verify(livroRepository, times(1)).findById(1L);
        verify(autorRepository, times(1)).findById(1L);
        verify(editoraRepository, times(1)).findById(1L);
        verify(livroRepository, times(1)).save(any(Livro.class));
    }

    @Test
    void testDelete() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome(J_K_ROWLING);

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome(ROCCO);

        Livro livro = new Livro();
        livro.setLivroId(1L);
        livro.setTitulo(HARRY_POTTER);
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(FANTASIA);
        livro.setAnoLancamento(LocalDate.of(1997, 6, 26));

        when(livroRepository.findById(1L)).thenReturn(Optional.of(livro));
        doNothing().when(livroRepository).delete(any(Livro.class));

        livroService.delete(1L);

        verify(livroRepository, times(1)).findById(1L);
        verify(livroRepository, times(1)).delete(any(Livro.class));
    }
}