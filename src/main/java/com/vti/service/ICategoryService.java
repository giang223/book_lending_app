package com.vti.service;

import com.vti.entity.Category;

import java.util.List;

public interface ICategoryService {
    List<Category> findALl();

    Category findById(Integer id);

    void create(String name);
    void delete(Integer id);
    void update(String updateName, Integer id);
}
