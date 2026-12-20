package com.vti.controller;

import com.vti.dto.BookBorrowStatDTO;
import com.vti.dto.BorrowRecordDTO;
import com.vti.dto.UserBorrowStatDTO;
import com.vti.form.BorrowForUserCreateForm;
import com.vti.form.BorrowRecordCreateForm;
import com.vti.form.BorrowRecordSearchForm;
import com.vti.form.BorrowRecordUpdateForm;
import com.vti.service.IBorrowRecordService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/borrow_records")
@Validated
@CrossOrigin("*")
public class BorrowRecordController {
    @Autowired
    private IBorrowRecordService borrowRecordService;

    @GetMapping
    public ResponseEntity<Page<BorrowRecordDTO>> findAll(BorrowRecordSearchForm form, Pageable pageable)
    {
        Page<BorrowRecordDTO> borrowRecords = borrowRecordService.findAll(form, pageable);
        return new ResponseEntity<>(borrowRecords, HttpStatus.OK);
    }

    @GetMapping("/pending")
    public ResponseEntity<List<BorrowRecordDTO>> findAllPending()
    {
        return new ResponseEntity<>(borrowRecordService.findAllPending(), HttpStatus.OK);
    }

    @GetMapping("/countBorrowedBook")
    public ResponseEntity<Integer> countBorrowedBooks()
    {
        return new ResponseEntity<>(borrowRecordService.countBorrowedBook(), HttpStatus.OK);
    }

    @GetMapping("/topBorrowers")
    public ResponseEntity<List<UserBorrowStatDTO>> findTopBorrowersByTotalBooks(Pageable pageable)
    {
        return new ResponseEntity<>(borrowRecordService.findTopBorrowersByTotalBooks(pageable), HttpStatus.OK);
    }

    @GetMapping("/topBorrowBooks")
    public ResponseEntity<List<BookBorrowStatDTO>> findTopBorrowedBooks(Pageable pageable)
    {
        return new ResponseEntity<>(borrowRecordService.findTopBorrowedBooks(pageable), HttpStatus.OK);
    }

    @GetMapping("/{idSearch}")
    public ResponseEntity<BorrowRecordDTO> findById(@PathVariable(name = "idSearch") Integer id)
    {
        BorrowRecordDTO dto = borrowRecordService.findById(id);
        return new ResponseEntity<>(dto, HttpStatus.OK);
    }

    @DeleteMapping("/{idDelete}")
    public ResponseEntity<String> deleteById(@PathVariable(name = "idDelete")Integer id)
    {
        borrowRecordService.deleteById(id);
        return new ResponseEntity<>("Xóa thành công", HttpStatus.OK);
    }

    @PostMapping ResponseEntity<String> create(@RequestBody @Valid BorrowRecordCreateForm form)
    {
        borrowRecordService.create(form);
        return new ResponseEntity<>("Tạo mới thành công", HttpStatus.CREATED);
    }


    @PutMapping("/{idUpdate}")
    public ResponseEntity<String> update( @RequestBody @Valid BorrowRecordUpdateForm form,
                                            @PathVariable(name = "idUpdate") Integer id)
    {
        borrowRecordService.update(form, id);
        return new ResponseEntity<>("Update thành công", HttpStatus.OK);
    }

    @PutMapping("/approve/{id}")
    public ResponseEntity<String> approve(@PathVariable("id") Integer id) {
        borrowRecordService.approveBorrowRecord(id);
        return new ResponseEntity<>("Duyệt phiếu mượn thành công!", HttpStatus.OK);
    }

    @PutMapping("/reject/{id}")
    public ResponseEntity<String> reject(@PathVariable("id") Integer id) {
        borrowRecordService.rejectBorrowRecord(id);
        return new ResponseEntity("Từ chối phiếu mượn thành công!",HttpStatus.OK);
    }

    @PutMapping("/confirm-pickup/{id}")
    public ResponseEntity<?> confirmPickedUp(@PathVariable Integer id) {
        borrowRecordService.confirmPickedUp(id);
        return new ResponseEntity("Xác nhận độc giả đã nhận sách thành công!", HttpStatus.OK);
    }

    @PostMapping("/user/create")
    public ResponseEntity<String> createByUser(@RequestBody @Valid BorrowForUserCreateForm form,
                                               Authentication authentication) {

        borrowRecordService.createByUser(form);
        return new ResponseEntity<>("Gửi yêu cầu mượn sách thành công, vui lòng chờ duyệt!", HttpStatus.CREATED);
    }

        @PutMapping("/user/cancel/{id}")
        public ResponseEntity<String> cancelByUser(@PathVariable("id") Integer id) {

            borrowRecordService.cancelBorrowRecordByUser(id);

            return ResponseEntity.ok("Hủy yêu cầu mượn sách thành công!");
        }

    @GetMapping("/user/request")
    public ResponseEntity<Page<BorrowRecordDTO>> findAllUserBorrowRecords(BorrowRecordSearchForm form, Pageable pageable)
    {
        Page<BorrowRecordDTO> borrowRecords = borrowRecordService.findAll(form, pageable);
        return new ResponseEntity<>(borrowRecords, HttpStatus.OK);
    }

    @GetMapping("/user/history")
    public ResponseEntity<Page<BorrowRecordDTO>> getUserBorrowRecords(Pageable pageable)
    {
        Page<BorrowRecordDTO> borrowRecords = borrowRecordService.getUserBorrowRecords(pageable);
        return new ResponseEntity<>(borrowRecords, HttpStatus.OK);
    }
}
