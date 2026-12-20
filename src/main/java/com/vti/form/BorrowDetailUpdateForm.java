package com.vti.form;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.vti.enums.DetailStatus;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BorrowDetailUpdateForm {
    @NotNull(message = "ID sách không được để trống")
    private Integer bookId;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dueDate;

    private DetailStatus status;
}
