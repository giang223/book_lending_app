package com.vti.specification;

import com.vti.entity.Book;
import com.vti.entity.User;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import lombok.AllArgsConstructor;
import org.springframework.data.jpa.domain.Specification;

import java.text.Normalizer;

@AllArgsConstructor
public class UserCustomSpecification implements Specification<User> {
    private String field;

    private Object value;

    @Override
    public Predicate toPredicate(Root<User> root, CriteriaQuery<?> query,
                                 CriteriaBuilder criteriaBuilder)

    {
        String strValue = value.toString();
        if(value instanceof String)
        {
            strValue = Normalizer.normalize(strValue, Normalizer.Form.NFC);
        }

        if ("username".equalsIgnoreCase(field))
        {
            return criteriaBuilder.like(root.get("username"), "%" + strValue + "%");
        }

        if ("fullName".equalsIgnoreCase(field))
        {
            return criteriaBuilder.like(root.get("fullName"), "%" + strValue + "%");
        }

        if ("email".equalsIgnoreCase(field))
        {
            return criteriaBuilder.like(root.get("email"), "%" + strValue + "%");
        }

        if ("role".equalsIgnoreCase(field))
        {
            return criteriaBuilder.equal(root.get("role"), strValue);
        }

        return null;
    }
}
