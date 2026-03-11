package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.EditoraRequestDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.services.EditoraService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/editoras")
public class EditoraController {

    private final EditoraService service;

    public EditoraController(EditoraService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<EditoraResponseDto>> findAll() {
        List<EditoraResponseDto> editoras = service.findAll();
        return ResponseEntity.ok(editoras);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EditoraResponseDto> findById(@PathVariable Long id) {
        EditoraResponseDto editora = service.findById(id);
        return ResponseEntity.ok(editora);
    }

    @PostMapping
    public ResponseEntity<EditoraResponseDto> create(@Valid @RequestBody EditoraRequestDto dto) {
        EditoraResponseDto editora = service.create(dto);
        URI uri = URI.create("/api/editoras/" + editora.editoraId());
        return ResponseEntity.created(uri).body(editora);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EditoraResponseDto> update(@PathVariable Long id, @Valid @RequestBody EditoraRequestDto dto) {
        EditoraResponseDto editora = service.update(id, dto);
        return ResponseEntity.ok(editora);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
