package com.placetrack;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="reminders",indexes=@Index(name="idx_reminder_owner_due",columnList="owner_id,due_date"))
class Reminder {
    enum Type { INTERVIEW, DEADLINE, FOLLOW_UP, OTHER }
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
    @Column(name="owner_id",nullable=false) Long ownerId;
    @Column(name="job_id") Long jobId;
    @Column(nullable=false,length=200) String title;
    @Column(length=1000) String description;
    @Column(name="due_date",nullable=false) LocalDateTime dueDate;
    @Enumerated(EnumType.STRING) @Column(nullable=false) Type type;
    @Column(nullable=false) boolean completed;
    protected Reminder(){}
}
