package com.vti.service.impl;

import com.vti.entity.Book;
import com.vti.exception.BusinessException;
import com.vti.form.BookCreateOrUpdateForm;
import com.vti.form.BookSearchForm;
import com.vti.repository.IBookRepository;
import com.vti.repository.IBorrowDetailRepository;
import com.vti.service.IBookService;
import com.vti.specification.BookCustomSpecification;
import jakarta.transaction.Transactional;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;

@Service
public class BookServiceImpl implements IBookService {
    private static final String UPLOAD_DIR = "E:\\VTI_IT\\Java_Advanced\\final_exam\\final_exam\\FE\\final-exam\\public\\img_book\\";
    @Autowired
    private IBookRepository bookRepository;

    @Override
    public Page<Book> findAll(BookSearchForm form, Pageable pageable) {
        Specification<Book> where = Specification.unrestricted();

        if(StringUtils.isNotEmpty(form.getSearch()))
        {
            BookCustomSpecification search = new BookCustomSpecification("search", form.getSearch());
            where = where.and(search);
        }

        if(StringUtils.isNotEmpty(form.getTitle()))
        {
            BookCustomSpecification searchTitle = new BookCustomSpecification("title", form.getTitle());
            where = where.and(searchTitle);
        }

        if(StringUtils.isNotEmpty(form.getAuthor()))
        {
            BookCustomSpecification searchAuthor = new BookCustomSpecification("author", form.getAuthor());
            where = where.and(searchAuthor);
        }

        if(StringUtils.isNotEmpty(form.getIsbn()))
        {
            BookCustomSpecification searchIsbn = new BookCustomSpecification("isbn", form.getIsbn());
            where = where.and(searchIsbn);
        }

        Page<Book> bookPage = bookRepository.findAll(where, pageable);
        return bookPage;
    }

    @Override
    public Book findById(Integer id) {
        Book book = bookRepository.findById(id).orElse(null);
        return book;
    }

    @Transactional
    @Override
    public void deleteById(Integer id) {
        bookRepository.deleteById(id);
    }

    @Transactional
    @Override
    public void create(BookCreateOrUpdateForm form) {
        if(bookRepository.existsByIsbnAndIdNot(form.getIsbn(), null))
        {
            throw BusinessException.builder().message("Mã ISBN này đã tồn tại").build();
        }

        if(bookRepository.existsByAuthorAndTitleAndIdNot(form.getAuthor(), form.getTitle(), null))
        {
            throw BusinessException.builder().message("Sách này đã có trong kho!").build();
        }

        Book book = new Book();
        book.setIsbn(form.getIsbn());
        book.setTitle(form.getTitle());
        book.setAuthor(form.getAuthor());
        book.setTotalCopies(form.getTotalCopies());
        book.setAvailableCopies(form.getTotalCopies());
        book.setCategories(form.getCategories());
        book.setDescription(form.getDescription());
        book.setLanguage(form.getLanguage());
        book.setNumberOfPages(form.getNumberOfPages());
        book.setPublishDate(form.getPublishDate());

        if (form.getImage() != null && !form.getImage().isEmpty()) {
            String imageName = saveImageByIsbn(form.getImage(), form.getIsbn());
            book.setImageUrl(imageName);
        }

        bookRepository.save(book);
    }

    @Transactional
    @Override
    public void update(BookCreateOrUpdateForm form, Integer id) {
        if(bookRepository.existsByIsbnAndIdNot(form.getIsbn(), id))
        {
            throw BusinessException.builder().message("Mã isbn này đã tồn tại").build();
        }

        if(bookRepository.existsByAuthorAndTitleAndIdNot(form.getAuthor(), form.getTitle(), id))
        {
            throw BusinessException.builder().message("Sách này đã có trong kho!").build();
        }

        Book bookUpdate = bookRepository.findById(id)
                .orElseThrow(()-> BusinessException.builder().message("Không tìm thấy sách với id " + id ).build());

        int currentlyBorrowed = bookUpdate.getTotalCopies() - bookUpdate.getAvailableCopies();
        int newTotalCopies = form.getTotalCopies();
        if(newTotalCopies < currentlyBorrowed)
        {
            throw BusinessException.builder().message("Không thể giảm tổng số lượng xuống " + newTotalCopies +
                    " vì hiện tại đang có " + currentlyBorrowed + " cuốn đang được mượn!").build();
        }
        int newAvailableCopies = newTotalCopies - currentlyBorrowed;

        bookUpdate.setTitle(form.getTitle());
        bookUpdate.setAuthor(form.getAuthor());
        bookUpdate.setIsbn(form.getIsbn());
        bookUpdate.setTotalCopies(newTotalCopies);
        bookUpdate.setAvailableCopies(newAvailableCopies);
        bookUpdate.setCategories(form.getCategories());
        bookUpdate.setDescription(form.getDescription());
        bookUpdate.setLanguage(form.getLanguage());
        bookUpdate.setNumberOfPages(form.getNumberOfPages());
        bookUpdate.setPublishDate(form.getPublishDate());

        if (form.getImage() != null && !form.getImage().isEmpty()) {
            String newImageName = saveImageByIsbn(form.getImage(), form.getIsbn());
            bookUpdate.setImageUrl(newImageName);
        }

        bookRepository.save(bookUpdate);
    }

    @Override
    public List<Book> getFeaturedBooks() {
        LocalDate startDate = LocalDate.now().withDayOfMonth(1);
        LocalDate endDate = LocalDate.now();

        List<Book> featuredBooks = bookRepository.findTop5BorrowedBooksThisMonth(startDate, endDate);

        if (featuredBooks.isEmpty()) {
            featuredBooks = bookRepository.findAll(PageRequest.of(0, 5)).getContent();
        }

        return featuredBooks;
    }

    private String saveImageByIsbn(MultipartFile imageFile, String isbn) {
        if (imageFile == null || imageFile.isEmpty() || StringUtils.isEmpty(isbn)) {
            return null;
        }

        String originalFilename = imageFile.getOriginalFilename();
        String extension = "";
        if (originalFilename != null && originalFilename.contains(".")) {
            extension = originalFilename.substring(originalFilename.lastIndexOf(".")).toLowerCase();
        }

        if (!extension.matches("^\\.(png|jpg|jpeg)$")) {
            throw BusinessException.builder()
                    .message("File ảnh không hợp lệ! Chỉ chấp nhận .png, .jpg, .jpeg")
                    .build();
        }

        try {
            Path dirPath = Paths.get(UPLOAD_DIR);
            if (!Files.exists(dirPath)) {
                Files.createDirectories(dirPath);
            }

            String newImageName = isbn.trim() + extension;

            Path targetPath = dirPath.resolve(newImageName);

            Files.copy(imageFile.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

            return newImageName;

        } catch (IOException e) {
            throw BusinessException.builder().message("Lỗi trong quá trình lưu file ảnh!").build();
        }
    }
}
