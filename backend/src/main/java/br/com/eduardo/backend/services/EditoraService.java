package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.dto.EditoraRequestDto;
import br.com.eduardo.backend.entities.dto.EditoraResponseDto;
import br.com.eduardo.backend.repositories.EditoraRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EditoraService {
    public static final String EDITORA_NAO_ENCONTRADA_COM_ID = "Editora não encontrada com id: ";
    private final EditoraRepository editoraRepository;

    public EditoraService(EditoraRepository editoraRepository) {
        this.editoraRepository = editoraRepository;
    }

    @Transactional
    public EditoraResponseDto create(EditoraRequestDto dto) {
        Editora editora = new Editora();
        editora.setNome(dto.nome());
        editora = editoraRepository.save(editora);
        return new EditoraResponseDto(editora.getEditoraId(), editora.getNome());
    }

    public List<EditoraResponseDto> findAll() {
        return editoraRepository.findAll()
                .stream()
                .map(editora -> new EditoraResponseDto(editora.getEditoraId(), editora.getNome()))
                .toList();
    }

    public EditoraResponseDto findById(Long id) {
        Editora editora = editoraRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EDITORA_NAO_ENCONTRADA_COM_ID + id));
        return new EditoraResponseDto(editora.getEditoraId(), editora.getNome());
    }

    @Transactional
    public EditoraResponseDto update(Long id, EditoraRequestDto dto) {
        Editora editora = editoraRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EDITORA_NAO_ENCONTRADA_COM_ID + id));
        editora.setNome(dto.nome());
        editora = editoraRepository.save(editora);
        return new EditoraResponseDto(editora.getEditoraId(), editora.getNome());
    }

    @Transactional
    public void delete(Long id) {
        Editora editora = editoraRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EDITORA_NAO_ENCONTRADA_COM_ID + id));
        editoraRepository.delete(editora);
    }
}
