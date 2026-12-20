package com.vti.form;

import com.vti.enums.BorrowStatus;
import com.vti.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordSearchForm {
    private String username;
    private BorrowStatus status;
}
