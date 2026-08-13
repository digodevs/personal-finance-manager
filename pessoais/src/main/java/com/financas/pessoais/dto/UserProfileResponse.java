package com.financas.pessoais.dto;

import java.math.BigDecimal;

/*
 * DTO de resposta do perfil do usuário.
 *
 * Ele representa os dados que o backend devolve para o front-end.
 * É melhor devolver um DTO do que devolver diretamente a entidade Usuario.
 */
public class UserProfileResponse {

    private Long id;
    private String nome;
    private String email;
    private Integer idade;

    private String telefone;
    private String cpf;
    private String dataNascimento;

    private String profissao;
    private String empresa;
    private String cargo;
    private BigDecimal rendaMensal;
    private BigDecimal patrimonio;
    private BigDecimal metaAnual;

    private BigDecimal investmentPercent;
    private BigDecimal reservePercent;
    private BigDecimal taxPercent;
    private BigDecimal trigger1;
    private BigDecimal trigger2;
    private Boolean emergencyMode;

    private String endereco;
    private String cidade;
    private String estado;
    private String cep;

    public UserProfileResponse() {
    }

    public UserProfileResponse(
            Long id,
            String nome,
            String email,
            Integer idade,
            String telefone,
            String cpf,
            String dataNascimento,
            String profissao,
            String empresa,
            String cargo,
            BigDecimal rendaMensal,
            BigDecimal patrimonio,
            BigDecimal metaAnual,
            BigDecimal investmentPercent,
            BigDecimal reservePercent,
            BigDecimal taxPercent,
            BigDecimal trigger1,
            BigDecimal trigger2,
            Boolean emergencyMode,
            String endereco,
            String cidade,
            String estado,
            String cep
    ) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.idade = idade;
        this.telefone = telefone;
        this.cpf = cpf;
        this.dataNascimento = dataNascimento;
        this.profissao = profissao;
        this.empresa = empresa;
        this.cargo = cargo;
        this.rendaMensal = rendaMensal;
        this.patrimonio = patrimonio;
        this.metaAnual = metaAnual;
        this.investmentPercent = investmentPercent;
        this.reservePercent = reservePercent;
        this.taxPercent = taxPercent;
        this.trigger1 = trigger1;
        this.trigger2 = trigger2;
        this.emergencyMode = emergencyMode;
        this.endereco = endereco;
        this.cidade = cidade;
        this.estado = estado;
        this.cep = cep;
    }

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getEmail() {
        return email;
    }

    public Integer getIdade() {
        return idade;
    }

    public Integer getAge() {
        return idade;
    }

    public String getFirstName() {
        if (nome == null || nome.isBlank()) {
            return "";
        }
        return nome.trim().split("\\s+", 2)[0];
    }

    public String getLastName() {
        if (nome == null || nome.isBlank()) {
            return "";
        }
        String[] parts = nome.trim().split("\\s+", 2);
        return parts.length > 1 ? parts[1] : "";
    }

    public String getTelefone() {
        return telefone;
    }

    public String getCpf() {
        return cpf;
    }

    public String getDataNascimento() {
        return dataNascimento;
    }

    public String getProfissao() {
        return profissao;
    }

    public String getEmpresa() {
        return empresa;
    }

    public String getCargo() {
        return cargo;
    }

    public BigDecimal getRendaMensal() {
        return rendaMensal;
    }

    public BigDecimal getPatrimonio() {
        return patrimonio;
    }

    public BigDecimal getMetaAnual() {
        return metaAnual;
    }

    public BigDecimal getInvestmentPercent() {
        return investmentPercent;
    }

    public BigDecimal getReservePercent() {
        return reservePercent;
    }

    public BigDecimal getTaxPercent() {
        return taxPercent;
    }

    public BigDecimal getTrigger1() {
        return trigger1;
    }

    public BigDecimal getTrigger2() {
        return trigger2;
    }

    public Boolean getEmergencyMode() {
        return emergencyMode;
    }

    public String getEndereco() {
        return endereco;
    }

    public String getCidade() {
        return cidade;
    }

    public String getEstado() {
        return estado;
    }

    public String getCep() {
        return cep;
    }
}
