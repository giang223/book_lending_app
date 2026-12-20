package com.vti.controller;

import com.vti.dto.UserLoginDTO;
import com.vti.entity.User;
import com.vti.form.*;
import com.vti.service.IUserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@Validated
@CrossOrigin("*")
public class UserController {
    @Autowired
    private IUserService userService;

    @GetMapping
    public ResponseEntity<Page<User>> findAll(UserSearchForm form, Pageable pageable)
    {
        Page<User> users = userService.findAll(form, pageable);
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @GetMapping("/{idSearch}")
    public ResponseEntity<User> findById(@PathVariable(name = "idSearch")Integer id)
    {
        User user = userService.findById(id);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    @DeleteMapping("/{idDelete}")
    public ResponseEntity<String> deleteById(@PathVariable(name = "idDelete") Integer id)
    {
        userService.deleteById(id);
        return new ResponseEntity<>("Xóa thành công!", HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<String> create(@RequestBody @Valid UserCreateOrUpdateForm form)
    {
        userService.create(form);
        return new ResponseEntity<>("Tạo mới thành công!", HttpStatus.OK);
    }

    @PutMapping("/{idUpdate}")
    public ResponseEntity<String> update(@RequestBody @Valid UserCreateOrUpdateForm form,
                                         @PathVariable(name = "idUpdate") Integer id)
    {
        userService.update(form, id);
        return new ResponseEntity<>("Update thành công!", HttpStatus.OK);
    }

    @PutMapping("/user/profile")
    public ResponseEntity<UserLoginDTO> updateProfile(@Valid UserUpdateProfileForm form) {

        return new ResponseEntity(userService.updateProfile(form), HttpStatus.OK);
    }

    @PutMapping("user/change-password")
    public ResponseEntity<?> changePassword(@Valid @RequestBody UserChangePasswordForm form)
    {
        userService.userChangePassword(form);
        return new ResponseEntity("Đổi mật khẩu thành công", HttpStatus.OK);
    }
}
