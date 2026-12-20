package com.vti.form;

import com.vti.enums.DetailStatus;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class ReturnBookForm {
    @NotNull(message = "ID phiếu mượn không được để trống")
    private Integer borrowRecordId;

    @NotNull(message = "ID chi tiết mượn không được để trống")
    private Integer detailId;

    @NotNull(message = "Trạng thái không được để trống")
    private DetailStatus status;

}
