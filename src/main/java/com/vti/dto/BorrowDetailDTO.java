package com.vti.dto;

import com.vti.enums.DetailStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BorrowDetailDTO {
    private Integer bookId;
    private String bookIsbn;
    private String bookTitle;
    private String bookAuthor;
    private LocalDate returnDate;
    private DetailStatus status;
    private LocalDate dueDate;
}
