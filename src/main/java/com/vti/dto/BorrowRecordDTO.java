package com.vti.dto;

import com.vti.enums.BorrowStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordDTO {
    private Integer id;

    private String userId;
    private String userUsername;
    private String userFullName;

    private LocalDate borrowDate;
    private BorrowStatus status;

    private List<BorrowDetailDTO> details;
}
