package com.financas.pessoais.service;

import com.financas.pessoais.dto.UpdatePersonalInfoRequest;
import com.financas.pessoais.dto.UserProfileResponse;
import com.financas.pessoais.entity.FinancialProfile;
import com.financas.pessoais.entity.User;
import com.financas.pessoais.repository.FinancialProfileRepository;
import com.financas.pessoais.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UsuarioRepository usuarioRepository;
    private final FinancialProfileRepository financialProfileRepository;

    public UserService(
            UsuarioRepository usuarioRepository,
            FinancialProfileRepository financialProfileRepository
    ) {
        this.usuarioRepository = usuarioRepository;
        this.financialProfileRepository = financialProfileRepository;
    }

    public User findByEmail(String email) {
        return usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario nao encontrado"));
    }

    public UserProfileResponse getCompleteProfile(String email) {
        User usuario = findByEmail(email);
        FinancialProfile profile = financialProfileRepository.findByUser(usuario).orElse(null);

        return new UserProfileResponse(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getIdade(),
                usuario.getTelefone(),
                usuario.getCpf(),
                usuario.getDataNascimento(),
                usuario.getProfissao(),
                usuario.getEmpresa(),
                usuario.getCargo(),
                usuario.getRendaMensal(),
                usuario.getPatrimonio(),
                usuario.getMetaAnual(),
                profile != null ? profile.getInvestmentPercent() : null,
                profile != null ? profile.getReservePercent() : null,
                profile != null ? profile.getTaxPercent() : null,
                profile != null ? profile.getTrigger1() : null,
                profile != null ? profile.getTrigger2() : null,
                profile != null ? profile.getEmergencyMode() : null,
                usuario.getEndereco(),
                usuario.getCidade(),
                usuario.getEstado(),
                usuario.getCep()
        );
    }

    public UserProfileResponse updatePersonalInfo(String email, UpdatePersonalInfoRequest request) {
        User usuario = findByEmail(email);

        String nome = request.getNome();
        if (nome == null && (request.getFirstName() != null || request.getLastName() != null)) {
            nome = ((request.getFirstName() != null ? request.getFirstName() : "") + " "
                    + (request.getLastName() != null ? request.getLastName() : "")).trim();
        }
        if (nome != null && !nome.isBlank()) {
            usuario.setNome(nome);
        }

        Integer idade = request.getIdade() != null ? request.getIdade() : request.getAge();
        if (idade != null) {
            usuario.setIdade(idade);
        }

        if (request.getTelefone() != null) usuario.setTelefone(request.getTelefone());
        if (request.getCpf() != null) usuario.setCpf(request.getCpf());
        if (request.getDataNascimento() != null) usuario.setDataNascimento(request.getDataNascimento());

        if (request.getProfissao() != null) usuario.setProfissao(request.getProfissao());
        if (request.getEmpresa() != null) usuario.setEmpresa(request.getEmpresa());
        if (request.getCargo() != null) usuario.setCargo(request.getCargo());
        if (request.getRendaMensal() != null) usuario.setRendaMensal(request.getRendaMensal());
        if (request.getPatrimonio() != null) usuario.setPatrimonio(request.getPatrimonio());
        if (request.getMetaAnual() != null) usuario.setMetaAnual(request.getMetaAnual());

        if (request.getEndereco() != null) usuario.setEndereco(request.getEndereco());
        if (request.getCidade() != null) usuario.setCidade(request.getCidade());
        if (request.getEstado() != null) usuario.setEstado(request.getEstado());
        if (request.getCep() != null) usuario.setCep(request.getCep());

        User usuarioAtualizado = usuarioRepository.save(usuario);
        return getCompleteProfile(usuarioAtualizado.getEmail());
    }
}
