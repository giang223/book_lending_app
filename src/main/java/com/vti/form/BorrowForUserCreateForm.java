package com.vti.form;

import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BorrowForUserCreateForm {
    @NotEmpty(message = "Phải chọn ít nhất 1 cuốn sách để mượn")
    private List<Integer> bookIds;
}
