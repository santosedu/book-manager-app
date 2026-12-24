package br.com.eduardo.backend.services;

import br.com.eduardo.backend.entities.Emprestimo;
import br.com.eduardo.backend.entities.Livro;
import br.com.eduardo.backend.entities.dto.EmprestimoRequestDto;
import br.com.eduardo.backend.entities.dto.EmprestimoResponseDto;
import br.com.eduardo.backend.entities.dto.LivroResponseDto;
import br.com.eduardo.backend.repositories.EmprestimoRepository;
import br.com.eduardo.backend.repositories.LivroRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmprestimoService {

    public static final String EMPRESTIMO_NAO_ENCONTRADO_COM_ID = "Empréstimo não encontrado com id: ";
    private final EmprestimoRepository emprestimoRepository;
    private final LivroRepository livroRepository;

    public EmprestimoService(EmprestimoRepository emprestimoRepository, LivroRepository livroRepository) {
        this.emprestimoRepository = emprestimoRepository;
        this.livroRepository = livroRepository;
    }

    public EmprestimoResponseDto create(EmprestimoRequestDto dto) {
        Emprestimo emprestimo = new Emprestimo();
        emprestimo.setNomePessoa(dto.nomePessoa());
        emprestimo.setDataEmprestimo(dto.dataEmprestimo());
        emprestimo.setDataDevolucao(dto.dataDevolucao());
        emprestimo.setDevolvido(false);
        emprestimo.setAtivo(true);

        if (dto.livroId() != null) {
            Livro livro = livroRepository.findById(dto.livroId())
                    .orElseThrow(() -> new EntityNotFoundException("Livro não encontrado com id: " + dto.livroId()));
            emprestimo.setLivro(livro);
        }

        emprestimo = emprestimoRepository.save(emprestimo);
        return toResponseDto(emprestimo);
    }

    public List<EmprestimoResponseDto> findAll() {
        return emprestimoRepository.findAll()
                .stream()
                .map(this::toResponseDto)
                .toList();
    }

    public EmprestimoResponseDto findById(Long id) {
        Emprestimo emprestimo = emprestimoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EMPRESTIMO_NAO_ENCONTRADO_COM_ID + id));
        return toResponseDto(emprestimo);
    }

    public EmprestimoResponseDto update(Long id, EmprestimoRequestDto dto) {
        Emprestimo emprestimo = emprestimoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EMPRESTIMO_NAO_ENCONTRADO_COM_ID + id));

        emprestimo.setNomePessoa(dto.nomePessoa());
        emprestimo.setDataEmprestimo(dto.dataEmprestimo());
        emprestimo.setDataDevolucao(dto.dataDevolucao());

        if (dto.livroId() != null) {
            Livro livro = livroRepository.findById(dto.livroId())
                    .orElseThrow(() -> new EntityNotFoundException("Livro não encontrado com id: " + dto.livroId()));
            emprestimo.setLivro(livro);
        } else {
            emprestimo.setLivro(null);
        }

        emprestimo = emprestimoRepository.save(emprestimo);
        return toResponseDto(emprestimo);
    }

    public EmprestimoResponseDto finalizarEmprestimo(Long id) {
        Emprestimo emprestimo = emprestimoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EMPRESTIMO_NAO_ENCONTRADO_COM_ID + id));

        emprestimo.setDevolvido(true);
        emprestimo.setAtivo(false);

        emprestimo = emprestimoRepository.save(emprestimo);
        return toResponseDto(emprestimo);
    }

    public void delete(Long id) {
        Emprestimo emprestimo = emprestimoRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException(EMPRESTIMO_NAO_ENCONTRADO_COM_ID + id));
        emprestimoRepository.delete(emprestimo);
    }

    private EmprestimoResponseDto toResponseDto(Emprestimo emprestimo) {
        LivroResponseDto livroDto = null;
        if (emprestimo.getLivro() != null) {
            livroDto = toLivroResponseDto(emprestimo.getLivro());
        }
        return new EmprestimoResponseDto(
                emprestimo.getEmprestimoId(),
                livroDto,
                emprestimo.getNomePessoa(),
                emprestimo.getDataEmprestimo(),
                emprestimo.getDataDevolucao(),
                emprestimo.isDevolvido(),
                emprestimo.isAtivo()
        );
    }

    private LivroResponseDto toLivroResponseDto(Livro livro) {
        return new LivroResponseDto(
                livro.getLivroId(),
                livro.getTitulo(),
                null,
                null,
                livro.getDescricao(),
                livro.getAnoLancamento(),
                livro.getUrlImagem()
        );
    }
}
