package com.example.chatapp.controllers;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
@RequiredArgsConstructor
public class TempController {

    @GetMapping("/")
    public String tempEndPoint() {
        return "Waheguru Ji Mehar Karo";
    }

    @GetMapping("/api/temp")
    public String tempEnd() {
        return "Waheguru Ji Mehar Karo";
    }
}
