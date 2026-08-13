package com.financas.pessoais.controller;

import com.financas.pessoais.dto.CreateFinancialProfileRequest;
import com.financas.pessoais.dto.SimulationResponse;
import com.financas.pessoais.dto.UpdatePersonalInfoRequest;
import com.financas.pessoais.dto.UserProfileResponse;
import com.financas.pessoais.entity.User;
import com.financas.pessoais.service.FinancialConstitutionService;
import com.financas.pessoais.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;

@RestController
@RequestMapping("/perfil")
public class PerfilFinanceiroController {

    private final UserService userService;
    private final FinancialConstitutionService constitutionService;

    public PerfilFinanceiroController(
            UserService userService,
            FinancialConstitutionService constitutionService
    ) {
        this.userService = userService;
        this.constitutionService = constitutionService;
    }

    @GetMapping("/completo")
    public ResponseEntity<UserProfileResponse> getCompleteProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(required = false) String email
    ) {
        return ResponseEntity.ok(userService.getCompleteProfile(resolveEmail(userDetails, email)));
    }

    @PutMapping({"/dados-pessoais", "/atualizar-dados"})
    public ResponseEntity<UserProfileResponse> updatePersonalInfo(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(required = false) String email,
            @RequestBody UpdatePersonalInfoRequest request
    ) {
        return ResponseEntity.ok(userService.updatePersonalInfo(resolveEmail(userDetails, email), request));
    }

    @PostMapping("/setup")
    public ResponseEntity<UserProfileResponse> setupConstitution(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody CreateFinancialProfileRequest request
    ) {
        User user = userService.findByEmail(requireAuthenticatedEmail(userDetails));
        constitutionService.createProfile(user, request);
        return ResponseEntity.ok(userService.getCompleteProfile(user.getEmail()));
    }

    @PostMapping("/simular")
    public ResponseEntity<SimulationResponse> simulate(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam BigDecimal receita
    ) {
        User user = userService.findByEmail(requireAuthenticatedEmail(userDetails));
        return ResponseEntity.ok(constitutionService.simulate(user, receita));
    }

    @GetMapping("/usuario")
    public ResponseEntity<UserProfileResponse> findUserByEmail(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(required = false) String email
    ) {
        return ResponseEntity.ok(userService.getCompleteProfile(resolveEmail(userDetails, email)));
    }

    @GetMapping("/status")
    public ResponseEntity<String> status() {
        return ResponseEntity.ok("PerfilFinanceiroController funcionando");
    }

    private String resolveEmail(UserDetails userDetails, String email) {
        if (userDetails != null) {
            return userDetails.getUsername();
        }
        if (email != null && !email.isBlank()) {
            return email.trim().toLowerCase();
        }
        throw new RuntimeException("Usuario autenticado obrigatorio");
    }

    private String requireAuthenticatedEmail(UserDetails userDetails) {
        if (userDetails == null) {
            throw new RuntimeException("Usuario autenticado obrigatorio");
        }
        return userDetails.getUsername();
    }
}
