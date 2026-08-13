package com.financas.pessoais.auth;

import com.financas.pessoais.dto.AuthResponse;
import com.financas.pessoais.dto.LoginRequest;
import com.financas.pessoais.dto.RegisterRequest;
import com.financas.pessoais.entity.User;
import com.financas.pessoais.repository.UsuarioRepository;
import com.financas.pessoais.security.JwtService;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;

    public AuthService(
            UsuarioRepository usuarioRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            UserDetailsService userDetailsService
    ) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.getEmail());

        if (usuarioRepository.existsByEmail(email)) {
            throw new RuntimeException("E-mail ja cadastrado");
        }

        User usuario = new User();
        usuario.setNome(request.getNome());
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode(request.getSenha()));
        usuario.setIdade(request.getIdade());

        usuarioRepository.save(usuario);

        String token = generateToken(usuario.getEmail());

        return new AuthResponse(
                token,
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getIdade()
        );
    }

    public AuthResponse login(LoginRequest request) {
        String email = normalizeEmail(request.getEmail());

        User usuario = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("E-mail ou senha invalidos"));

        if (!passwordEncoder.matches(request.getSenha(), usuario.getSenha())) {
            throw new RuntimeException("E-mail ou senha invalidos");
        }

        String token = generateToken(usuario.getEmail());

        return new AuthResponse(
                token,
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getIdade()
        );
    }

    private String generateToken(String email) {
        UserDetails userDetails = userDetailsService.loadUserByUsername(email);
        return jwtService.generateToken(userDetails);
    }

    private String normalizeEmail(String email) {
        if (email == null) {
            throw new RuntimeException("E-mail obrigatorio");
        }
        return email.trim().toLowerCase();
    }
}
