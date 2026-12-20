package com.vti.controller;

import com.vti.entity.Book;
import com.vti.form.BookCreateOrUpdateForm;
import com.vti.form.BookSearchForm;
import com.vti.service.IBookService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/books")
@Validated
@CrossOrigin("*")
public class BookController {
    @Autowired
    private IBookService bookService;

    @GetMapping
    public ResponseEntity<Page<Book>> findAll(BookSearchForm form, Pageable pageable)
    {
        Page<Book> books = bookService.findAll(form, pageable);
        return new ResponseEntity<>(books, HttpStatus.OK);
    }

    @GetMapping("/{idSearch}")
    public ResponseEntity<Book> findById(@PathVariable(name = "idSearch")Integer id)
    {
        Book book = bookService.findById(id);
        return new ResponseEntity<>(book, HttpStatus.OK);
    }

    @DeleteMapping("/{idDelete}")
    public ResponseEntity<String> deleteById(@PathVariable(name = "idDelete") Integer id) {
        bookService.deleteById(id);
        return new ResponseEntity<>("Xóa thành công", HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<String> create( @Valid BookCreateOrUpdateForm form) {
        bookService.create(form);
        return new ResponseEntity<>("Tạo mới thành công", HttpStatus.CREATED);
    }

    @PutMapping("/{idUpdate}")
    public ResponseEntity<String> update( @Valid BookCreateOrUpdateForm form,
                                         @PathVariable(name = "idUpdate") Integer id) {
        bookService.update(form, id);
        return new ResponseEntity<>("Update thành công", HttpStatus.OK);
    }

    @GetMapping("/featured")
    public ResponseEntity<List<Book>> getFeaturedBooks()
    {
        return new ResponseEntity<>(bookService.getFeaturedBooks(), HttpStatus.OK);
    }
}
