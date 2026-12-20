package com.vti.form;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.vti.enums.BorrowStatus;
import com.vti.enums.DetailStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordUpdateForm {
    @Valid
    @NotEmpty(message = "Danh sách chi tiết mượn không được để trống")
    private List<BorrowDetailUpdateForm> details;
}