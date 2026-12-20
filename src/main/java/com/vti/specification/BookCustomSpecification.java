package com.vti.specification;

import com.vti.entity.Book;
import com.vti.entity.BorrowRecord;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import lombok.AllArgsConstructor;
import org.springframework.data.jpa.domain.Specification;

import java.text.Normalizer;

@AllArgsConstructor
public class BookCustomSpecification implements Specification<Book> {
    private String field;

    private Object value;

    @Override
    public Predicate toPredicate(Root<Book> root, CriteriaQuery<?> query,
                                 CriteriaBuilder criteriaBuilder)

    {
        String strValue = value.toString();
        if(value instanceof String)
        {
            strValue = Normalizer.normalize(strValue, Normalizer.Form.NFC);
        }

        if("isbn".equalsIgnoreCase(field))
        {
            return criteriaBuilder.equal(root.get("isbn"), strValue);
        }

        if ("title".equalsIgnoreCase(field)) {
            return criteriaBuilder.like(root.get("title"), "%" + strValue + "%");
        }

        if("author".equalsIgnoreCase(field))
        {
            return criteriaBuilder.like(root.get("author"), "%" + strValue + "%");
        }

        if("search".equalsIgnoreCase(field))
        {
            return criteriaBuilder.or(
            criteriaBuilder.like(root.get("author"), "%" + strValue + "%"),
            criteriaBuilder.like(root.get("title"), "%" + strValue + "%")
            );
        }


        return null;
    }
}
