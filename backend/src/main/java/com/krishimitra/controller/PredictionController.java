
package com.krishimitra.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.Locale;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PredictionController {

    private static final Logger log =
            LoggerFactory.getLogger(PredictionController.class);

    private final RestTemplate restTemplate;
    private final String aiServiceUrl;

    public PredictionController(
            @Value("${app.ai-service.url:http://127.0.0.1:8000}")
            String aiServiceUrl
    ) {
        this.aiServiceUrl = aiServiceUrl;
        this.restTemplate = new RestTemplate();

        log.info("AI Service URL configured: {}", aiServiceUrl);
    }

    @PostMapping(
            value = "/predict",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> predict(
            @RequestParam("file") MultipartFile file
    ) {

        // 1. Validate uploaded file
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Please select an image."));
        }

        if (file.getSize() > 10 * 1024 * 1024) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Image size must be below 10 MB."));
        }

        // 2. Validate filename and determine image type
        String originalFilename = file.getOriginalFilename();

        if (originalFilename == null || originalFilename.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Image filename is missing."));
        }

        String filename = originalFilename;
        String extension = filename.substring(
                filename.lastIndexOf('.') + 1
        ).toLowerCase(Locale.ROOT);

        MediaType imageType;

        switch (extension) {
            case "jpg":
            case "jpeg":
                imageType = MediaType.IMAGE_JPEG;
                break;

            case "png":
                imageType = MediaType.IMAGE_PNG;
                break;

            case "webp":
                imageType = MediaType.parseMediaType("image/webp");
                break;

            default:
                return ResponseEntity.badRequest()
                        .body(Map.of(
                                "error",
                                "Only JPG, JPEG, PNG and WEBP images are supported."
                        ));
        }

        try {
            // 3. Read image bytes
            byte[] imageBytes = file.getBytes();

            // 4. Create Resource with filename
            ByteArrayResource imageResource =
                    new ByteArrayResource(imageBytes) {
                        @Override
                        public String getFilename() {
                            return filename;
                        }
                    };

            // 5. Set headers for individual file part
            HttpHeaders partHeaders = new HttpHeaders();

            partHeaders.setContentType(imageType);
            partHeaders.setContentDispositionFormData(
                    "file",
                    filename
            );

            HttpEntity<ByteArrayResource> filePart =
                    new HttpEntity<>(imageResource, partHeaders);

            // 6. Create multipart request body
            MultiValueMap<String, Object> body =
                    new LinkedMultiValueMap<>();

            body.add("file", filePart);

            // 7. Set outer multipart headers
            HttpHeaders requestHeaders = new HttpHeaders();

            requestHeaders.setContentType(
                    MediaType.MULTIPART_FORM_DATA
            );

            requestHeaders.setAccept(
                    java.util.List.of(MediaType.APPLICATION_JSON)
            );

            HttpEntity<MultiValueMap<String, Object>> requestEntity =
                    new HttpEntity<>(body, requestHeaders);

            log.info(
                    "Forwarding image to AI service: {}, size: {} bytes, type: {}",
                    filename,
                    imageBytes.length,
                    imageType
            );

            // 8. Send image to FastAPI
            ResponseEntity<Map> aiResponse =
                    restTemplate.exchange(
                            aiServiceUrl + "/predict",
                            HttpMethod.POST,
                            requestEntity,
                            Map.class
                    );

            Map<?, ?> result = aiResponse.getBody();

            if (result == null) {
                return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                        .body(Map.of(
                                "error",
                                "AI service returned an empty response."
                        ));
            }

            log.info("AI prediction successful: {}", result);

            return ResponseEntity.ok(result);

        } catch (HttpStatusCodeException ex) {

            log.error(
                    "AI service HTTP error: {}, response: {}",
                    ex.getStatusCode(),
                    ex.getResponseBodyAsString()
            );

            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "error", "AI service rejected the request.",
                            "aiServiceStatus", ex.getStatusCode().value(),
                            "details", ex.getResponseBodyAsString()
                    ));

        } catch (RestClientException ex) {

            log.error("AI service communication failed", ex);

            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "error",
                            "Could not communicate with AI service."
                    ));

        } catch (Exception ex) {

            log.error("Image processing failed", ex);

            return ResponseEntity.internalServerError()
                    .body(Map.of(
                            "error",
                            "Image processing failed."
                    ));
        }
    }
}
