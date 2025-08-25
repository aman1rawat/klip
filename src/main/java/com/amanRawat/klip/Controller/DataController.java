package com.amanRawat.klip.Controller;

import com.amanRawat.klip.DTO.KlipRequest;
import com.amanRawat.klip.Service.KlipService;
import org.springframework.web.bind.annotation.*;

@RestController
public class DataController{
    private final KlipService klipService;

    DataController(KlipService klipService){
        this.klipService = klipService;
    }

    @PostMapping("/klip")
    public String saveKlip(@RequestBody KlipRequest klipRequest){
        return klipService.saveToRepository(klipRequest);
    }

    @GetMapping("/klip/{code}")
    public String fetchKlip(@PathVariable String code){
        return klipService.fetchFromRepository(code);
    }
}
