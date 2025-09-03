package com.amanRawat.klip.Service;

import com.amanRawat.klip.DTO.KlipRequest;
import com.amanRawat.klip.Entity.KlipEntity;
import com.amanRawat.klip.Repository.KlipRepository;
import jakarta.transaction.Transactional;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.logging.Logger;

@Service
public class KlipService {
    private final Logger logger = Logger.getLogger("Service Logger");
    private final KlipRepository klipRepository;

    KlipService(KlipRepository klipRepository){
        this.klipRepository = klipRepository;
    }

    public String saveToRepository(KlipRequest klipRequest){
        String code;

        do{
            code = generateRandomCode();
        }while(klipRepository.findByCode(code).isPresent());

        KlipEntity klipEntity = new KlipEntity();
        klipEntity.setText(klipRequest.getText());
        klipEntity.setCode(code);
        klipEntity.setOneTimeCheck(klipRequest.isOneTimeCheck());
        klipEntity.setExpiryTime(LocalDateTime.now().plusMinutes(klipRequest.getTime()));

        klipRepository.save(klipEntity);

        return code;
    }

    public String fetchFromRepository(String code){
        Optional<KlipEntity> optionalKlip = klipRepository.findByCode(code);

        if(optionalKlip.isEmpty()) return "";

        KlipEntity actualKlip = optionalKlip.get();
        String text = actualKlip.getText();

        if(actualKlip.isOneTimeCheck()){
            klipRepository.delete(actualKlip);
        }

        return text;
    }

    private String generateRandomCode(){
        int number = (int)(Math.random() * 900000) + 100000;
        return String.valueOf(number);
    }

    @Scheduled(fixedRate = 60000)
    @Transactional
    public void cleanExpired(){
        klipRepository.deleteByExpiryTimeBefore(LocalDateTime.now());
    }
}
