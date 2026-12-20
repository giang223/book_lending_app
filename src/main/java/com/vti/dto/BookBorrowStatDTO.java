package com.vti.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookBorrowStatDTO {
    private Integer bookId;
    private String title;
    private String author;
    private Long totalBorrows;
}