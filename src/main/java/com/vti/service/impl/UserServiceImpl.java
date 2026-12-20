package com.vti.service.impl;

import com.vti.config.JWTUtils;
import com.vti.dto.ProfileDTO;
import com.vti.dto.UserLoginDTO;
import com.vti.entity.User;
import com.vti.enums.Role;
import com.vti.exception.BusinessException;
import com.vti.form.*;
import com.vti.repository.IUserRepository;
import com.vti.service.IUserService;
import com.vti.specification.UserCustomSpecification;
import jakarta.transaction.Transactional;
import org.apache.commons.lang3.StringUtils;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.UUID;

@Service
public class UserServiceImpl implements IUserService {

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JavaMailSender javaMailSender;

    @Autowired
    private JWTUtils jwtUtils;
    @Override
    public Page<User> findAll(UserSearchForm form, Pageable pageable) {
        Specification<User> where = Specification.unrestricted();

        if(StringUtils.isNotEmpty(form.getUsername()))
        {
            UserCustomSpecification searchUsername = new UserCustomSpecification("username", form.getUsername());
            where = where.and(searchUsername);
        }

        if(StringUtils.isNotEmpty(form.getFullName()))
        {
            UserCustomSpecification searchFullName = new UserCustomSpecification("fullName", form.getFullName());
            where = where.and(searchFullName);
        }

        if(StringUtils.isNotEmpty(form.getEmail()))
        {
            UserCustomSpecification searchEmail = new UserCustomSpecification("email", form.getEmail());
            where = where.and(searchEmail);
        }

        {
            UserCustomSpecification searchRole = new UserCustomSpecification("role", Role.MEMBER);
            where = where.and(searchRole);
        }

        Page<User> userPage = userRepository.findAll(where, pageable);
        return userPage;
    }

    @Override
    public User findById(Integer id) {
        User user = userRepository.findById(id).orElse(null);
        return user;
    }

    @Transactional
    @Override
    public void deleteById(Integer id) {
        userRepository.deleteById(id);
    }

    @Transactional
    @Override
    public void create(UserCreateOrUpdateForm form) {
        if (userRepository.existsByUsernameAndIdNot(form.getUsername(), null))
        {
            throw BusinessException.builder().message("Username đã tồn tại!").build();
        }

        if(userRepository.existsByEmailAndIdNot(form.getEmail(), null))
        {
            throw BusinessException.builder().message("Email đã tồn tại!").build();
        }

        User user = new User();
        user.setEmail(form.getEmail());
        user.setUsername(form.getUsername());
        user.setFullName(form.getFullName());
        if(form.getPassword() != null)
        {
            user.setPassword(passwordEncoder.encode(form.getPassword()));
        }
        else
        {
            user.setPassword(passwordEncoder.encode("123456"));
        }
        user.setRole(Role.MEMBER);

        userRepository.save(user);
    }

    @Override
    public void update(UserCreateOrUpdateForm form, Integer id) {
        User userUpdate = userRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy người dùng có ID " + id).build());

        if(userRepository.existsByEmailAndIdNot(form.getEmail(), id))
        {
            throw BusinessException.builder().message("Email đã tồn tại!").build();
        }

        if(userRepository.existsByUsernameAndIdNot(form.getUsername(), id))
        {
            throw BusinessException.builder().message("Username đã tồn tại!").build();
        }

        userUpdate.setUsername(form.getUsername());
        if(form.getPassword() != null) {
            userUpdate.setPassword(passwordEncoder.encode(form.getPassword()));
        }
        userUpdate.setFullName(form.getFullName());
        userUpdate.setEmail(form.getEmail());

        userRepository.save(userUpdate);
    }

    @Override
    public boolean checkExistUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    @Override
    public boolean checkExistEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    @Override
    public UserLoginDTO login(LoginForm loginForm) {
        Authentication authentication = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(loginForm.getUsername(), loginForm.getPassword()));
        String token = jwtUtils.generateToken(loginForm.getUsername());
        String role = authentication.getAuthorities().stream()
                .findFirst()
                .map(GrantedAuthority::getAuthority)
                .orElse("");
        User user = userRepository.findByUsername(loginForm.getUsername());

        String fullName = user.getFullName();
        String email = user.getEmail();
        String avatarUrl = user.getAvatarUrl();
        return new UserLoginDTO(loginForm.getUsername(), token, email, fullName, role, avatarUrl);
    }

    @Transactional
    @Override
    public void register(RegisterForm form) {
        if (userRepository.existsByUsernameAndIdNot(form.getUsername(), null)) {
            throw BusinessException.builder().message("Username đã tồn tại!").build();
        }
        if (userRepository.existsByEmailAndIdNot(form.getEmail(), null)) {
            throw BusinessException.builder().message("Email đã tồn tại!").build();
        }

        User user = new User();
        user.setEmail(form.getEmail());
        user.setUsername(form.getUsername());
        user.setFullName(form.getFullName());
        user.setPassword(passwordEncoder.encode(form.getPassword()));
        user.setRole(Role.MEMBER);

        userRepository.save(user);
    }

    @Override
    public void sendEmailForgotPassword(ForgotPasswordForm form) {
        User user = userRepository.findByEmail(form.getEmail());
        if (user == null) {
            return;
        }

        //sinh ra token và lưu vào user
        UUID token = UUID.randomUUID();//
        user.setToken(token.toString());
        userRepository.save(user);

        // link trang web chứa token
        String url = "http://127.0.0.1:5500/change_password.html?id=" + user.getId() + "&token=" + token;
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo(form.getEmail());// gửi den email nao
        mailMessage.setSubject("Forgot Password");
        mailMessage.setText("Bạn click vào đường dẫn sau để đổi mật khẩu: " + url);

        javaMailSender.send(mailMessage);
    }

    @Transactional
    @Override
    public void changePassword(ChangePasswordForm form) {
        User user = userRepository.findById(form.getId()).orElseThrow(() -> BusinessException.builder().message("Account not found").build());
        if (!user.getToken().equals(form.getToken())) {
            throw BusinessException.builder().message("Token ko hợp lệ!").build();
        }

        //set lại password
        user.setPassword(passwordEncoder.encode(form.getNewPassword()));
        //clear token đi
        user.setToken(null);
        userRepository.save(user);
    }

    @Override
    public void userChangePassword(UserChangePasswordForm form) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        User user = userRepository.findByUsername(currentUsername);
        if (user == null) {
            throw BusinessException.builder().message("Không tìm thấy thông tin người dùng!").build();
        }

        if (!passwordEncoder.matches(form.getCurrentPassword(), user.getPassword())) {
            throw BusinessException.builder().message("Mật khẩu hiện tại không chính xác").build();
        }

        user.setPassword(passwordEncoder.encode(form.getNewPassword()));
        userRepository.save(user);
    }

    @Transactional
    @Override
    public UserLoginDTO updateProfile(UserUpdateProfileForm form) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        User userUpdate = userRepository.findByUsername(currentUsername);
        if (userUpdate == null) {
            throw BusinessException.builder().message("Không tìm thấy thông tin người dùng!").build();
        }

        if (userRepository.existsByEmailAndIdNot(form.getEmail(), userUpdate.getId())) {
            throw BusinessException.builder().message("Email đã tồn tại!").build();
        }

        userUpdate.setFullName(form.getFullName());
        userUpdate.setEmail(form.getEmail());

        if (form.getAvatar() != null && !form.getAvatar().isEmpty()) {
            MultipartFile imageFile = form.getAvatar();
            String originalFilename = imageFile.getOriginalFilename();
            String extension = "";

            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf(".")).toLowerCase();
            }

            if (!extension.matches("^\\.(png|jpg|jpeg)$")) {
                throw BusinessException.builder()
                        .message("File ảnh không hợp lệ! Chỉ chấp nhận .png, .jpg, .jpeg")
                        .build();
            }

            SimpleDateFormat sdf = new SimpleDateFormat("yyMMddHHmmssSSS");
            String newAvatarName = sdf.format(new Date()) + extension;

            try {
                Path path = Paths.get("E:\\VTI_IT\\Java_Advanced\\final_exam\\final_exam\\FE\\final-exam\\public\\img_user\\" + newAvatarName);
                Files.copy(imageFile.getInputStream(), path);
                userUpdate.setAvatarUrl(newAvatarName);
            } catch (IOException e) {
                e.printStackTrace();
                throw BusinessException.builder().message("Lỗi khi lưu file ảnh đại diện!").build();
            }
        }

        userRepository.save(userUpdate);
        return modelMapper.map(userUpdate, UserLoginDTO.class);
    }

}
