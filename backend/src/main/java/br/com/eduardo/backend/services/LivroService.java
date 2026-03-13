package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.Livro;
import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.entities.dto.LivroRequestDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.repositories.AutorRepository;
import br.com.eduardo.backend.repositories.EditoraRepository;
import br.com.eduardo.backend.repositories.LivroRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LivroService {

    public static final String LIVRO_NAO_ENCONTRADO_COM_ID = "Livro não encontrado com id: ";
    private final LivroRepository livroRepository;
    private final AutorRepository autorRepository;
    private final EditoraRepository editoraRepository;

    public LivroService(LivroRepository livroRepository,
                        AutorRepository autorRepository,
                        EditoraRepository editoraRepository) {
        this.livroRepository = livroRepository;
        this.autorRepository = autorRepository;
        this.editoraRepository = editoraRepository;
    }

    public LivroResponseDto create(LivroRequestDto dto) {
        Autor autor = autorRepository.findById(dto.autorId())
                .orElseThrow(() -> new EntityNotFoundException("Autor não encontrado com id: " + dto.autorId()));

        Editora editora = editoraRepository.findById(dto.editoraId())
                .orElseThrow(() -> new EntityNotFoundException("Editora não encontrada com id: " + dto.editoraId()));

        Livro livro = new Livro();
        livro.setTitulo(dto.titulo());
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(dto.descricao());
        livro.setAnoLancamento(dto.anoLancamento());
        livro.setUrlImagem(dto.urlImagem());

        livro = livroRepository.save(livro);

        return toResponseDto(livro);
    }

    public List<LivroResponseDto> findAll() {
        return livroRepository.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public LivroResponseDto findById(Long id) {
        Livro livro = livroRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(LIVRO_NAO_ENCONTRADO_COM_ID + id));
        return toResponseDto(livro);
    }

    public LivroResponseDto update(Long id, LivroRequestDto dto) {
        Livro livro = livroRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(LIVRO_NAO_ENCONTRADO_COM_ID + id));

        Autor autor = autorRepository.findById(dto.autorId())
                .orElseThrow(() -> new EntityNotFoundException("Autor não encontrado com id: " + dto.autorId()));

        Editora editora = editoraRepository.findById(dto.editoraId())
                .orElseThrow(() -> new EntityNotFoundException("Editora não encontrada com id: " + dto.editoraId()));

        livro.setTitulo(dto.titulo());
        livro.setAutor(autor);
        livro.setEditora(editora);
        livro.setDescricao(dto.descricao());
        livro.setAnoLancamento(dto.anoLancamento());
        livro.setUrlImagem(dto.urlImagem());

        livro = livroRepository.save(livro);

        return toResponseDto(livro);
    }

    public void delete(Long id) {
        Livro livro = livroRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(LIVRO_NAO_ENCONTRADO_COM_ID + id));
        livroRepository.delete(livro);
    }

    private LivroResponseDto toResponseDto(Livro livro) {
        AutorResponseDto autorDto = new AutorResponseDto(livro.getAutor().getAutorId(), livro.getAutor().getNome());
        EditoraResponseDto editoraDto = new EditoraResponseDto(livro.getEditora().getEditoraId(), livro.getEditora().getNome());
        return new LivroResponseDto(
                livro.getLivroId(),
                livro.getTitulo(),
                autorDto,
                editoraDto,
                livro.getDescricao(),
                livro.getAnoLancamento(),
                livro.getUrlImagem()
        );
    }
}