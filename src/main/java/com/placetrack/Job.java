package com.placetrack;
import jakarta.persistence.*;
import java.time.LocalDate;
@Entity @Table(name="jobs",indexes=@Index(name="idx_job_owner_status",columnList="owner_id,status"))
class Job {
    enum Status { APPLIED, OA, INTERVIEW, OFFER, REJECTED }
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
    @Column(name="owner_id",nullable=false) Long ownerId;
    @Column(nullable=false,length=100) String company;
    @Column(nullable=false,length=100) String role;
    @Enumerated(EnumType.STRING) @Column(nullable=false) Status status;
    @Column(nullable=false) LocalDate dateApplied;
    @Column(length=5000) String notes;
    @Column(length=100) String salary;
    @Column(length=150) String location;
    @Column(length=2048) String jobUrl;
    protected Job(){}
}
