package com.skopje.project.mapper;

import com.skopje.project.dto.EventDto;
import com.skopje.project.persistence.entity.Event;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(
    componentModel = "spring",
    unmappedTargetPolicy = ReportingPolicy.IGNORE,
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface EventMapper {
    
    @Mapping(source = "creator.id", target = "creatorId")
    @Mapping(source = "venue.id", target = "venueId")
    @Mapping(source = "startDate", target = "startDateTime")
    @Mapping(source = "endDate", target = "endDateTime")
    @Mapping(source = "websiteUrl", target = "website")
    @Mapping(source = "createdOn", target = "createdAt")
    @Mapping(source = "modifiedOn", target = "updatedAt")
    @Mapping(target = "categoryIds", ignore = true)
    @Mapping(target = "tagIds", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "recurring", ignore = true)
    @Mapping(target = "recurrenceRule", ignore = true)
    EventDto toDto(Event event);
    
    @Mapping(source = "startDateTime", target = "startDate")
    @Mapping(source = "endDateTime", target = "endDate")
    @Mapping(source = "website", target = "websiteUrl")
    @Mapping(target = "creator", ignore = true)
    @Mapping(target = "venue", ignore = true)
    @Mapping(target = "location", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "tags", ignore = true)
    @Mapping(target = "articles", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdOn", ignore = true)
    @Mapping(target = "modifiedOn", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "modifiedBy", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "price", ignore = true)
    @Mapping(target = "currency", ignore = true)
    @Mapping(target = "active", ignore = true)
    Event toEntity(EventDto dto);
    
    @Mapping(source = "startDateTime", target = "startDate")
    @Mapping(source = "endDateTime", target = "endDate")
    @Mapping(source = "website", target = "websiteUrl")
    @Mapping(target = "creator", ignore = true)
    @Mapping(target = "venue", ignore = true)
    @Mapping(target = "location", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "tags", ignore = true)
    @Mapping(target = "articles", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdOn", ignore = true)
    @Mapping(target = "modifiedOn", ignore = true)
    @Mapping(target = "createdBy", ignore = true)
    @Mapping(target = "modifiedBy", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "price", ignore = true)
    @Mapping(target = "currency", ignore = true)
    @Mapping(target = "active", ignore = true)
    void updateEntity(EventDto dto, @MappingTarget Event event);
    
    List<EventDto> toDtoList(List<Event> events);
    List<Event> toEntityList(List<EventDto> dtos);
}
