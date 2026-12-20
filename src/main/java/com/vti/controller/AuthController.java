package com.vti.controller;

import com.vti.dto.UserLoginDTO;
import com.vti.form.ChangePasswordForm;
import com.vti.form.ForgotPasswordForm;
import com.vti.form.LoginForm;
import com.vti.form.RegisterForm;
import com.vti.service.IUserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/v1/auth")
@Validated
@CrossOrigin("*")
public class AuthController {
    @Autowired
    private IUserService userService;

    @PostMapping("/login")
    public ResponseEntity<UserLoginDTO> login(@RequestBody LoginForm loginForm) {
        return new ResponseEntity<>(userService.login(loginForm), HttpStatus.OK);
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterForm form) {
        userService.register(form);
        return new ResponseEntity<>("Đăng kí tài khoản thành công!!", HttpStatus.OK);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> sendEmailForgotPassword(@RequestBody ForgotPasswordForm form) {
        userService.sendEmailForgotPassword(form);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/change-password")
    public ResponseEntity<?> changPassword(@RequestBody ChangePasswordForm form){
        userService.changePassword(form);
        return new ResponseEntity<>("Thay đổi mật khẩu thành công. Trở về trang đăng nhập!", HttpStatus.OK);
    }

    @GetMapping("/check-username")
    public ResponseEntity<Boolean> checkUsername(@RequestParam String username)
    {
        return new ResponseEntity(userService.checkExistUsername(username), HttpStatus.OK);
    }

    @GetMapping("/check-email")
    public ResponseEntity<Boolean> checkEmail(@RequestParam String email)
    {
        return new ResponseEntity(userService.checkExistEmail(email), HttpStatus.OK);
    }
}
