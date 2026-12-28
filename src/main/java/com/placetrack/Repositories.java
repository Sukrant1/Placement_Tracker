package com.placetrack;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
interface AccountRepository extends JpaRepository<Account,Long> {
    Optional<Account> findByEmail(String email);
    boolean existsByEmail(String email);
}
interface JobRepository extends JpaRepository<Job,Long> {
    List<Job> findByOwnerIdOrderByDateAppliedDescIdDesc(Long ownerId);
    Optional<Job> findByIdAndOwnerId(Long id,Long ownerId);
}
interface ReminderRepository extends JpaRepository<Reminder,Long> {
    List<Reminder> findByOwnerIdOrderByDueDateAsc(Long ownerId);
    Optional<Reminder> findByIdAndOwnerId(Long id,Long ownerId);
    void deleteByJobIdAndOwnerId(Long jobId,Long ownerId);
}
