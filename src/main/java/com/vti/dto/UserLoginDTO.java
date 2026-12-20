package com.vti.dto;

import com.vti.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserLoginDTO {
    private String username;
    private String token;
    private String email;
    private String fullName;
    private String role;
    private String avatarUrl;

}
