package com.amanRawat.klip;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class KlipApplication {

	public static void main(String[] args) {
		SpringApplication.run(KlipApplication.class, args);
	}

}
