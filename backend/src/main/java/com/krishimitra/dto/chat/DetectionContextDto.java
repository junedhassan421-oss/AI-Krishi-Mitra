package com.krishimitra.dto.chat;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DetectionContextDto {

    @Size(max = 100, message = "Crop name must not exceed 100 characters.")
    private String crop;

    @Size(max = 120, message = "Predicted class code must not exceed 120 characters.")
    private String predictedClassCode;

    @Size(max = 150, message = "Predicted disease name must not exceed 150 characters.")
    private String predictedDisease;

    // @DecimalMin(value = "0.0", message = "Confidence must be at least 0.0.")
    // @DecimalMax(value = "1.0", message = "Confidence must not exceed 1.0.")
    // private Double confidence;
    @DecimalMin(value = "0.0", message = "Confidence must be at least 0.0.")
    @DecimalMax(value = "100.0", message = "Confidence must not exceed 100.0.")
    private Double confidence;

    @JsonProperty("isHealthy")
    private Boolean isHealthy;

    @JsonProperty("isUncertain")
    private Boolean isUncertain;

    @Size(max = 500, message = "Uncertainty reason must not exceed 500 characters.")
    private String uncertaintyReason;

    @Size(max = 80, message = "Timestamp must not exceed 80 characters.")
    private String detectedAt;
}
