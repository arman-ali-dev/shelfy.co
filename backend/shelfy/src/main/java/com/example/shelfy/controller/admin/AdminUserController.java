package com.example.shelfy.controller.admin;

import com.example.shelfy.dto.response.UserResponse;
import com.example.shelfy.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserService userService;

    @GetMapping("/all")
    public ResponseEntity<List<UserResponse>> getAllUsersHandler() {
        List<UserResponse> response = userService.getAllUsers();
        return ResponseEntity.ok(response);
    }
}
