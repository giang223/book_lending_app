package com.vti.repository;

import com.vti.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface IBookRepository extends JpaRepository<Book, Integer>, JpaSpecificationExecutor<Book> {
    Book findByIsbn(String isbn);
    boolean existsByIsbn(String isbn);
    boolean existsByIsbnAndIdNot(String isbn, Integer id);
    boolean existsByAuthorAndTitleAndIdNot(String author, String title, Integer id);

    @Query(value = """
        SELECT b.* FROM book b
        JOIN borrow_detail bd ON b.book_id = bd.book_id
        JOIN borrow_record br ON bd.borrow_id = br.borrow_id
        WHERE br.borrow_date >= :startDate
          AND br.borrow_date <= :endDate
        GROUP BY b.book_id
        ORDER BY COUNT(bd.borrow_detail_id) DESC
        LIMIT 5
    """, nativeQuery = true)
    List<Book> findTop5BorrowedBooksThisMonth(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}
