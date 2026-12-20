package com.vti.service;

import com.vti.dto.UserLoginDTO;
import com.vti.entity.User;
import com.vti.form.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface IUserService {
    Page<User> findAll(UserSearchForm form, Pageable pageable);

    User findById(Integer id);

    void deleteById(Integer id);

    void create(UserCreateOrUpdateForm form);

    void update(UserCreateOrUpdateForm form, Integer id);

    boolean checkExistUsername(String username);
    boolean checkExistEmail(String email);

    UserLoginDTO login(LoginForm loginForm);
    void register(RegisterForm form);

    void sendEmailForgotPassword(ForgotPasswordForm form);

    void changePassword(ChangePasswordForm form);
    void userChangePassword(UserChangePasswordForm form);

    UserLoginDTO updateProfile(UserUpdateProfileForm form);
}
