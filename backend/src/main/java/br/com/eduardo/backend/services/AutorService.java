package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.dto.AutorRequestDto;
import br.com.eduardo.backend.entities.dto.AutorResponseDto;
import br.com.eduardo.backend.repositories.AutorRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AutorService {

    public static final String AUTOR_NAO_ENCONTRADO_COM_ID = "Autor não encontrado com id: ";
    private final AutorRepository autorRepository;

    public AutorService(AutorRepository autorRepository) {
        this.autorRepository = autorRepository;
    }

    public AutorResponseDto create(AutorRequestDto dto) {
        Autor autor = new Autor();
        autor.setNome(dto.nome());
        autor = autorRepository.save(autor);
        return new AutorResponseDto(autor.getAutorId(), autor.getNome());
    }

    public List<AutorResponseDto> findAll() {
        return autorRepository.findAll()
                .stream()
                .map(autor -> new AutorResponseDto(autor.getAutorId(), autor.getNome()))
                .toList();
    }

    public AutorResponseDto findById(Long id) {
        Autor autor = autorRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(AUTOR_NAO_ENCONTRADO_COM_ID + id));
        return new AutorResponseDto(autor.getAutorId(), autor.getNome());
    }

    public AutorResponseDto update(Long id, AutorRequestDto dto) {
        Autor autor = autorRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(AUTOR_NAO_ENCONTRADO_COM_ID + id));
        autor.setNome(dto.nome());
        autor = autorRepository.save(autor);
        return new AutorResponseDto(autor.getAutorId(), autor.getNome());
    }

    public void delete(Long id) {
        Autor autor = autorRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(AUTOR_NAO_ENCONTRADO_COM_ID + id));
        autorRepository.delete(autor);
    }
}
