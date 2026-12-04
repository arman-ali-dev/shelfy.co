package com.example.shelfy.service;

import com.example.shelfy.dto.request.UpdateUserProfileRequest;
import com.example.shelfy.dto.response.UserProfileResponse;
import com.example.shelfy.dto.response.UserResponse;
import com.example.shelfy.entity.User;

import java.util.List;

public interface UserService {
    User getCurrentUser();

    User getUserByEmail(String email);

    UserProfileResponse getProfile();

    UserProfileResponse updateProfile(UpdateUserProfileRequest request);

    List<UserResponse> getAllUsers();
}
