package com.zoo.specimenservice.factory;

import com.zoo.specimenservice.dto.SpecimenDto;
import com.zoo.specimenservice.model.Specimen;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class SpecimenFactory {

    public Specimen toEntity(SpecimenDto dto) {
        List<String> images = dto.getImageUrls();

        return new Specimen.Builder()
                .id(dto.getId())
                .name(dto.getName())
                .age(dto.getAge())
                .weight(dto.getWeight())
                .location(dto.getLocation())
                .imageUrl1(images != null && images.size() > 0 ? images.get(0) : null)
                .imageUrl2(images != null && images.size() > 1 ? images.get(1) : null)
                .imageUrl3(images != null && images.size() > 2 ? images.get(2) : null)
                .animalId(dto.getAnimalId())
                .build();
    }

    public SpecimenDto toDto(Specimen entity) {
        SpecimenDto dto = new SpecimenDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setAge(entity.getAge());
        dto.setWeight(entity.getWeight());
        dto.setLocation(entity.getLocation());

        List<String> imageUrls = new java.util.ArrayList<>();
        if (entity.getImageUrl1() != null) imageUrls.add(entity.getImageUrl1());
        if (entity.getImageUrl2() != null) imageUrls.add(entity.getImageUrl2());
        if (entity.getImageUrl3() != null) imageUrls.add(entity.getImageUrl3());
        dto.setImageUrls(imageUrls);

        dto.setAnimalId(entity.getAnimalId());
        return dto;
    }
}
