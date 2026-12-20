package com.vti.service;

import com.vti.dto.BookBorrowStatDTO;
import com.vti.dto.BorrowRecordDTO;
import com.vti.dto.UserBorrowStatDTO;
import com.vti.form.BorrowForUserCreateForm;
import com.vti.form.BorrowRecordCreateForm;
import com.vti.form.BorrowRecordSearchForm;
import com.vti.form.BorrowRecordUpdateForm;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface IBorrowRecordService {
    Page<BorrowRecordDTO> findAll(BorrowRecordSearchForm form, Pageable pageable);
    List<BorrowRecordDTO> findAllPending();

    BorrowRecordDTO findById(Integer id);
    void deleteById(Integer id);
    void create(BorrowRecordCreateForm form);
    void update(BorrowRecordUpdateForm form, Integer id);

    Page<BorrowRecordDTO> getUserBorrowRecords(Pageable pageable);
    void createByUser(BorrowForUserCreateForm form);
    void approveBorrowRecord(Integer id);
    void rejectBorrowRecord(Integer id);
    void cancelBorrowRecordByUser(Integer id);

    void confirmPickedUp(Integer id);

    Integer countBorrowedBook();
    List<UserBorrowStatDTO> findTopBorrowersByTotalBooks(Pageable pageable);
    List<BookBorrowStatDTO> findTopBorrowedBooks(Pageable pageable);
}
