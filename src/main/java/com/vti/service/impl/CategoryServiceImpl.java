package com.vti.service.impl;

import com.vti.entity.Category;
import com.vti.exception.BusinessException;
import com.vti.repository.ICategoryRepository;
import com.vti.service.ICategoryService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

public class CategoryServiceImpl implements ICategoryService {
    @Autowired
    ICategoryRepository categoryRepository;
    @Override
    public List<Category> findALl() {
        return categoryRepository.findAll();
    }

    @Override
    public Category findById(Integer id) {
        return categoryRepository.findById(id).orElse(null);
    }

    @Transactional
    @Override
    public void create(String name) {
        if(categoryRepository.existsByName(name))
        {
            throw BusinessException.builder().message("Tên category đã tồn tại").build();
        }
        Category category = new Category();
        category.setName(name);

        categoryRepository.save(category);
    }

    @Transactional
    @Override
    public void delete(Integer id) {

    }

    @Transactional
    @Override
    public void update(String updateName, Integer id) {

    }
}
