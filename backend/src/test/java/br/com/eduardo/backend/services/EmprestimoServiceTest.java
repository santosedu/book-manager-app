package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.Emprestimo;
import br.com.eduardo.backend.entities.Livro;
import br.com.eduardo.backend.entities.dto.EmprestimoRequestDto;
import br.com.eduardo.backend.entities.dto.EmprestimoResponseDto;
import br.com.eduardo.backend.repositories.EmprestimoRepository;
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
class EmprestimoServiceTest {

    @Mock
    private EmprestimoRepository emprestimoRepository;

    @Mock
    private LivroRepository livroRepository;

    @InjectMocks
    private EmprestimoService emprestimoService;

    @Test
    void testCreateComLivro() {
        Livro livro = criarLivro();
        EmprestimoRequestDto dto = new EmprestimoRequestDto(1L, "João Silva", LocalDate.now(), LocalDate.now().plusDays(7));
        
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setLivro(livro);
        emprestimo.setNomePessoa("João Silva");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDataDevolucao(LocalDate.now().plusDays(7));
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(livroRepository.findById(1L)).thenReturn(Optional.of(livro));
        when(emprestimoRepository.save(any(Emprestimo.class))).thenReturn(emprestimo);

        EmprestimoResponseDto result = emprestimoService.create(dto);

        assertNotNull(result);
        assertEquals(1L, result.emprestimoId());
        assertEquals("João Silva", result.nomePessoa());
        assertFalse(result.devolvido());
        assertTrue(result.ativo());
        verify(livroRepository, times(1)).findById(1L);
        verify(emprestimoRepository, times(1)).save(any(Emprestimo.class));
    }

    @Test
    void testCreateSemLivro() {
        EmprestimoRequestDto dto = new EmprestimoRequestDto(null, "Maria Santos", LocalDate.now(), null);

        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setNomePessoa("Maria Santos");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(emprestimoRepository.save(any(Emprestimo.class))).thenReturn(emprestimo);

        EmprestimoResponseDto result = emprestimoService.create(dto);

        assertNotNull(result);
        assertEquals(1L, result.emprestimoId());
        assertEquals("Maria Santos", result.nomePessoa());
        assertNull(result.livro());
        verify(livroRepository, never()).findById(anyLong());
        verify(emprestimoRepository, times(1)).save(any(Emprestimo.class));
    }

    @Test
    void testCreateLivroNaoEncontrado() {
        EmprestimoRequestDto dto = new EmprestimoRequestDto(99L, "João Silva", LocalDate.now(), null);

        when(livroRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> emprestimoService.create(dto));
        verify(livroRepository, times(1)).findById(99L);
    }

    @Test
    void testFindAll() {
        Livro livro = criarLivro();

        Emprestimo emprestimo1 = new Emprestimo();
        emprestimo1.setEmprestimoId(1L);
        emprestimo1.setLivro(livro);
        emprestimo1.setNomePessoa("João Silva");
        emprestimo1.setDataEmprestimo(LocalDate.now());
        emprestimo1.setDevolvido(false);
        emprestimo1.setAtivo(true);

        Emprestimo emprestimo2 = new Emprestimo();
        emprestimo2.setEmprestimoId(2L);
        emprestimo2.setNomePessoa("Maria Santos");
        emprestimo2.setDataEmprestimo(LocalDate.now());
        emprestimo2.setDevolvido(true);
        emprestimo2.setAtivo(false);

        when(emprestimoRepository.findAll()).thenReturn(Arrays.asList(emprestimo1, emprestimo2));

        List<EmprestimoResponseDto> result = emprestimoService.findAll();

        assertEquals(2, result.size());
        assertEquals("João Silva", result.get(0).nomePessoa());
        assertEquals("Maria Santos", result.get(1).nomePessoa());
        verify(emprestimoRepository, times(1)).findAll();
    }

    @Test
    void testFindById() {
        Livro livro = criarLivro();
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setLivro(livro);
        emprestimo.setNomePessoa("João Silva");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(emprestimoRepository.findById(1L)).thenReturn(Optional.of(emprestimo));

        EmprestimoResponseDto result = emprestimoService.findById(1L);

        assertNotNull(result);
        assertEquals(1L, result.emprestimoId());
        assertEquals("João Silva", result.nomePessoa());
        verify(emprestimoRepository, times(1)).findById(1L);
    }

    @Test
    void testFindByIdNaoEncontrado() {
        when(emprestimoRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> emprestimoService.findById(1L));
        verify(emprestimoRepository, times(1)).findById(1L);
    }

    @Test
    void testUpdate() {
        Livro livro = criarLivro();
        EmprestimoRequestDto dto = new EmprestimoRequestDto(1L, "João Atualizado", LocalDate.now(), LocalDate.now().plusDays(14));

        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setNomePessoa("João Silva");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(emprestimoRepository.findById(1L)).thenReturn(Optional.of(emprestimo));
        when(livroRepository.findById(1L)).thenReturn(Optional.of(livro));
        when(emprestimoRepository.save(any(Emprestimo.class))).thenReturn(emprestimo);

        EmprestimoResponseDto result = emprestimoService.update(1L, dto);

        assertNotNull(result);
        assertEquals(1L, result.emprestimoId());
        verify(emprestimoRepository, times(1)).findById(1L);
        verify(livroRepository, times(1)).findById(1L);
        verify(emprestimoRepository, times(1)).save(any(Emprestimo.class));
    }

    @Test
    void testUpdateRemovendoLivro() {
        EmprestimoRequestDto dto = new EmprestimoRequestDto(null, "João Atualizado", LocalDate.now(), null);

        Livro livro = criarLivro();
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setLivro(livro);
        emprestimo.setNomePessoa("João Silva");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(emprestimoRepository.findById(1L)).thenReturn(Optional.of(emprestimo));
        when(emprestimoRepository.save(any(Emprestimo.class))).thenReturn(emprestimo);

        EmprestimoResponseDto result = emprestimoService.update(1L, dto);

        assertNotNull(result);
        assertNull(result.livro());
        verify(livroRepository, never()).findById(anyLong());
    }

    @Test
    void testFinalizarEmprestimo() {
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setNomePessoa("João Silva");
        emprestimo.setDataEmprestimo(LocalDate.now());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        when(emprestimoRepository.findById(1L)).thenReturn(Optional.of(emprestimo));
        when(emprestimoRepository.save(any(Emprestimo.class))).thenReturn(emprestimo);

        EmprestimoResponseDto result = emprestimoService.finalizarEmprestimo(1L);

        assertNotNull(result);
        assertTrue(result.devolvido());
        assertFalse(result.ativo());
        verify(emprestimoRepository, times(1)).findById(1L);
        verify(emprestimoRepository, times(1)).save(any(Emprestimo.class));
    }

    @Test
    void testDelete() {
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setEmprestimoId(1L);
        emprestimo.setNomePessoa("João Silva");

        when(emprestimoRepository.findById(1L)).thenReturn(Optional.of(emprestimo));
        doNothing().when(emprestimoRepository).delete(any(Emprestimo.class));

        emprestimoService.delete(1L);

        verify(emprestimoRepository, times(1)).findById(1L);
        verify(emprestimoRepository, times(1)).delete(any(Emprestimo.class));
    }

    @Test
    void testDeleteNaoEncontrado() {
        when(emprestimoRepository.findById(anyLong())).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> emprestimoService.delete(1L));
        verify(emprestimoRepository, times(1)).findById(1L);
    }

    private Livro criarLivro() {
        Autor autor = new Autor();
        autor.setAutorId(1L);
        autor.setNome("J.K. Rowling");

        Editora editora = new Editora();
        editora.setEditoraId(1L);
        editora.setNome("Rocco");

        Livro livro = new Livro();
        livro.setLivroId(1L);
        livro.setTitulo("Harry Potter");
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao("Fantasia");
        livro.setAnoLancamento(LocalDate.of(1997, 6, 26));
        return livro;
    }
}
