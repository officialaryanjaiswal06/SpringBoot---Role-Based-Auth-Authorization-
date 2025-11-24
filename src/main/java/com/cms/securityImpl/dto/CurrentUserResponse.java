package com.cms.securityImpl.dto;

import com.cms.securityImpl.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CurrentUserResponse {

    private String email;
    private Role role;
}
