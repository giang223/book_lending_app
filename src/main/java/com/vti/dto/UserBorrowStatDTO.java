package com.vti.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserBorrowStatDTO {
    private Integer userId;
    private String username;
    private String fullName;
    private Long totalBorrows;
}