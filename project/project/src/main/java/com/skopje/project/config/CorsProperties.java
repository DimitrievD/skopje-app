package com.skopje.project.config;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@Data
@Validated
@Configuration
@ConfigurationProperties("allowed-origins")
public class CorsProperties {

    private List<String> urls;

    public List<String> getAllowedCors() {
        return urls;
    }

    public void setAllowedCors(List<String> allowedCors) {
        this.urls = allowedCors;
    }
}