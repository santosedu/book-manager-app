package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.LivroRequestDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.services.LivroService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/livros")
public class LivroController {

    private final LivroService livroService;

    public LivroController(LivroService livroService) {
        this.livroService = livroService;
    }

    @GetMapping
    public ResponseEntity<List<LivroResponseDto>> findAll() {
        List<LivroResponseDto> livros = livroService.findAll();
        return ResponseEntity.ok(livros);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LivroResponseDto> findById(@PathVariable Long id) {
        LivroResponseDto livro = livroService.findById(id);
        return ResponseEntity.ok(livro);
    }

    @PostMapping
    public ResponseEntity<LivroResponseDto> create(@Valid @RequestBody LivroRequestDto dto) {
        LivroResponseDto livro = livroService.create(dto);
        URI uri = URI.create("/api/livros/" + livro.livroId());
        return ResponseEntity.created(uri).body(livro);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LivroResponseDto> update(@PathVariable Long id, @Valid @RequestBody LivroRequestDto dto) {
        LivroResponseDto livro = livroService.update(id, dto);
        return ResponseEntity.ok(livro);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        livroService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
