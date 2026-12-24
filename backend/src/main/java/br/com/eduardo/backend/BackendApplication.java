package br.com.eduardo.backend;

import br.com.eduardo.backend.entities.Autor;
import br.com.eduardo.backend.entities.Editora;
import br.com.eduardo.backend.entities.Livro;
import br.com.eduardo.backend.repositories.AutorRepository;
import br.com.eduardo.backend.repositories.EditoraRepository;
import br.com.eduardo.backend.repositories.LivroRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.time.LocalDate;
import java.util.Arrays;


@SpringBootApplication
public class BackendApplication implements CommandLineRunner {

    Logger logger = LoggerFactory.getLogger(BackendApplication.class);

    @Autowired
    private AutorRepository autorRepository;

    @Autowired
    private EditoraRepository editoraRepository;

    @Autowired
    private LivroRepository livroRepository;

    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
    }

    @Override
    public void run(String... args) throws Exception {
        // Verifica se já existem dados para não duplicar toda vez que o dev reiniciar
        if (editoraRepository.count() == 0) {
            // Criando Editoras
            Editora editora1 = new Editora();
            editora1.setNome("Editora Rocco");

            Editora editora2 = new Editora();
            editora2.setNome("HarperCollins Brasil");

            Editora editora3 = new Editora();
            editora3.setNome("Companhia das Letras");

            Editora editora4 = new Editora();
            editora4.setNome("Suma");

            Editora editora5 = new Editora();
            editora5.setNome("Intrínseca");

            editoraRepository.saveAll(Arrays.asList(editora1, editora2, editora3, editora4, editora5));

            // Criando Autores
            Autor autor1 = new Autor();
            autor1.setNome("J.K. Rowling");

            Autor autor2 = new Autor();
            autor2.setNome("J.R.R. Tolkien");

            Autor autor3 = new Autor();
            autor3.setNome("Machado de Assis");

            Autor autor4 = new Autor();
            autor4.setNome("Stephen King");

            Autor autor5 = new Autor();
            autor5.setNome("Rick Riordan");

            autorRepository.saveAll(Arrays.asList(autor1, autor2, autor3, autor4, autor5));

            // Criando Livros
            Livro livro1 = new Livro();
            livro1.setTitulo("Harry Potter e a Pedra Filosofal");
            livro1.setAutor(autor1);
            livro1.setEditora(editora1);
            livro1.setDescricao("O início da saga do bruxo mais famoso do mundo.");
            livro1.setAnoLancamento(LocalDate.of(1997, 6, 26));
            livro1.setUrlImagem("https://m.media-amazon.com/images/I/81ibfYk4qmL._AC_UF1000,1000_QL80_.jpg");

            Livro livro2 = new Livro();
            livro2.setTitulo("O Senhor dos Anéis: A Sociedade do Anel");
            livro2.setAutor(autor2);
            livro2.setEditora(editora2);
            livro2.setDescricao("A jornada imperdível para destruir o Um Anel começa.");
            livro2.setAnoLancamento(LocalDate.of(1954, 7, 29));
            livro2.setUrlImagem("https://m.media-amazon.com/images/I/81h2gWPTYJL._AC_UF1000,1000_QL80_.jpg");

            Livro livro3 = new Livro();
            livro3.setTitulo("Dom Casmurro");
            livro3.setAutor(autor3);
            livro3.setEditora(editora3);
            livro3.setDescricao("Um clássico imbatível da literatura brasileira sobre ciúme e dúvida.");
            livro3.setAnoLancamento(LocalDate.of(1899, 1, 1));
            livro3.setUrlImagem("https://m.media-amazon.com/images/I/61sGEfO+o2L._AC_UF1000,1000_QL80_.jpg");

            Livro livro4 = new Livro();
            livro4.setTitulo("O Iluminado");
            livro4.setAutor(autor4);
            livro4.setEditora(editora4);
            livro4.setDescricao("Onde o isolamento, o mistério e o pânico se encontram em um hotel macabro.");
            livro4.setAnoLancamento(LocalDate.of(1977, 1, 28));
            livro4.setUrlImagem("https://m.media-amazon.com/images/I/71Yt419Yq1L._AC_UF1000,1000_QL80_.jpg");

            Livro livro5 = new Livro();
            livro5.setTitulo("Percy Jackson e o Ladrão de Raios");
            livro5.setAutor(autor5);
            livro5.setEditora(editora5);
            livro5.setDescricao("Percy descobre que afinal de contas é um semideus e filho de Poseidon.");
            livro5.setAnoLancamento(LocalDate.of(2005, 6, 28));
            livro5.setUrlImagem("https://m.media-amazon.com/images/I/71a2cQ8w6eL._AC_UF1000,1000_QL80_.jpg");

            livroRepository.saveAll(Arrays.asList(livro1, livro2, livro3, livro4, livro5));
            
            logger.info("====== SEED EXECUTADO NO BANCO COM SUCESSO! ======");
        }
    }
}
