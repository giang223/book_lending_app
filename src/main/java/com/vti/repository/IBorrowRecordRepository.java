package com.vti.repository;

import com.vti.dto.BookBorrowStatDTO;
import com.vti.dto.UserBorrowStatDTO;
import com.vti.entity.BorrowRecord;
import com.vti.enums.BorrowStatus;
import com.vti.enums.DetailStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.security.core.parameters.P;

import java.time.LocalDate;
import java.util.List;

public interface IBorrowRecordRepository extends JpaRepository<BorrowRecord, Integer>, JpaSpecificationExecutor<BorrowRecord> {
    Page<BorrowRecord> findByUserId(Integer id, Pageable pageable);

    List<BorrowRecord> findByStatus(BorrowStatus borrowStatus);

    @Query("SELECT new com.vti.dto.UserBorrowStatDTO(u.id, u.username, u.fullName, COUNT(bd.id)) " +
            "FROM BorrowDetail bd JOIN bd.borrowRecord br JOIN br.user u " +
            "GROUP BY u.id, u.username, u.fullName " +
            "ORDER BY COUNT(bd.id) DESC")
    List<UserBorrowStatDTO> findTopBorrowersByTotalBooks(Pageable pageable);
}

