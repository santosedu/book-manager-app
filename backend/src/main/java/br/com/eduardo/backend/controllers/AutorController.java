package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.AutorRequestDto;
import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.services.AutorService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/autores")
public class AutorController {

    private final AutorService service;

    public AutorController(AutorService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<List<AutorResponseDto>> findAll() {
        List<AutorResponseDto> autores = service.findAll();
        return ResponseEntity.ok(autores);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AutorResponseDto> findById(@PathVariable Long id) {
        AutorResponseDto autor = service.findById(id);
        return ResponseEntity.ok(autor);
    }

    @PostMapping
    public ResponseEntity<AutorResponseDto> create(@Valid @RequestBody AutorRequestDto dto) {
        AutorResponseDto autor = service.create(dto);
        URI uri = URI.create("/api/autores/" + autor.autorId());
        return ResponseEntity.created(uri).body(autor);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AutorResponseDto> update(@PathVariable Long id, @Valid @RequestBody AutorRequestDto dto) {
        AutorResponseDto autor = service.update(id, dto);
        return ResponseEntity.ok(autor);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
