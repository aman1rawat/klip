package com.amanRawat.klip.Entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
public class KlipEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(nullable = false)
    private String text;

    @Column
    private boolean oneTimeCheck;

    @Column(nullable = false)
    private LocalDateTime expiryTime;

    @Column(unique = true, nullable = false)
    private String code;

    //-----------------------------------------------------------

    public KlipEntity() {}

    public void setCode(String code){
        this.code = code;
    }

    public void setText(String text){
        this.text = text;
    }

    public void setOneTimeCheck(Boolean oneTimeCheck){
        this.oneTimeCheck = oneTimeCheck;
    }

    public void setExpiryTime(LocalDateTime expiryTime) {
        this.expiryTime = expiryTime;
    }

    public Long getId() {
        return id;
    }

    public String getText() {
        return text;
    }

    public boolean isOneTimeCheck() {
        return oneTimeCheck;
    }

    public LocalDateTime getExpiryTime() {
        return expiryTime;
    }

    public String getCode(){
        return code;
    }
}
