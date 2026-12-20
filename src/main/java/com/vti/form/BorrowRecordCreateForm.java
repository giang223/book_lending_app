package com.vti.form;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.vti.enums.BorrowStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.validator.constraints.Length;

import java.time.LocalDate;
import java.util.List;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordCreateForm {
    @NotBlank(message = "Username phải có giá trị")
    @Length(max = 100, message = "Username ko đc dài quá 100 kí tự")
    private String username;

    @NotEmpty(message = "Phải chọn ít nhất 1 cuốn sách để mượn")
    private List<Integer> bookIds;

}
