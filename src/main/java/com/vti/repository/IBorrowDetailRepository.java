package com.vti.repository;

import com.vti.dto.BookBorrowStatDTO;
import com.vti.entity.BorrowDetail;
import com.vti.enums.DetailStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface IBorrowDetailRepository extends JpaRepository<BorrowDetail, Integer> {
    int countByBorrowRecord_User_IdAndStatus(Integer userId, DetailStatus status);

    boolean existsByBorrowRecord_User_IdAndStatusAndDueDateBefore(
            Integer userId,
            DetailStatus status,
            LocalDate date
    );

    boolean existsByBorrowRecord_User_IdAndBook_IdAndStatus(
            Integer userId,
            Integer bookId,
            DetailStatus status
    );

    Integer countBookByStatusIn(List<DetailStatus> detailStatus);

    @Query("SELECT new com.vti.dto.BookBorrowStatDTO(b.id, b.title, b.author, COUNT(bd.id)) " +
            "FROM BorrowDetail bd JOIN bd.book b " +
            "GROUP BY b.id, b.title, b.author " +
            "ORDER BY COUNT(bd.id) DESC")
    List<BookBorrowStatDTO> findTopBorrowedBooks(Pageable pageable);
}
