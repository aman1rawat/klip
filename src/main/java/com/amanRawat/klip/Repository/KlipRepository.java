package com.amanRawat.klip.Repository;

import com.amanRawat.klip.Entity.KlipEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.time.LocalDateTime;

@Repository
public interface KlipRepository extends JpaRepository<KlipEntity, Long> {
    Optional<KlipEntity> findByCode(String code);
    void deleteByExpiryTimeBefore(LocalDateTime now);
}
