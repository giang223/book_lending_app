package com.vti.specification;

import com.vti.entity.BorrowRecord;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import lombok.AllArgsConstructor;
import org.springframework.data.jpa.domain.Specification;

import java.text.Normalizer;

@AllArgsConstructor
public class BorrowRecordSpecification implements Specification<BorrowRecord> {
    private String field;

    private Object value;

    @Override
    public Predicate toPredicate(Root<BorrowRecord> root, CriteriaQuery<?> query,
                                 CriteriaBuilder criteriaBuilder)
    {
        String strValue = value.toString();
        if(value instanceof String)
        {
            strValue = Normalizer.normalize(strValue, Normalizer.Form.NFC);
        }

        if ("username".equalsIgnoreCase(field)) {
            return criteriaBuilder.like(root.get("user").get("username"), "%" + strValue + "%");
        }

        if ("status".equalsIgnoreCase(field)) {
            return criteriaBuilder.equal(root.get("status"), strValue);
        }
        return null;
    }
}
