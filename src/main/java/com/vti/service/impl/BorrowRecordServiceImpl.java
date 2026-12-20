package com.vti.service.impl;

import com.vti.dto.BookBorrowStatDTO;
import com.vti.dto.BorrowRecordDTO;
import com.vti.dto.UserBorrowStatDTO;
import com.vti.entity.Book;
import com.vti.entity.BorrowDetail;
import com.vti.entity.BorrowRecord;
import com.vti.entity.User;
import com.vti.enums.BorrowStatus;
import com.vti.enums.DetailStatus;
import com.vti.exception.BusinessException;
import com.vti.form.*;
import com.vti.repository.IBookRepository;
import com.vti.repository.IBorrowDetailRepository;
import com.vti.repository.IBorrowRecordRepository;
import com.vti.repository.IUserRepository;
import com.vti.service.IBorrowRecordService;
import com.vti.specification.BorrowRecordSpecification;
import jakarta.transaction.Transactional;
import org.apache.commons.lang3.StringUtils;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class BorrowRecordServiceImpl implements IBorrowRecordService {
    private static Integer MAX_BORROWED_BOOK = 100;
    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private IBorrowRecordRepository borrowRecordRepository;

    @Autowired
    private IBorrowDetailRepository borrowDetailRepository;

    @Autowired
    private IUserRepository userRepository;

    @Autowired
    private IBookRepository bookRepository;

    @Autowired
    private JavaMailSender javaMailSender;

    @Override
    public Page<BorrowRecordDTO> findAll(BorrowRecordSearchForm form, Pageable pageable) {
        Specification<BorrowRecord> where = Specification.unrestricted();
        if(StringUtils.isNotEmpty(form.getUsername()))
        {
            BorrowRecordSpecification searchUsername = new BorrowRecordSpecification("username", form.getUsername());
            where = where.and(searchUsername);
        }

        if(form.getStatus()!= null)
        {
            BorrowRecordSpecification searchStatus = new BorrowRecordSpecification("status", form.getStatus().name());
            where = where.and(searchStatus);
        }

        Page<BorrowRecord> borrowRecordPage = borrowRecordRepository.findAll(where, pageable);
        Page<BorrowRecordDTO> borrowRecordDTOPage = borrowRecordPage.map(borrowRecord -> modelMapper.map(borrowRecord, BorrowRecordDTO.class));
        return borrowRecordDTOPage;
    }

    @Override
    public List<BorrowRecordDTO> findAllPending() {
        List<BorrowRecord> borrowRecords = borrowRecordRepository.findByStatus(BorrowStatus.PENDING);
        List<BorrowRecordDTO> borrowRecordDTOS = borrowRecords.stream().map(borrowRecord -> modelMapper.map(borrowRecord, BorrowRecordDTO.class)).toList();
        return borrowRecordDTOS;
    }

    @Override
    public BorrowRecordDTO findById(Integer id) {
        BorrowRecord borrowRecord = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy lượt mượn sách!").build());
        return modelMapper.map(borrowRecord, BorrowRecordDTO.class);
    }

    @Transactional
    @Override
    public void deleteById(Integer id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder()
                        .message("Không tìm thấy phiếu mượn với ID: " + id)
                        .build());

        if (record.getStatus() == BorrowStatus.PENDING || record.getStatus() == BorrowStatus.APPROVED || record.getStatus() == BorrowStatus.BORROWED)
        {
            throw BusinessException.builder().message("Phiếu mượn không thể xóa!").build();
        }
        borrowRecordRepository.delete(record);
    }

    @Transactional
    @Override
    public void createByUser(BorrowForUserCreateForm form) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        User user = userRepository.findByUsername(currentUsername);
        if (Objects.isNull(user)) {
            throw BusinessException.builder().message("Không tìm thấy username!").build();
        }

        List<Book> books = bookRepository.findAllById(form.getBookIds());
        validateBorrowForm(user, books, form.getBookIds());

        if (books.size() != form.getBookIds().size()) {
            throw BusinessException.builder().message("Một số sách được chọn không tồn tại trong hệ thống!").build();
        }

        BorrowRecord record = new BorrowRecord();
        record.setUser(user);
        record.setBorrowDate(LocalDate.now());
        record.setStatus(BorrowStatus.PENDING);

        List<BorrowDetail> details = new ArrayList<>();

        for (Book book : books) {
            BorrowDetail detail = new BorrowDetail();
            detail.setBorrowRecord(record);
            detail.setBook(book);
            detail.setStatus(DetailStatus.PENDING);

            details.add(detail);
        }
        record.setDetails(details);
        borrowRecordRepository.save(record);
    }

    @Transactional
    @Override
    public void approveBorrowRecord(Integer id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy phiếu mượn ID: " + id).build());

        if (record.getStatus() != BorrowStatus.PENDING) {
            throw BusinessException.builder().message("Chỉ có thể duyệt các phiếu ở trạng thái Chờ duyệt (PENDING)!").build();
        }

        for (BorrowDetail detail : record.getDetails()) {
            Book book = detail.getBook();
            if (book.getAvailableCopies() <= 0) {
                throw BusinessException.builder()
                        .message("Sách '" + book.getTitle() + "' hiện đã hết trong kho, không thể duyệt phiếu này!")
                        .build();
            }
        }

        for (BorrowDetail detail : record.getDetails()) {
            Book book = detail.getBook();
            book.setAvailableCopies(book.getAvailableCopies() - 1);
            bookRepository.save(book);

            detail.setDueDate(LocalDate.now().plusDays(14));
            detail.setStatus(DetailStatus.APPROVED);
        }

        record.setStatus(BorrowStatus.APPROVED);
        record.setBorrowDate(LocalDate.now());
        borrowRecordRepository.save(record);

        sendBorrowRecordStatusEmail(record.getUser().getEmail(), id, BorrowStatus.BORROWED);
    }

    @Transactional
    @Override
    public void rejectBorrowRecord(Integer id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy phiếu mượn ID: " + id).build());

        if (record.getStatus() != BorrowStatus.PENDING) {
            throw BusinessException.builder().message("Chỉ có thể từ chối các phiếu ở trạng thái Chờ duyệt (PENDING)!").build();
        }

        for (BorrowDetail detail : record.getDetails()) {
            detail.setStatus(DetailStatus.CANCELLED);
        }

        record.setStatus(BorrowStatus.REJECTED);
        borrowRecordRepository.save(record);

        sendBorrowRecordStatusEmail(record.getUser().getEmail(), id, BorrowStatus.REJECTED);
    }

    @Transactional
    @Override
    public void cancelBorrowRecordByUser(Integer id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy phiếu mượn ID: " + id).build());

        if (!record.getUser().getUsername().equals(currentUsername)) {
            throw BusinessException.builder().message("Bạn không có quyền hủy phiếu mượn này!").build();
        }

        if (record.getStatus() != BorrowStatus.PENDING) {
            throw BusinessException.builder().message("Chỉ có thể hủy phiếu khi đang ở trạng thái Chờ duyệt (PENDING)!").build();
        }

        for (BorrowDetail detail : record.getDetails()) {
            detail.setStatus(DetailStatus.CANCELLED);
        }

        record.setStatus(BorrowStatus.CANCELLED);
        borrowRecordRepository.save(record);
    }

    @Transactional
    @Override
    public void confirmPickedUp(Integer id) {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder().message("Không tìm thấy phiếu mượn ID: " + id).build());

        if (record.getStatus() != BorrowStatus.APPROVED) {
            throw BusinessException.builder().message("Chỉ có thể nhận sách đối với các phiếu đã được Duyệt (APPROVED)!").build();
        }

        record.setBorrowDate(LocalDate.now());
        record.setStatus(BorrowStatus.BORROWED);

        for (BorrowDetail detail : record.getDetails()) {
            detail.setDueDate(LocalDate.now().plusDays(14));
            detail.setStatus(DetailStatus.BORROWED);
        }

        borrowRecordRepository.save(record);
    }

    @Override
    public Integer countBorrowedBook() {
        List<DetailStatus> detailStatuses = List.of(
                DetailStatus.PENDING,
                DetailStatus.APPROVED,
                DetailStatus.BORROWED
        );
        return borrowDetailRepository.countBookByStatusIn(detailStatuses);
    }

    @Override
    public List<UserBorrowStatDTO> findTopBorrowersByTotalBooks(Pageable pageable) {
        return borrowRecordRepository.findTopBorrowersByTotalBooks(pageable);
    }

    @Override
    public List<BookBorrowStatDTO> findTopBorrowedBooks(Pageable pageable) {
        return borrowDetailRepository.findTopBorrowedBooks(pageable);
    }

    @Transactional
    @Override
    public void create(BorrowRecordCreateForm form) {
        User user = userRepository.findByUsername(form.getUsername());
        if(Objects.isNull(user))
        {
            throw BusinessException.builder().message("Không tìm thấy username!").build();
        }

        List<Book> books = bookRepository.findAllById(form.getBookIds());

        validateBorrowForm(user, books, form.getBookIds());

        BorrowRecord record = new BorrowRecord();
        record.setUser(user);
        record.setBorrowDate(LocalDate.now());
        record.setStatus(BorrowStatus.BORROWED);

        List<BorrowDetail> details = new ArrayList<>();
        for(Book book : books)
        {
            book.setAvailableCopies(book.getAvailableCopies() - 1);
            bookRepository.save(book);

            BorrowDetail detail = new BorrowDetail();
            detail.setBorrowRecord(record);
            detail.setBook(book);
            detail.setStatus(DetailStatus.BORROWED);
            detail.setDueDate(LocalDate.now().plusDays(14));

            details.add(detail);
        }

        record.setDetails(details);
        borrowRecordRepository.save(record);
    }

    @Transactional
    @Override
    public void update(BorrowRecordUpdateForm form, Integer id)
    {
        BorrowRecord record = borrowRecordRepository.findById(id)
                .orElseThrow(() -> BusinessException.builder()
                        .message("Không tìm thấy phiếu mượn ID: " + id)
                        .build());

        if (record.getStatus() != BorrowStatus.BORROWED && record.getStatus() != BorrowStatus.RETURNED) {
            throw BusinessException.builder()
                    .message("Phiếu mượn này không thể chỉnh sửa!")
                    .build();
        }

        if (form.getDetails() == null || form.getDetails().isEmpty()) {
            return;
        }

        Map<Integer, BorrowDetail> detailMap = record.getDetails().stream()
                .collect(Collectors.toMap(d -> d.getBook().getId(), d -> d));

        for (BorrowDetailUpdateForm detailForm : form.getDetails()) {
            BorrowDetail targetDetail = detailMap.get(detailForm.getBookId());
            if (targetDetail == null) {
                throw BusinessException.builder()
                        .message("Cuốn sách (ID: " + detailForm.getBookId() + ") không có trong phiếu mượn này!")
                        .build();
            }

            DetailStatus oldStatus = targetDetail.getStatus();
            DetailStatus newStatus = detailForm.getStatus();

            // 1. Cập nhật trạng thái & biến động kho
            if (newStatus != null && newStatus != oldStatus) {
                Book book = targetDetail.getBook();

                boolean wasInStock = (oldStatus == DetailStatus.RETURNED || oldStatus == DetailStatus.CANCELLED);
                boolean isNowInStock = (newStatus == DetailStatus.RETURNED || newStatus == DetailStatus.CANCELLED);

                if (!wasInStock && isNowInStock) {
                    book.setAvailableCopies(book.getAvailableCopies() + 1);
                    bookRepository.save(book);
                } else if (wasInStock && !isNowInStock) {
                    if (book.getAvailableCopies() <= 0) {
                        throw BusinessException.builder()
                                .message("Sách '" + book.getTitle() + "' đã hết trong kho, không thể chuyển lại trạng thái mượn!")
                                .build();
                    }
                    book.setAvailableCopies(book.getAvailableCopies() - 1);
                    bookRepository.save(book);
                }

                if (newStatus == DetailStatus.RETURNED || newStatus == DetailStatus.LOST) {
                    targetDetail.setReturnDate(LocalDate.now());
                } else {
                    targetDetail.setReturnDate(null);
                }

                targetDetail.setStatus(newStatus);
            }

            // 2. Cập nhật hạn trả
            if (detailForm.getDueDate() != null) {
                if (detailForm.getDueDate().isBefore(record.getBorrowDate())) {
                    throw BusinessException.builder()
                            .message("Hạn trả sách '" + targetDetail.getBook().getTitle() + "' không được nhỏ hơn ngày mượn!")
                            .build();
                }
                targetDetail.setDueDate(detailForm.getDueDate());
            }
        }

        syncRecordStatus(record);
        borrowRecordRepository.save(record);
    }

    @Override
    public Page<BorrowRecordDTO> getUserBorrowRecords(Pageable pageable) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user = userRepository.findByUsername(username);
        int id = user.getId();
        Page<BorrowRecord> borrowRecordPage = borrowRecordRepository.findByUserId(id, pageable);
        Page<BorrowRecordDTO> borrowRecordDTOPage = borrowRecordPage.map(borrowRecord -> modelMapper.map(borrowRecord, BorrowRecordDTO.class));
        return borrowRecordDTOPage;
    }

    private void syncRecordStatus(BorrowRecord record) {
        List<BorrowDetail> details = record.getDetails();

        boolean isAllCancelled = details.stream()
                .allMatch(d -> d.getStatus() == DetailStatus.CANCELLED);

        if (isAllCancelled) {
            record.setStatus(BorrowStatus.CANCELLED);
            return;
        }

        boolean isAnyStillBorrowing = details.stream()
                .anyMatch(d -> d.getStatus() == DetailStatus.BORROWED);

        if (!isAnyStillBorrowing) {
            record.setStatus(BorrowStatus.RETURNED);
            return;
        }

        record.setStatus(BorrowStatus.BORROWED);
    }

    private void validateBorrowForm(User user, List<Book> books, List<Integer> bookIds) {
        if (bookIds == null || bookIds.isEmpty()) {
            throw BusinessException.builder().message("Danh sách sách mượn không được để trống!").build();
        }

        Set<Integer> uniqueBookIds = new HashSet<>(bookIds);
        if (uniqueBookIds.size() < bookIds.size()) {
            throw BusinessException.builder().message("Danh sách mượn không được chứa các cuốn sách trùng nhau!").build();
        }

        if (uniqueBookIds.size() > MAX_BORROWED_BOOK) {
            throw BusinessException.builder().message("Mỗi lần mượn không được vượt quá 5 cuốn sách!").build();
        }

        if (books.size() != bookIds.size()) {
            throw BusinessException.builder().message("Một số sách được chọn không tồn tại trong hệ thống!").build();
        }

        boolean hasOverdueBook = borrowDetailRepository.existsByBorrowRecord_User_IdAndStatusAndDueDateBefore(
                user.getId(), DetailStatus.BORROWED, LocalDate.now());
        if (hasOverdueBook) {
            throw BusinessException.builder().message("Bạn đang có sách quá hạn chưa trả, không thể mượn thêm.").build();
        }

        int currentBorrowingCount = borrowDetailRepository.countByBorrowRecord_User_IdAndStatus(user.getId(), DetailStatus.BORROWED);
        if (currentBorrowingCount + bookIds.size() > MAX_BORROWED_BOOK) {
            throw BusinessException.builder().message("Bạn chỉ được mượn tối đa " + MAX_BORROWED_BOOK + " quyển sách (hiện đang mượn " + currentBorrowingCount + " quyển).").build();
        }

        for (Book book : books) {
            boolean isAlreadyBorrowing = borrowDetailRepository.existsByBorrowRecord_User_IdAndBook_IdAndStatus(
                    user.getId(), book.getId(), DetailStatus.BORROWED);
            boolean isAlreadyPending = borrowDetailRepository.existsByBorrowRecord_User_IdAndBook_IdAndStatus(
                    user.getId(), book.getId(), DetailStatus.PENDING);
            if (isAlreadyBorrowing || isAlreadyPending) {
                throw BusinessException.builder().message("Bạn đang mượn hoặc đặt cuốn sách '" + book.getTitle() + "' này rồi!").build();
            }

            if (book.getAvailableCopies() <= 0) {
                throw BusinessException.builder().message("Sách '" + book.getTitle() + "' hiện đã hết trong kho!").build();
            }
        }
    }

    @Async
    private void sendBorrowRecordStatusEmail(String userEmail, Integer recordId, BorrowStatus status) {
        if (StringUtils.isEmpty(userEmail)) {
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(userEmail);

            if (status == BorrowStatus.BORROWED) {
                message.setSubject("[Thư viện] Phiếu mượn sách #" + recordId + " đã được DUYỆT");
                message.setText("Chào bạn,\n\nPhiếu mượn sách #" + recordId + " của bạn đã được duyệt thành công. Vui lòng đến thư viện để nhận sách.\n\nTrân trọng!");
            } else if (status == BorrowStatus.REJECTED) {
                message.setSubject("[Thư viện] Phiếu mượn sách #" + recordId + " đã bị TỪ CHỐI");
                message.setText("Chào bạn,\n\nRất tiếc, phiếu mượn sách #" + recordId + " của bạn đã bị từ chối.\n\nTrân trọng!");
            }

            javaMailSender.send(message);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

}

