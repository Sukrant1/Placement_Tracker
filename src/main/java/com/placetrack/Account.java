package com.placetrack;
import jakarta.persistence.*;
@Entity @Table(name="accounts")
class Account {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
    @Column(nullable=false,length=50) String name;
    @Column(nullable=false,unique=true,length=254) String email;
    @Column(nullable=false,length=100) String passwordHash;
    protected Account() {}
    Account(String name,String email,String hash){this.name=name;this.email=email;this.passwordHash=hash;}
}
