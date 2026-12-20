package com.vti.form;

import com.vti.entity.Category;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.Set;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BookCreateOrUpdateForm {
    @NotBlank(message = "Tên sách không được để trống")
    private String title;

    @NotBlank(message = "Tên tác giả không được để trống")
    private String author;

    @NotBlank(message = "ISBN không được để trống")
    @Pattern(
            regexp = "^(?=(?:\\D*\\d){13}$)(978|979)-\\d{1,5}-\\d{1,7}-\\d{1,7}-\\d$",
            message = "ISBN-13 phải gồm đúng 13 chữ số và phân cách bằng dấu gạch ngang (VD: 978-0-13-468599-1)"
    )
    private String isbn;

    @NotNull(message = "Tổng số lượng sách không được để trống")
    @Min(value = 1, message = "Tổng số lượng sách phải lớn hơn 0")
    private Integer totalCopies;

    private String description;

    private LocalDate publishDate;

    private String language;

    private Integer numberOfPages;

    private MultipartFile image;

    private Set<Category> categories;
}
