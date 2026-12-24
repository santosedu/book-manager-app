package br.com.eduardo.backend.controllers;

import br.com.eduardo.backend.entities.dto.EmprestimoRequestDto;
import br.com.eduardo.backend.entities.dto.EmprestimoResponseDto;
import br.com.eduardo.backend.services.EmprestimoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/emprestimos")
public class EmprestimoController {

    private final EmprestimoService emprestimoService;

    public EmprestimoController(EmprestimoService emprestimoService) {
        this.emprestimoService = emprestimoService;
    }

    @GetMapping
    public ResponseEntity<List<EmprestimoResponseDto>> findAll() {
        List<EmprestimoResponseDto> emprestimos = emprestimoService.findAll();
        return ResponseEntity.ok(emprestimos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmprestimoResponseDto> findById(@PathVariable Long id) {
        EmprestimoResponseDto emprestimo = emprestimoService.findById(id);
        return ResponseEntity.ok(emprestimo);
    }

    @PostMapping
    public ResponseEntity<EmprestimoResponseDto> create(@Valid @RequestBody EmprestimoRequestDto dto) {
        EmprestimoResponseDto emprestimo = emprestimoService.create(dto);
        URI uri = URI.create("/api/emprestimos/" + emprestimo.emprestimoId());
        return ResponseEntity.created(uri).body(emprestimo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EmprestimoResponseDto> update(@PathVariable Long id, @Valid @RequestBody EmprestimoRequestDto dto) {
        EmprestimoResponseDto emprestimo = emprestimoService.update(id, dto);
        return ResponseEntity.ok(emprestimo);
    }

    @PutMapping("/{id}/finalizar")
    public ResponseEntity<EmprestimoResponseDto> finalizarEmprestimo(@PathVariable Long id) {
        EmprestimoResponseDto emprestimo = emprestimoService.finalizarEmprestimo(id);
        return ResponseEntity.ok(emprestimo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        emprestimoService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
