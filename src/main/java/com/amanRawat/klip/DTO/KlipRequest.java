package com.amanRawat.klip.DTO;

public class KlipRequest {
    private String text;
    private Boolean oneTimeCheck;
    private int time;

    public String getText(){
        return this.text;
    }

    public Boolean isOneTimeCheck(){
        return this.oneTimeCheck;
    }

    public int getTime(){
        return this.time;
    }
}
