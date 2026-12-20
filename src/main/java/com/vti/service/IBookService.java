package com.vti.service;

import com.vti.entity.Book;
import com.vti.form.BookCreateOrUpdateForm;
import com.vti.form.BookSearchForm;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IBookService {

    Page<Book> findAll(BookSearchForm form, Pageable pageable);

    Book findById(Integer id);

    void deleteById(Integer id);

    void create(BookCreateOrUpdateForm form);

    void update(BookCreateOrUpdateForm form, Integer id);

    List<Book> getFeaturedBooks();

}
