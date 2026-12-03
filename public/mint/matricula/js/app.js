(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // vendor-global:react-dom/client
  var require_client = __commonJS({
    "vendor-global:react-dom/client"(exports, module) {
      module.exports = window.__VENDOR__["react-dom/client"];
    }
  });

  // vendor-global:react
  var require_react = __commonJS({
    "vendor-global:react"(exports, module) {
      module.exports = window.__VENDOR__["react"];
    }
  });

  // vendor-global:lucide-react
  var require_lucide_react = __commonJS({
    "vendor-global:lucide-react"(exports, module) {
      module.exports = window.__VENDOR__["lucide-react"];
    }
  });

  // vendor-global:pdf-lib
  var require_pdf_lib = __commonJS({
    "vendor-global:pdf-lib"(exports, module) {
      module.exports = window.__VENDOR__["pdf-lib"];
    }
  });

  // stamps-global:stamps
  var require_stamps = __commonJS({
    "stamps-global:stamps"(exports, module) {
      module.exports = window.SeedPrStamps;
    }
  });

  // vendor-global:react/jsx-runtime
  var require_jsx_runtime = __commonJS({
    "vendor-global:react/jsx-runtime"(exports, module) {
      module.exports = window.__VENDOR__["react/jsx-runtime"];
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client(), 1);

  // src/App.tsx
  var import_react6 = __toESM(require_react(), 1);
  var import_lucide_react5 = __toESM(require_lucide_react(), 1);

  // src/types/documentos.ts
  var DOC_CATALOG = {
    ficha_saude: {
      id: "ficha_saude",
      titulo: "Ficha de Sa\xFAde",
      tituloCurto: "Ficha de Sa\xFAde",
      subtitulo: "Hist\xF3rico cl\xEDnico, alergias, doen\xE7as cr\xF4nicas e emerg\xEAncias (1 p\xE1g.)",
      pageCount: 1,
      pageWidth: 595.2,
      pageHeight: 841.8,
      pdfUrl: "./pdfs/FICHA_DE_SAUDE_2025.pdf",
      filePrefix: "Ficha_de_Saude"
    },
    termo_imagem: {
      id: "termo_imagem",
      titulo: "Termo de Uso de Imagem e Voz 2027",
      tituloCurto: "Termo de Imagem",
      subtitulo: "Autoriza\xE7\xE3o LGPD / ECA Digital para captura e divulga\xE7\xE3o (3 p\xE1gs.)",
      pageCount: 3,
      pageWidth: 596.04,
      pageHeight: 842.52,
      pdfUrl: "./pdfs/TERMO_USO_DE_IMAGEM_2027.pdf",
      filePrefix: "Termo_Uso_de_Imagem_2027"
    },
    termo_civico: {
      id: "termo_civico",
      titulo: "Termo de Ci\xEAncia e Concord\xE2ncia (C\xEDvico-Militar)",
      tituloCurto: "Termo C\xEDvico",
      subtitulo: "Manual dos Col\xE9gios C\xEDvico-Militares do PR, Regimento e PPP (1 p\xE1g.)",
      pageCount: 1,
      pageWidth: 595.98,
      pageHeight: 841.97,
      pdfUrl: "./pdfs/TERMO_CIVICO.pdf",
      filePrefix: "Termo_Civico_Militar"
    },
    renovacao: {
      id: "renovacao",
      titulo: "Requerimento de Renova\xE7\xE3o de Matr\xEDcula 2027",
      tituloCurto: "Renova\xE7\xE3o 2027",
      subtitulo: "Atualiza\xE7\xE3o cadastral, transporte, curso e consentimentos (3 p\xE1gs.)",
      pageCount: 3,
      pageWidth: 595.2,
      pageHeight: 841.8,
      pdfUrl: "./pdfs/REQUERIMENTO_DE_RENOVACAO_MATRICULA_2027.pdf",
      filePrefix: "Requerimento_Renovacao_Matricula_2027"
    },
    matricula: {
      id: "matricula",
      titulo: "Requerimento de Matr\xEDcula 2027",
      tituloCurto: "Matr\xEDcula 2027",
      subtitulo: "Matr\xEDcula completa com filia\xE7\xF5es, socioecon\xF4mico e Anexos I\u2013III (9 p\xE1gs.)",
      pageCount: 9,
      pageWidth: 595.2,
      pageHeight: 841.8,
      pdfUrl: "./pdfs/REQUERIMENTO_MATRICULA_2027.pdf",
      filePrefix: "Requerimento_Matricula_2027"
    }
  };
  var DOC_ORDER = ["ficha_saude", "termo_imagem", "termo_civico", "renovacao", "matricula"];
  function createEmptyFiliacaoComum() {
    return {
      naoDeclarada: false,
      tipoFiliacao: "",
      nome: "",
      email: "",
      celular: "",
      comercial: "",
      recado: "",
      cinRg: "",
      cpf: "",
      cadunicoNis: "",
      ramal: "",
      profissao: "",
      profissaoNaoDeclarada: false,
      autorizaMensagensSeed: false,
      autorizaAreaAluno: false
    };
  }
  __name(createEmptyFiliacaoComum, "createEmptyFiliacaoComum");
  function validateEtapa1(comuns) {
    const errors = [];
    const missingNome = !comuns.nomeCertidao || !comuns.nomeCertidao.trim();
    if (missingNome) {
      errors.push("Informe o nome civil completo do(a) estudante.");
    }
    const isValidTipo = (idx, tipo) => idx >= 2
      ? tipo === "mae" || tipo === "pai" || tipo === "avo_f" || tipo === "avo_m" || tipo === "tia" || tipo === "tio"
      : tipo === "mae" || tipo === "pai";
    const filledEntries = (comuns.filiacoes || [])
      .map((f, idx) => ({ f, idx }))
      .filter(({ f }) => f && !f.naoDeclarada && f.nome && f.nome.trim().length > 0);
    const missingFiliacao = filledEntries.length === 0;
    if (missingFiliacao) {
      errors.push("Informe pelo menos uma filia\xE7\xE3o (nome completo da m\xE3e ou do pai).");
    }
    const filledMissingTipo = filledEntries.some(({ f, idx }) => !isValidTipo(idx, f.tipoFiliacao));
    const fil1 = (comuns.filiacoes || [])[0];
    const missingTipo = missingFiliacao
      ? !fil1 || !isValidTipo(0, fil1.tipoFiliacao)
      : filledMissingTipo;
    if (!missingFiliacao && filledMissingTipo) {
      errors.push("Informe o v\xEDnculo da filia\xE7\xE3o preenchida (M\xE3e, Pai, Av\xF3, Av\xF4, Tia ou Tio).");
    } else if (missingFiliacao && missingTipo) {
      errors.push("Selecione se a Filia\xE7\xE3o 1 \xE9 M\xE3e ou Pai.");
    }
    return {
      valid: errors.length === 0,
      errors,
      missingNome,
      missingFiliacao,
      missingTipo,
      filledMissingTipo
    };
  }
  __name(validateEtapa1, "validateEtapa1");
  function createEmptyHorario() {
    return { seg: "", ter: "", qua: "", qui: "", sex: "", obs: "" };
  }
  __name(createEmptyHorario, "createEmptyHorario");
  function getTodayDDMMYYYY() {
    const now = /* @__PURE__ */ new Date();
    const d = String(now.getDate()).padStart(2, "0");
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const y = now.getFullYear();
    return `${d}/${m}/${y}`;
  }
  __name(getTodayDDMMYYYY, "getTodayDDMMYYYY");
  function createEmptySchoolDefaults() {
    return {
      nomeEscola: "Col\xE9gio Estadual C\xEDvico-Militar Greg\xF3rio Szeremeta EFMP",
      codigoInep: "41145690",
      nre: "NRE Tel\xEAmaco Borba",
      endereco: "Rua Benjamim Branco",
      numero: "729",
      bairro: "Centro",
      municipio: "Reserva",
      telefone: "(42) 3276-1592",
      emailInstitucional: "rrvgregorioszeremeta@seed.pr.gov.br"
    };
  }
  __name(createEmptySchoolDefaults, "createEmptySchoolDefaults");
  function createEmptyCadastro(defaults) {
    const id = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? crypto.randomUUID() : `est_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const mun = defaults?.municipio || "";
    return {
      id,
      atualizadoEm: (/* @__PURE__ */ new Date()).toISOString(),
      comuns: {
        escolaNome: defaults?.nomeEscola || "",
        escolaInep: defaults?.codigoInep || "",
        escolaNre: defaults?.nre || "",
        escolaEndereco: defaults?.endereco || "",
        escolaNumero: defaults?.numero || "",
        escolaBairro: defaults?.bairro || "",
        escolaMunicipio: mun,
        escolaTelefone: defaults?.telefone || "",
        escolaEmail: defaults?.emailInstitucional || "",
        localCidade: mun,
        dataDocumento: getTodayDDMMYYYY(),
        cgm: "",
        codInep: "",
        nomeCertidao: "",
        nomeSocial: "",
        dataNascimento: "",
        sexo: "",
        estadoCivil: "",
        estadoCivilOutro: "",
        irmaoGemeo: "",
        bolsaFamilia: false,
        peDeMeia: false,
        emailPessoal: "",
        emailInstitucional: "",
        telefone: "",
        serie: "",
        turma: "",
        turno: "",
        rua: "",
        numero: "",
        complemento: "",
        bairro: "",
        cep: mun === "Reserva" ? "84320-000" : "",
        municipio: mun,
        uf: mun ? "PR" : "",
        zona: "",
        responsavelFiliacaoIdx: null,
        responsavelNome: "",
        responsavelVinculo: "",
        responsavelVinculoOutro: "",
        responsavelCpf: "",
        responsavelRgCin: "",
        responsavelNis: "",
        responsavelEmail: "",
        responsavelTelefone: "",
        responsavelRecado: "",
        guardaUnilateral: false,
        paiMaeAutorizado: false,
        processoGuarda: false,
        filiacoes: [
          createEmptyFiliacaoComum(),
          createEmptyFiliacaoComum(),
          createEmptyFiliacaoComum(),
          createEmptyFiliacaoComum()
        ]
      },
      fichaSaude: {
        emergencia: { nome: "", celular: "", comercial: "", recado: "" },
        possuiPlanoSaude: "",
        planoSaudeQual: "",
        planoSaudeContatoCarteira: "",
        tipoSanguineo: "",
        medicamentoContinuo: "",
        medicamentoQuais: "",
        autorizaMinistrarMedicamento: "",
        vacinacaoEmDia: "",
        esquemaVacinalAtualizado: "",
        realizouCirurgias: "",
        cirurgiasQuais: "",
        alergico: "",
        alergiaAlimentos: false,
        alergiaAlimentosQuais: "",
        alergiaMedicamentos: false,
        alergiaMedicamentosQuais: "",
        alergiaOutras: false,
        alergiaOutrasQuais: "",
        alergiaObservacoes: "",
        doencasCronicas: {
          asmaBronquite: false,
          riniteAlergica: false,
          cardiopatia: false,
          convulsaoNeurologica: false,
          obesidade: false,
          doencaTireoide: false,
          epilepsia: false,
          hemofiliaSangue: false,
          hemofiliaQuais: "",
          hipertensaoArterial: false,
          diabetes: false,
          transtornosPsicologicos: false,
          transtornosQuais: "",
          intoleranciaLactose: false,
          doencaCeliaca: false,
          outras: false,
          outrasQuais: "",
          observacoes: ""
        },
        deficiencias: {
          visual: false,
          visualEspecifique: "",
          auditiva: false,
          auditivaEspecifique: "",
          fisica: false,
          fisicaEspecifique: "",
          outra: false,
          outraEspecifique: "",
          restricaoAtividadeFisica: "",
          restricaoTipo: ""
        }
      },
      termoImagem: {
        canais: {
          siteSeed: "",
          instagramSeed: "",
          facebookSeed: "",
          youtubeSeed: "",
          grupoFamilias: "",
          impressoInterno: "",
          materialInstitucional: "",
          documentacaoPedagogica: "",
          outros: "",
          outrosTexto: ""
        },
        conteudos: {
          fotosSala: "",
          fotosEventos: "",
          videosAtividades: "",
          videosInstitucionais: "",
          trabalhosArtisticos: "",
          visitasPasseios: "",
          entrevistasDepoimentos: ""
        },
        vigencia: "",
        eventoEspecifico: ""
      },
      termoCivico: {
        nacionalidade: "Brasileira",
        turma: ""
      },
      matriculaComum: {
        autodeclaracaoOrientado: false,
        corRaca: "",
        indigenaEtnia: "",
        indigenaOutro: "",
        quilomboQual: "",
        tradicionalQual: "",
        certidaoTipo: "",
        certidaoModelo: "",
        certidaoNumero: "",
        certidaoFolha: "",
        certidaoLivro: "",
        certidaoMatricula: "",
        cartorioNome: "",
        cartorioMunicipio: "",
        cartorioUf: "",
        nascimentoMunicipio: "",
        nascimentoUf: "",
        paisNascimento: "",
        paisNascimentoOutro: "",
        nacionalidade: "",
        nacionalidadeOutra: "",
        estrangeiroDocsBr: "",
        rneRnm: "",
        rneEmissor: "",
        rneData: "",
        rgNumero: "",
        rgUf: "",
        rgEmissor: "",
        rgDataEmissao: "",
        cinNumero: "",
        cinUf: "",
        cinEmissor: "",
        cinDataValidade: "",
        cpfEstudante: "",
        tituloEleitor: "",
        tituloZona: "",
        tituloSecao: "",
        reservista: "",
        passaporte: "",
        cadunicoEstudante: "",
        ctpsNumero: "",
        ctpsSerie: "",
        ctpsUf: "",
        cartaoSus: "",
        vacinacaoComprovacao: "",
        localDiferenciado: "",
        localDiferenciadoTipo: "",
        localDiferenciadoQuilomboQual: "",
        paisResidencia: "",
        paisResidenciaOutro: "",
        tipoConstrucao: "",
        tipoMoradia: "",
        tipoMoradiaOutro: "",
        situacaoMoradia: "",
        situacaoMoradiaOutro: "",
        geoTipo: "",
        geoConcessionariaNumero: "",
        servicos: {
          aguaEncanada: false,
          iluminacaoPublica: false,
          energiaEletrica: false,
          esgoto: false,
          coletaLixo: false,
          naoDeclarou: false
        },
        situacaoAnterior: "",
        progressaoEm: "",
        naoFrequentouUltimoAno: "",
        concluinteExameTipo: "",
        situacaoAnteriorOutro: "",
        transporteJustificativas: {
          acessibilidade: false,
          deficienciaLocomocao: false,
          fatoresRisco: false,
          distancia2km: false,
          obstaculosFisicos: false,
          naoUtiliza: false
        },
        transporteVeiculo: "",
        transporteAdaptado: "",
        transporteObs: "",
        transporteAbdica: "",
        matriculaModalidade: "",
        matriculaEtapa: "",
        matriculaCursoEm: "",
        codCurso: "",
        obsCurso: "",
        movimentacoes: [],
        excecaoNivel: "",
        excecaoNivelTexto: "",
        excecoes: [],
        excecaoObs: "",
        cientePendenciaDocs: false,
        docsPendentes: {
          certidaoNascimento: false,
          certidaoCasamento: false,
          rgCin: false,
          comprovanteVacinacao: false,
          historicoFundamental: false,
          comprovanteResidencia: false,
          cpfResponsavel: false,
          cpfEstudante: false,
          historicoMedio: false
        },
        cienteTratamentoDados: false,
        cienteEmailEscola: false,
        cienteRegimento: false,
        cienteRevogacao: false,
        cienteTermoImagem: false,
        consAtividadesComplementares: "",
        consAee: "",
        consParceiroEscola: "",
        consCarteirinha: ""
      },
      matriculaExtras: {
        formaIngresso: "",
        autorizaIndicadores: "",
        moradoresNaoDeclarado: false,
        moradores: {
          pais: "",
          maes: "",
          avos: "",
          tios: "",
          irmaos: "",
          filhos: "",
          conjuge: "",
          tutor: "",
          outro: ""
        },
        itensNaoDeclarado: false,
        itens: {
          banheiro: "",
          televisao: "",
          radio: "",
          geladeira: "",
          freezer: "",
          celular: "",
          tablet: "",
          bicicleta: "",
          maquinaLavar: "",
          computador: "",
          motocicleta: "",
          automovel: ""
        },
        rendaFamiliar: "",
        rendaObs: "",
        acessoInternet: "",
        origemRede: "",
        origemModalidade: "",
        origemEtapa: "",
        origemProfissionalEm: "",
        origemSubsequenteEm: "",
        origemCertificador: "",
        origemCertificadorOutro: "",
        aee: {
          tipos: {},
          avaliacoes: {},
          avaliacaoOutraTexto: "",
          laudos: {},
          laudoOutroTexto: "",
          laudoObsGeral: "",
          diagnosticos: {},
          diagObs: "",
          teaObsGeral: "",
          locomocao: {
            cadeiraRodas: false,
            muletas: false,
            outros: false,
            outrosQuais: ""
          },
          adaptacao: {
            livrosAmpliados: false,
            braile: false,
            comunicacaoAlternativa: false,
            reglete: false,
            cadeirasAdaptadas: false,
            soroba: false
          },
          recursosAvaliacao: {},
          recursosHumanos: {
            tradutorLibras: false,
            professorApoio: false,
            atendente: false,
            protocolo: "",
            obs: ""
          },
          horarioAee: createEmptyHorario(),
          atendimentosClinicos: [
            { qual: "", horario: createEmptyHorario() },
            { qual: "", horario: createEmptyHorario() },
            { qual: "", horario: createEmptyHorario() }
          ],
          sareh: {
            naoRecebe: false,
            domicilio: false,
            periodoDomiciliar: "",
            obsDomiciliar: "",
            hospitalMesmo: false,
            hospitalOutro: false,
            periodoHospitalar: "",
            obsHospitalar: ""
          }
        },
        trabalhador: {
          vinculo: "",
          vinculoObs: "",
          atividade: "",
          atividadeOutro: "",
          agenteIntegrador: "",
          agenteOutro: "",
          entidadeAprendiz: "",
          entidadeOutro: "",
          nomeFantasia: "",
          razaoSocial: "",
          cnpj: "",
          inscricaoEstadual: "",
          uf: "",
          rua: "",
          numero: "",
          bairro: "",
          complemento: "",
          cep: "",
          municipio: "",
          email: "",
          telefone: "",
          gestor: "",
          vigencias: []
        },
        anexo3: {
          atividades: [],
          programas: [],
          salaRecursos: [],
          celemPresencial: [],
          celemOnline: []
        }
      }
    };
  }
  __name(createEmptyCadastro, "createEmptyCadastro");
  function createSampleCadastro(defaults) {
    const base = createEmptyCadastro(defaults);
    const escola = defaults?.nomeEscola || "Col\xE9gio Estadual C\xEDvico-Militar Greg\xF3rio Szeremeta EFMP";
    const municipio = defaults?.municipio || "Reserva";
    base.comuns = {
      ...base.comuns,
      escolaNome: escola,
      escolaInep: defaults?.codigoInep || "41145690",
      escolaNre: defaults?.nre || "NRE Tel\xEAmaco Borba",
      escolaEndereco: defaults?.endereco || "Rua Benjamim Branco",
      escolaNumero: defaults?.numero || "729",
      escolaBairro: defaults?.bairro || "Centro",
      escolaMunicipio: municipio,
      escolaTelefone: defaults?.telefone || "(42) 3276-1592",
      escolaEmail: defaults?.emailInstitucional || "rrvgregorioszeremeta@seed.pr.gov.br",
      localCidade: municipio,
      dataDocumento: getTodayDDMMYYYY(),
      cgm: "104829315",
      codInep: "129845671023",
      nomeCertidao: "Lucas Gabriel Ferreira da Silva",
      nomeSocial: "",
      dataNascimento: "14/05/2012",
      sexo: "masculino",
      estadoCivil: "solteiro",
      irmaoGemeo: "nao",
      bolsaFamilia: false,
      peDeMeia: true,
      emailPessoal: "lucas.ferreira@email.com.br",
      emailInstitucional: "lucas.gabriel.silva@escola.pr.gov.br",
      telefone: "(41) 99842-3105",
      serie: "9\xBA",
      turma: "B",
      turno: "manha",
      rua: "Rua XV de Novembro",
      numero: "1420",
      complemento: "Apto 32",
      bairro: "Centro",
      cep: "84320-000",
      municipio,
      uf: "PR",
      zona: "urbana",
      responsavelFiliacaoIdx: 0,
      responsavelNome: "Mariana Ferreira da Silva",
      responsavelVinculo: "mae",
      responsavelVinculoOutro: "",
      responsavelCpf: "084.512.399-40",
      responsavelRgCin: "9.412.883-2",
      responsavelNis: "12849012345",
      responsavelEmail: "mariana.ferreira@email.com.br",
      responsavelTelefone: "(41) 99842-3105",
      responsavelRecado: "(41) 99104-8821",
      guardaUnilateral: false,
      paiMaeAutorizado: true,
      processoGuarda: false,
      filiacoes: [
        {
          naoDeclarada: false,
          tipoFiliacao: "mae",
          nome: "Mariana Ferreira da Silva",
          email: "mariana.ferreira@email.com.br",
          celular: "(41) 99842-3105",
          comercial: "(41) 3245-1900",
          recado: "(41) 99104-8821",
          cinRg: "9.412.883-2",
          cpf: "084.512.399-40",
          cadunicoNis: "12849012345",
          ramal: "204",
          profissao: "Enfermeira",
          profissaoNaoDeclarada: false,
          autorizaMensagensSeed: true,
          autorizaAreaAluno: true
        },
        {
          naoDeclarada: false,
          tipoFiliacao: "pai",
          nome: "Carlos Eduardo da Silva",
          email: "carlos.silva@email.com.br",
          celular: "(41) 99711-4520",
          comercial: "(41) 3312-4010",
          recado: "",
          cinRg: "8.771.204-0",
          cpf: "051.233.819-11",
          cadunicoNis: "",
          ramal: "",
          profissao: "T\xE9cnico em Eletr\xF4nica",
          profissaoNaoDeclarada: false,
          autorizaMensagensSeed: true,
          autorizaAreaAluno: true
        },
        createEmptyFiliacaoComum(),
        createEmptyFiliacaoComum()
      ]
    };
    base.fichaSaude = {
      ...base.fichaSaude,
      emergencia: {
        nome: "Helena Ferreira (Av\xF3 Materna)",
        celular: "(41) 99610-2234",
        comercial: "",
        recado: "(41) 3288-1140"
      },
      possuiPlanoSaude: "sim",
      planoSaudeQual: "Unimed Paran\xE1",
      planoSaudeContatoCarteira: "0034 9912 0045 8120",
      tipoSanguineo: "O+",
      medicamentoContinuo: "nao",
      vacinacaoEmDia: "sim",
      esquemaVacinalAtualizado: "nao",
      realizouCirurgias: "nao",
      alergico: "sim",
      alergiaAlimentos: true,
      alergiaAlimentosQuais: "Amendoim",
      alergiaMedicamentos: false,
      alergiaMedicamentosQuais: "",
      alergiaOutras: false,
      alergiaOutrasQuais: "",
      alergiaObservacoes: "Aten\xE7\xE3o na merenda escolar com alimentos contendo amendoim.",
      doencasCronicas: {
        ...base.fichaSaude.doencasCronicas,
        riniteAlergica: true
      },
      deficiencias: {
        ...base.fichaSaude.deficiencias,
        restricaoAtividadeFisica: "nao"
      }
    };
    base.termoImagem = {
      canais: {
        siteSeed: "sim",
        instagramSeed: "sim",
        facebookSeed: "nao",
        youtubeSeed: "nao",
        grupoFamilias: "sim",
        impressoInterno: "sim",
        materialInstitucional: "sim",
        documentacaoPedagogica: "sim",
        outros: "nao",
        outrosTexto: ""
      },
      conteudos: {
        fotosSala: "sim",
        fotosEventos: "sim",
        videosAtividades: "sim",
        videosInstitucionais: "nao",
        trabalhosArtisticos: "sim",
        visitasPasseios: "sim",
        entrevistasDepoimentos: "nao"
      },
      vigencia: "ano_2027",
      eventoEspecifico: ""
    };
    base.termoCivico = {
      nacionalidade: "Brasileira",
      turma: ""
    };
    base.matriculaComum = {
      ...base.matriculaComum,
      autodeclaracaoOrientado: true,
      corRaca: "pardo",
      certidaoTipo: "nascimento",
      certidaoModelo: "novo",
      certidaoMatricula: "084122 01 55 2012 1 00412 145 0291834 22",
      cartorioNome: "1\xBA Of\xEDcio de Registro Civil de Curitiba",
      cartorioMunicipio: "Curitiba",
      cartorioUf: "PR",
      nascimentoMunicipio: "Curitiba",
      nascimentoUf: "PR",
      paisNascimento: "brasil",
      nacionalidade: "brasileira",
      rgNumero: "14.582.910-4",
      rgUf: "PR",
      rgEmissor: "SSP/PR",
      rgDataEmissao: "10/08/2022",
      cpfEstudante: "124.892.319-05",
      cartaoSus: "704 0012 4891 2231",
      vacinacaoComprovacao: "sim",
      localDiferenciado: "nao",
      paisResidencia: "brasil",
      tipoConstrucao: "alvenaria",
      tipoMoradia: "apartamento",
      situacaoMoradia: "proprio",
      geoTipo: "energia",
      geoConcessionariaNumero: "Copel / 48910234",
      servicos: {
        aguaEncanada: true,
        iluminacaoPublica: true,
        energiaEletrica: true,
        esgoto: true,
        coletaLixo: true,
        naoDeclarou: false
      },
      situacaoAnterior: "aprovado",
      transporteJustificativas: {
        acessibilidade: false,
        deficienciaLocomocao: false,
        fatoresRisco: false,
        distancia2km: false,
        obstaculosFisicos: false,
        naoUtiliza: true
      },
      transporteAdaptado: "nao",
      transporteAbdica: "nao",
      matriculaModalidade: "regular",
      matriculaEtapa: "fund_finais",
      codCurso: "1014",
      cienteTratamentoDados: true,
      cienteEmailEscola: true,
      cienteRegimento: true,
      cienteRevogacao: true,
      cienteTermoImagem: true,
      consAtividadesComplementares: "sim",
      consAee: "nao",
      consParceiroEscola: "nao",
      consCarteirinha: "sim"
    };
    base.matriculaExtras = {
      ...base.matriculaExtras,
      formaIngresso: "renovada",
      autorizaIndicadores: "sim",
      moradores: {
        ...base.matriculaExtras.moradores,
        pais: "1",
        maes: "1",
        irmaos: "1"
      },
      itens: {
        ...base.matriculaExtras.itens,
        banheiro: "2",
        televisao: "2",
        geladeira: "1",
        celular: "3",
        maquinaLavar: "1",
        computador: "1",
        automovel: "1"
      },
      rendaFamiliar: "3_a_5",
      acessoInternet: "fibra",
      origemRede: "est_pr",
      origemModalidade: "regular",
      origemEtapa: "fund_finais"
    };
    return base;
  }
  __name(createSampleCadastro, "createSampleCadastro");
  function maskPhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length === 0) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  __name(maskPhone, "maskPhone");
  function maskCpf(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) {
      return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    }
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  }
  __name(maskCpf, "maskCpf");
  function maskCnpj(raw) {
    const d = raw.replace(/\D/g, "").slice(0, 14);
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}.${d.slice(2)}`;
    if (d.length <= 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
    if (d.length <= 12) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8)}`;
    return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
  }
  __name(maskCnpj, "maskCnpj");
  function maskCep(raw) {
    const d = raw.replace(/\D/g, "").slice(0, 8);
    if (d.length <= 5) return d;
    return `${d.slice(0, 5)}-${d.slice(5)}`;
  }
  __name(maskCep, "maskCep");
  function maskDate(raw) {
    const d = raw.replace(/\D/g, "").slice(0, 8);
    if (d.length <= 2) return d;
    if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
  }
  __name(maskDate, "maskDate");
  var NAME_LOWER_PARTICLES = new Set(["da", "das", "de", "del", "di", "do", "dos", "du", "e"]);
  function formatProperName(raw, isFinal = false) {
    if (!raw) return "";
    return raw.replace(
      /(^|[\s\-'(/])([A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]+)/g,
      (match, sep, word, offset) => {
        const lower = word.toLowerCase();
        const endPos = offset + match.length;
        const followedBySpace = endPos < raw.length && /\s/.test(raw[endPos]);
        const isFirstWord = offset === 0;
        if (!isFirstWord && /^\s+$/.test(sep) && NAME_LOWER_PARTICLES.has(lower) && (followedBySpace || isFinal)) {
          return sep + lower;
        }
        return sep + lower.charAt(0).toUpperCase() + lower.slice(1);
      }
    );
  }
  __name(formatProperName, "formatProperName");
  function handleNameInputChange(e, applyValue) {
    const el = e.target;
    const raw = el.value;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = formatProperName(raw, false);
    applyValue(next);
    if (typeof start === "number" && typeof end === "number" && next !== raw && typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(() => {
        try {
          if (document.activeElement === el) {
            el.setSelectionRange(start, end);
          }
        } catch {
        }
      });
    }
  }
  __name(handleNameInputChange, "handleNameInputChange");
  function sanitizeFilename(name) {
    return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 60);
  }
  __name(sanitizeFilename, "sanitizeFilename");

  // src/utils/storage.ts
  var SCHOOL_CACHE_KEY = "seedpr_escola_cache_24h";
  var SCHOOL_CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
  var LEGACY_STORAGE_KEYS = [
    "seedpr_documentos_rascunho_v2",
    "seedpr_documentos_estudantes_v2",
    "seedpr_fichas_saude_v1",
    "seedpr_escola_padroes_v2",
    "seedpr_escola_padroes_v1"
  ];
  function clearLegacyStudentStorage() {
    try {
      for (const key of LEGACY_STORAGE_KEYS) {
        localStorage.removeItem(key);
      }
    } catch {
    }
  }
  __name(clearLegacyStudentStorage, "clearLegacyStudentStorage");
  function loadSchoolDefaults() {
    try {
      const raw = localStorage.getItem(SCHOOL_CACHE_KEY);
      if (!raw) return createEmptySchoolDefaults();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
        localStorage.removeItem(SCHOOL_CACHE_KEY);
        return createEmptySchoolDefaults();
      }
      const baseDefaults = createEmptySchoolDefaults();
      const rawCached = String(parsed.nomeEscola || "").trim();
      const cachedName = rawCached === "Col\xE9gio Estadual C\xEDvico-Militar Greg\xF3rio Szeremeta Ef MP" ? baseDefaults.nomeEscola : rawCached;
      return {
        ...baseDefaults,
        nomeEscola: cachedName || baseDefaults.nomeEscola
      };
    } catch {
      return createEmptySchoolDefaults();
    }
  }
  __name(loadSchoolDefaults, "loadSchoolDefaults");
  function saveSchoolDefaults(defaults) {
    try {
      const nomeEscola = String(defaults?.nomeEscola || "").trim();
      if (!nomeEscola) {
        localStorage.removeItem(SCHOOL_CACHE_KEY);
        return;
      }
      localStorage.setItem(
        SCHOOL_CACHE_KEY,
        JSON.stringify({
          nomeEscola,
          expiresAt: Date.now() + SCHOOL_CACHE_TTL_MS
        })
      );
    } catch {
    }
  }
  __name(saveSchoolDefaults, "saveSchoolDefaults");

  // src/utils/generatePdf.ts
  var import_pdf_lib = __toESM(require_pdf_lib(), 1);
  var import_stamps = __toESM(require_stamps(), 1);
  var templateCache = {};
  function decodeBase64ToBytes(b64) {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  __name(decodeBase64ToBytes, "decodeBase64ToBytes");
  async function loadOriginalPdfBytes(docType) {
    const cached = templateCache[docType];
    if (cached) return cached;
    const embedded = typeof window !== "undefined" ? window.__EMBEDDED_PDFS__?.[docType] : void 0;
    if (embedded) {
      const bytes2 = decodeBase64ToBytes(embedded);
      templateCache[docType] = bytes2;
      return bytes2;
    }
    const meta = DOC_CATALOG[docType];
    const res = await fetch(meta.pdfUrl);
    if (!res.ok) {
      throw new Error(`N\xE3o foi poss\xEDvel carregar o PDF oficial: ${meta.titulo}.`);
    }
    const buffer = await res.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    templateCache[docType] = bytes;
    return bytes;
  }
  __name(loadOriginalPdfBytes, "loadOriginalPdfBytes");
  function wrapTextToLines(text, font, size, maxWidth, maxLines) {
    let fontSize = size;
    const minSize = Math.max(5.2, size - 2.2);
    if (maxLines <= 1) {
      while (fontSize > minSize && font.widthOfTextAtSize(text, fontSize) > maxWidth) {
        fontSize -= 0.35;
      }
      let fitted = text;
      if (font.widthOfTextAtSize(fitted, fontSize) > maxWidth) {
        while (fitted.length > 1 && font.widthOfTextAtSize(fitted + "\u2026", fontSize) > maxWidth) {
          fitted = fitted.slice(0, -1);
        }
        fitted = fitted.trimEnd() + "\u2026";
      }
      return { lines: [fitted], fontSize };
    }
    const buildLines = /* @__PURE__ */ __name((fs) => {
      const words = text.split(/\s+/);
      const lines2 = [];
      let current = "";
      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, fs) <= maxWidth) {
          current = candidate;
        } else {
          if (current) lines2.push(current);
          current = word;
        }
      }
      if (current) lines2.push(current);
      return lines2;
    }, "buildLines");
    let lines = buildLines(fontSize);
    while (lines.length > maxLines && fontSize > minSize) {
      fontSize -= 0.35;
      lines = buildLines(fontSize);
    }
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      let last = lines[maxLines - 1];
      while (last.length > 1 && font.widthOfTextAtSize(last + "\u2026", fontSize) > maxWidth) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = last.trimEnd() + "\u2026";
    }
    return { lines, fontSize };
  }
  __name(wrapTextToLines, "wrapTextToLines");
  function drawStampsOnPage(page, stamps, fontBold) {
    const color = (0, import_pdf_lib.rgb)(0.04, 0.04, 0.06);
    for (const item of stamps) {
      if (item.isMark) {
        const w = fontBold.widthOfTextAtSize(item.text, item.size);
        page.drawText(item.text, {
          x: item.x - w / 2,
          y: item.y,
          size: item.size,
          font: fontBold,
          color
        });
        continue;
      }
      const maxWidth = item.maxWidth ?? 200;
      const maxLines = item.maxLines ?? 1;
      const { lines, fontSize } = wrapTextToLines(
        item.text,
        fontBold,
        item.size,
        maxWidth,
        maxLines
      );
      const lh = item.lineHeight ?? fontSize * 1.18;
      lines.forEach((line, idx) => {
        const lineW = fontBold.widthOfTextAtSize(line, fontSize);
        const drawX = item.align === "center" ? item.x - lineW / 2 : item.x;
        page.drawText(line, {
          x: drawX,
          y: item.y - idx * lh,
          size: fontSize,
          font: fontBold,
          color
        });
      });
    }
  }
  __name(drawStampsOnPage, "drawStampsOnPage");
  async function buildFilledDocumentPdfBytes(docType, cadastro, templateBytes) {
    const bytes = templateBytes ?? await loadOriginalPdfBytes(docType);
    const pdfDoc = await import_pdf_lib.PDFDocument.load(bytes);
    const pages = pdfDoc.getPages();
    const fontBold = await pdfDoc.embedFont(import_pdf_lib.StandardFonts.HelveticaBold);
    const stampsMap = (0, import_stamps.buildDocumentStamps)(docType, cadastro);
    for (const [pageIdxStr, pageStamps] of Object.entries(stampsMap)) {
      const pageIdx = Number(pageIdxStr);
      const page = pages[pageIdx];
      if (page && pageStamps && pageStamps.length > 0) {
        drawStampsOnPage(page, pageStamps, fontBold);
      }
    }
    return pdfDoc.save();
  }
  __name(buildFilledDocumentPdfBytes, "buildFilledDocumentPdfBytes");
  async function generateDocumentPdf(docType, cadastro) {
    const pdfBytes = await buildFilledDocumentPdfBytes(docType, cadastro);
    const meta = DOC_CATALOG[docType];
    const studentSlug = cadastro.comuns.nomeCertidao.trim() ? sanitizeFilename(cadastro.comuns.nomeCertidao.trim()) : "Em_Branco";
    const cgmSlug = cadastro.comuns.cgm.trim() ? `_CGM_${sanitizeFilename(cadastro.comuns.cgm.trim())}` : "";
    const fileName = `${meta.filePrefix}_${studentSlug}${cgmSlug}.pdf`;
    const arrayBuffer = pdfBytes.buffer.slice(
      pdfBytes.byteOffset,
      pdfBytes.byteOffset + pdfBytes.byteLength
    );
    const blob = new Blob([arrayBuffer], { type: "application/pdf" });
    const blobUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = blobUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15e3);
    return fileName;
  }
  __name(generateDocumentPdf, "generateDocumentPdf");

  // Native Vector PDF Preview (100% untouched original PDF + pdf-lib overlay)
  var import_react = __toESM(require_react(), 1);
  var import_stamps2 = __toESM(require_stamps(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var DocumentPreview = /* @__PURE__ */ __name(({
    docType,
    cadastro,
    iframeRef
  }) => {
    const meta = DOC_CATALOG[docType];
    const stampsMap = (0, import_react.useMemo)(
      () => (0, import_stamps2.buildDocumentStamps)(docType, cadastro),
      [docType, cadastro]
    );
    const totalStamps = (0, import_react.useMemo)(
      () => Object.values(stampsMap).reduce((acc, list) => acc + (list ? list.length : 0), 0),
      [stampsMap]
    );
    const [pdfUrl, setPdfUrl] = (0, import_react.useState)(null);
    const [loading, setLoading] = (0, import_react.useState)(true);
    const [errMsg, setErrMsg] = (0, import_react.useState)(null);

    (0, import_react.useEffect)(() => {
      let cancelled = false;
      let createdUrl = null;
      setLoading(true);
      setErrMsg(null);
      buildFilledDocumentPdfBytes(docType, cadastro)
        .then((pdfBytes) => {
          if (cancelled) return;
          const arrayBuffer = pdfBytes.buffer.slice(
            pdfBytes.byteOffset,
            pdfBytes.byteOffset + pdfBytes.byteLength
          );
          const blob = new Blob([arrayBuffer], { type: "application/pdf" });
          createdUrl = URL.createObjectURL(blob);
          setPdfUrl(createdUrl);
          setLoading(false);
        })
        .catch((err) => {
          if (cancelled) return;
          setErrMsg(err instanceof Error ? err.message : "Erro ao montar a prévia do PDF original.");
          setLoading(false);
        });
      return () => {
        cancelled = true;
        if (createdUrl) {
          URL.revokeObjectURL(createdUrl);
        }
      };
    }, [docType, cadastro]);

    if (errMsg) {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "p-6 bg-red-50 border border-red-200 rounded text-xs text-red-800",
        children: errMsg
      });
    }

    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "space-y-2.5",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
              children: [
                "Arquivo PDF original intacto (",
                meta.pageCount,
                meta.pageCount === 1 ? " página" : " páginas",
                ")"
              ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
              className: "font-mono text-slate-500",
              children: [
                totalStamps,
                totalStamps === 1 ? " campo preenchido" : " campos preenchidos"
              ]
            })
          ]
        }),
        loading || !pdfUrl
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "w-full bg-white border border-slate-300 rounded flex items-center justify-center text-xs text-slate-500",
              style: { height: "72vh", minHeight: "580px" },
              children: "Carregando PDF oficial original..."
            })
          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
              ref: iframeRef,
              src: pdfUrl,
              title: meta.titulo,
              className: "w-full bg-white border border-slate-300 rounded shadow-sm",
              style: { height: "72vh", minHeight: "580px" }
            })
      ]
    });
  }, "DocumentPreview");

  // src/components/Etapa1ComunsForm.tsx
  var import_react2 = __toESM(require_react(), 1);
  var import_lucide_react = __toESM(require_lucide_react(), 1);

  // src/components/FormPrimitives.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  function SectionCard({
    title,
    subtitle,
    action,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "bg-white border border-slate-200 rounded-md overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "px-4 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "text-[13.5px] font-semibold text-slate-900 tracking-tight", children: title }),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "text-[12px] text-slate-500 mt-0.5", children: subtitle })
        ] }),
        action && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "shrink-0", children: action })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "p-4 space-y-4", children })
    ] });
  }
  __name(SectionCard, "SectionCard");
  function Field({
    label,
    hint,
    className = "",
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-baseline justify-between gap-2 mb-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("label", { className: "block text-[12px] font-medium text-slate-700", children: label }),
        hint && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "text-[11px] text-slate-400", children: hint })
      ] }),
      children
    ] });
  }
  __name(Field, "Field");
  var INPUT_CLS = "w-full h-9 px-2.5 text-[13px] text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 placeholder:text-slate-400 transition-colors";
  var TEXTAREA_CLS = "w-full p-2.5 text-[13px] text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 placeholder:text-slate-400 transition-colors resize-y";
  function YesNoToggle({
    value,
    onChange,
    compact = false
  }) {
    const btnCls = /* @__PURE__ */ __name((active, kind) => {
      const pad = compact ? "px-2.5 py-1 text-[11.5px]" : "px-3 py-1.5 text-[12px]";
      if (!active) {
        return `${pad} font-medium border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap`;
      }
      return kind === "sim" ? `${pad} font-semibold border border-emerald-700 bg-emerald-700 text-white cursor-pointer whitespace-nowrap` : `${pad} font-semibold border border-slate-800 bg-slate-800 text-white cursor-pointer whitespace-nowrap`;
    }, "btnCls");
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "inline-flex rounded overflow-hidden shrink-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onChange(value === "sim" ? "" : "sim"),
          className: `${btnCls(value === "sim", "sim")} rounded-l border-r-0`,
          children: "Sim"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onChange(value === "nao" ? "" : "nao"),
          className: `${btnCls(value === "nao", "nao")} rounded-r`,
          children: "N\xE3o"
        }
      )
    ] });
  }
  __name(YesNoToggle, "YesNoToggle");
  function CheckRow({
    checked,
    onChange,
    label,
    className = ""
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "label",
      {
        className: `inline-flex items-start gap-2 text-[12.5px] text-slate-700 cursor-pointer select-none ${className}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              type: "checkbox",
              checked,
              onChange: (e) => onChange(e.target.checked),
              className: "mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700 cursor-pointer shrink-0"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "leading-snug", children: label })
        ]
      }
    );
  }
  __name(CheckRow, "CheckRow");
  function RadioOptions({
    value,
    onChange,
    options,
    columns = "grid-cols-2 sm:grid-cols-3"
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `grid ${columns} gap-1.5`, children: options.map((opt) => {
      const active = value === opt.value;
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onChange(active ? "" : opt.value),
          className: `px-2.5 py-1.5 text-left text-[12px] rounded border transition-colors cursor-pointer ${active ? "bg-emerald-50 border-emerald-700 text-emerald-900 font-semibold" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`,
          children: opt.label
        },
        opt.value
      );
    }) });
  }
  __name(RadioOptions, "RadioOptions");

  // src/components/Etapa1ComunsForm.tsx
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  var Etapa1ComunsForm = /* @__PURE__ */ __name(({
    comuns,
    schoolDefaults,
    onChange,
    onSelectNivel,
    onNextStep,
    showValidation = false
  }) => {
    const validation = validateEtapa1(comuns);
    const SERIE_FUND_OPCOES = ["6\xBA", "7\xBA", "8\xBA", "9\xBA"];
    const SERIE_MEDIO_OPCOES = ["1\xAA S\xE9rie", "2\xAA S\xE9rie", "3\xAA S\xE9rie"];
    const TURMA_LETRAS = ["A", "B", "C", "D", "E", "F"];
    const TURNO_OPCOES = [
      { value: "manha", label: "Manh\xE3" },
      { value: "tarde", label: "Tarde" },
      { value: "noite", label: "Noite" },
      { value: "integral", label: "Integral" }
    ];
    const isExtraVinculo = /* @__PURE__ */ __name((tipo) => tipo === "avo_f" || tipo === "avo_m" || tipo === "tia" || tipo === "tio", "isExtraVinculo");
    const [enabledFil3, setEnabledFil3] = (0, import_react2.useState)(
      Boolean(comuns.filiacoes[2] && comuns.filiacoes[2].nome && comuns.filiacoes[2].nome.trim())
    );
    const [enabledFil4, setEnabledFil4] = (0, import_react2.useState)(
      Boolean(comuns.filiacoes[3] && comuns.filiacoes[3].nome && comuns.filiacoes[3].nome.trim())
    );
    const [enabledExtraVinculos, setEnabledExtraVinculos] = (0, import_react2.useState)(() => ({
      2: Boolean(comuns.filiacoes[2] && isExtraVinculo(comuns.filiacoes[2].tipoFiliacao)),
      3: Boolean(comuns.filiacoes[3] && isExtraVinculo(comuns.filiacoes[3].tipoFiliacao))
    }));
    const [expandedFilExtra, setExpandedFilExtra] = (0, import_react2.useState)({});
    const toggleFilOptional = /* @__PURE__ */ __name((idx, enabled) => {
      if (idx === 2) setEnabledFil3(enabled);
      if (idx === 3) setEnabledFil4(enabled);
      if (!enabled) {
        setEnabledExtraVinculos((p) => ({ ...p, [idx]: false }));
        onChange((prev) => {
          const next = [...prev.filiacoes];
          next[idx] = createEmptyFiliacaoComum();
          return {
            ...prev,
            filiacoes: next,
            responsavelFiliacaoIdx: prev.responsavelFiliacaoIdx === idx ? null : prev.responsavelFiliacaoIdx
          };
        });
      }
    }, "toggleFilOptional");
    const mapFiliacaoTipoToResponsavel = /* @__PURE__ */ __name((tipo) => {
      if (tipo === "avo_f" || tipo === "avo_m") return { vinculo: "avos", outro: "" };
      if (tipo === "tia") return { vinculo: "outro", outro: "Tia" };
      if (tipo === "tio") return { vinculo: "outro", outro: "Tio" };
      if (tipo === "mae" || tipo === "pai") return { vinculo: tipo, outro: "" };
      return { vinculo: "", outro: "" };
    }, "mapFiliacaoTipoToResponsavel");
    const setField = /* @__PURE__ */ __name((key, value) => {
      onChange((prev) => ({ ...prev, [key]: value }));
    }, "setField");
    const setResponsavelField = /* @__PURE__ */ __name((key, value) => {
      onChange((prev) => {
        const nextState = { ...prev, [key]: value };
        const linkedIdx = prev.responsavelFiliacaoIdx;
        if (typeof linkedIdx === "number" && prev.filiacoes && prev.filiacoes[linkedIdx] && !prev.filiacoes[linkedIdx].naoDeclarada) {
          const filKeyMap = {
            responsavelNome: "nome",
            responsavelCpf: "cpf",
            responsavelRgCin: "cinRg",
            responsavelNis: "cadunicoNis",
            responsavelEmail: "email",
            responsavelTelefone: "celular",
            responsavelRecado: "recado"
          };
          if (filKeyMap[key]) {
            const nextFils = [...prev.filiacoes];
            nextFils[linkedIdx] = { ...nextFils[linkedIdx], [filKeyMap[key]]: value };
            nextState.filiacoes = nextFils;
          } else if (key === "responsavelVinculo" && (value === "tutor" || value === "proprio")) {
            nextState.responsavelFiliacaoIdx = null;
          }
        }
        return nextState;
      });
    }, "setResponsavelField");
    const selectQuickSerie = /* @__PURE__ */ __name((serieVal, etapa) => {
      const nextSerie = comuns.serie === serieVal ? "" : serieVal;
      setField("serie", nextSerie);
      if (nextSerie && onSelectNivel) {
        onSelectNivel(etapa);
      }
    }, "selectQuickSerie");
    const turnoLabelAtual = TURNO_OPCOES.find((t) => t.value === comuns.turno)?.label || "";
    const resumoTurma = [[comuns.serie, comuns.turma].filter(Boolean).join(" "), turnoLabelAtual].filter(Boolean).join(" \xB7 ");
    const updateFiliacao = /* @__PURE__ */ __name((idx, patch) => {
      onChange((prev) => {
        const next = [...prev.filiacoes];
        const updatedFil = { ...next[idx], ...patch };
        next[idx] = updatedFil;
        const result = { ...prev, filiacoes: next };
        if (prev.responsavelFiliacaoIdx === idx) {
          if (updatedFil.naoDeclarada) {
            result.responsavelFiliacaoIdx = null;
          } else {
            if ("nome" in patch) result.responsavelNome = updatedFil.nome;
            if ("tipoFiliacao" in patch) {
              const mapped = mapFiliacaoTipoToResponsavel(updatedFil.tipoFiliacao);
              result.responsavelVinculo = mapped.vinculo;
              result.responsavelVinculoOutro = mapped.outro;
            }
            if ("cpf" in patch) result.responsavelCpf = updatedFil.cpf;
            if ("cinRg" in patch) result.responsavelRgCin = updatedFil.cinRg;
            if ("cadunicoNis" in patch) result.responsavelNis = updatedFil.cadunicoNis;
            if ("email" in patch) result.responsavelEmail = updatedFil.email;
            if ("celular" in patch) result.responsavelTelefone = updatedFil.celular;
            if ("recado" in patch) result.responsavelRecado = updatedFil.recado;
          }
        }
        return result;
      });
    }, "updateFiliacao");
    const applySchoolDefaults = /* @__PURE__ */ __name(() => {
      onChange((prev) => ({
        ...prev,
        escolaNome: schoolDefaults.nomeEscola || prev.escolaNome,
        escolaInep: schoolDefaults.codigoInep || prev.escolaInep,
        escolaNre: schoolDefaults.nre || prev.escolaNre,
        escolaEndereco: schoolDefaults.endereco || prev.escolaEndereco,
        escolaNumero: schoolDefaults.numero || prev.escolaNumero,
        escolaBairro: schoolDefaults.bairro || prev.escolaBairro,
        escolaMunicipio: schoolDefaults.municipio || prev.escolaMunicipio,
        escolaTelefone: schoolDefaults.telefone || prev.escolaTelefone,
        escolaEmail: schoolDefaults.emailInstitucional || prev.escolaEmail,
        localCidade: schoolDefaults.municipio || prev.localCidade
      }));
    }, "applySchoolDefaults");
    const toggleFiliacaoAsResponsavel = /* @__PURE__ */ __name((idx, checked) => {
      onChange((prev) => {
        if (!checked) {
          return {
            ...prev,
            responsavelFiliacaoIdx: prev.responsavelFiliacaoIdx === idx ? null : prev.responsavelFiliacaoIdx
          };
        }
        const f = prev.filiacoes[idx];
        if (!f || f.naoDeclarada) return prev;
        const mapped = mapFiliacaoTipoToResponsavel(f.tipoFiliacao);
        return {
          ...prev,
          responsavelFiliacaoIdx: idx,
          responsavelNome: f.nome || "",
          responsavelVinculo: mapped.vinculo,
          responsavelVinculoOutro: mapped.outro,
          responsavelCpf: f.cpf || "",
          responsavelRgCin: f.cinRg || "",
          responsavelNis: f.cadunicoNis || "",
          responsavelEmail: f.email || "",
          responsavelTelefone: f.celular || "",
          responsavelRecado: f.recado || ""
        };
      });
    }, "toggleFiliacaoAsResponsavel");
    const renderFiliacaoBlock = /* @__PURE__ */ __name((idx) => {
      const fil = comuns.filiacoes[idx];
      const isExtraOpen = Boolean(expandedFilExtra[idx]);
      const isFirst = idx === 0;
      const isFil34 = idx >= 2;
      const isResponsavel = comuns.responsavelFiliacaoIdx === idx && !fil.naoDeclarada;
      const showExtraVinculos = isFil34 && (Boolean(enabledExtraVinculos[idx]) || isExtraVinculo(fil.tipoFiliacao));
      const baseTipoOptions = [
        { value: "mae", label: "M\xE3e" },
        { value: "pai", label: "Pai" }
      ];
      const extraTipoOptions = [
        { value: "avo_f", label: "Av\xF3" },
        { value: "avo_m", label: "Av\xF4" },
        { value: "tia", label: "Tia" },
        { value: "tio", label: "Tio" }
      ];
      const tipoOptions = showExtraVinculos ? [...baseTipoOptions, ...extraTipoOptions] : baseTipoOptions;
      const hasName = Boolean(fil.nome && fil.nome.trim().length > 0);
      const hasTipo = tipoOptions.some((o) => o.value === fil.tipoFiliacao);
      const showNameError = showValidation && isFirst && validation.missingFiliacao;
      const showTipoError = showValidation && !fil.naoDeclarada && (
        (hasName && !hasTipo) || (isFirst && validation.missingFiliacao && !hasTipo)
      );
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "div",
        {
          id: isFirst ? "campo-filiacao-1-bloco" : void 0,
          className: `border rounded-md p-3.5 space-y-3 ${isResponsavel ? "border-emerald-300 bg-emerald-50" : "border-slate-200 bg-slate-50/40"}`,
          style: showNameError || showTipoError ? { borderColor: "#dc2626" } : void 0,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "text-[12.5px] font-semibold text-slate-800 flex items-center gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                  "Filia\xE7\xE3o ",
                  idx + 1
                ] }),
                isFirst && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[11px] font-semibold text-red-700", children: "(obrigat\xF3ria *)" }),
                isFil34 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[11px] font-normal text-slate-500", children: "(opcional)" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem 1rem" }, children: [
                !fil.naoDeclarada && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `px-2.5 py-1 rounded border ${isResponsavel ? "bg-emerald-100 border-emerald-300" : "bg-white border-slate-200"}`, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  CheckRow,
                  {
                    checked: isResponsavel,
                    onChange: (checked) => toggleFiliacaoAsResponsavel(idx, checked),
                    label: "\xC9 o(a) respons\xE1vel legal"
                  }
                ) }),
                !isFirst ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  CheckRow,
                  {
                    checked: fil.naoDeclarada,
                    onChange: (checked) => updateFiliacao(idx, { naoDeclarada: checked }),
                    label: "Filia\xE7\xE3o n\xE3o declarada / n\xE3o consta na Certid\xE3o"
                  }
                ) : fil.naoDeclarada ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", {
                  type: "button",
                  onClick: () => updateFiliacao(0, { naoDeclarada: false }),
                  className: "text-xs font-semibold text-emerald-800 hover:text-emerald-950 cursor-pointer",
                  children: "Habilitar preenchimento da Filia\xE7\xE3o 1"
                }) : null
              ] })
            ] }),
            !fil.naoDeclarada && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              isFil34 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "bg-white border border-slate-200 rounded px-2.5 py-1.5", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: showExtraVinculos,
                  onChange: (checked) => {
                    setEnabledExtraVinculos((p) => ({ ...p, [idx]: checked }));
                    if (!checked && isExtraVinculo(fil.tipoFiliacao)) {
                      updateFiliacao(idx, { tipoFiliacao: "" });
                    }
                  },
                  label: "Habilitar v\xEDnculos espec\xEDficos (Av\xF3, Av\xF4, Tia ou Tio)"
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Field, {
                  label: showExtraVinculos
                    ? (hasName ? "V\xEDnculo *" : "V\xEDnculo")
                    : (isFirst || hasName ? "V\xEDnculo (M\xE3e ou Pai) *" : "V\xEDnculo (M\xE3e ou Pai)"),
                  className: showExtraVinculos ? "sm:col-span-4" : "sm:col-span-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", {
                      id: isFirst ? "campo-filiacao-1-tipo" : void 0,
                      className: showExtraVinculos ? void 0 : "grid grid-cols-2 gap-1.5",
                      style: showExtraVinculos ? { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.375rem" } : void 0,
                      children: tipoOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateFiliacao(idx, { tipoFiliacao: opt.value }),
                          className: `${showExtraVinculos ? "h-8" : "h-9"} text-xs font-semibold rounded border transition-colors cursor-pointer ${fil.tipoFiliacao === opt.value ? "bg-emerald-700 text-white border-emerald-700" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"}`,
                          style: showTipoError && fil.tipoFiliacao !== opt.value ? { borderColor: "#dc2626" } : void 0,
                          children: opt.label
                        },
                        opt.value
                      ))
                    }),
                    showTipoError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                      className: "text-[11px] font-medium text-red-700",
                      children: showExtraVinculos ? "Selecione M\xE3e, Pai, Av\xF3, Av\xF4, Tia ou Tio." : "Selecione M\xE3e ou Pai."
                    })
                  ]
                }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Field, {
                  label: isFirst ? "Nome completo *" : "Nome completo",
                  className: showExtraVinculos ? "sm:col-span-4" : "sm:col-span-5",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        id: isFirst ? "campo-filiacao-1-nome" : void 0,
                        type: "text",
                        required: isFirst,
                        className: INPUT_CLS,
                        style: showNameError ? { borderColor: "#dc2626", backgroundColor: "#fef2f2" } : void 0,
                        value: fil.nome,
                        onChange: (e) => handleNameInputChange(e, (val) => updateFiliacao(idx, { nome: val })),
                        onBlur: (e) => updateFiliacao(idx, { nome: formatProperName(e.target.value, true) }),
                        placeholder: showExtraVinculos ? "Nome completo (m\xE3e, pai, av\xF3, av\xF4, tia ou tio)" : "Nome completo da m\xE3e ou do pai"
                      }
                    ),
                    showNameError && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                      className: "text-[11px] font-medium text-red-700",
                      children: "Obrigat\xF3rio informar pelo menos uma filia\xE7\xE3o."
                    })
                  ]
                }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "E-mail pessoal", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "email",
                    className: INPUT_CLS,
                    value: fil.email,
                    onChange: (e) => updateFiliacao(idx, { email: e.target.value }),
                    placeholder: "email@exemplo.com"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Celular / WhatsApp", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: fil.celular,
                    onChange: (e) => updateFiliacao(idx, { celular: maskPhone(e.target.value) }),
                    placeholder: "(41) 99999-9999"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone comercial", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: fil.comercial,
                    onChange: (e) => updateFiliacao(idx, { comercial: maskPhone(e.target.value) }),
                    placeholder: "(41) 3333-3333"
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone para recado", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: fil.recado,
                    onChange: (e) => updateFiliacao(idx, { recado: maskPhone(e.target.value) }),
                    placeholder: "(41) 99999-9999"
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "pt-1 border-t border-slate-200/80", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setExpandedFilExtra((p) => ({ ...p, [idx]: !p[idx] })),
                    className: "inline-flex items-center gap-1.5 text-[12px] font-medium text-emerald-800 hover:text-emerald-900 cursor-pointer",
                    children: [
                      isExtraOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ChevronDown, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ChevronRight, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                        "Dados adicionais da Filia\xE7\xE3o ",
                        idx + 1,
                        " (para Requerimento de Matr\xEDcula)"
                      ] })
                    ]
                  }
                ),
                isExtraOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mt-3 space-y-3", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "N\xBA CIN / RG", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        type: "text",
                        className: INPUT_CLS,
                        value: fil.cinRg,
                        onChange: (e) => updateFiliacao(idx, { cinRg: e.target.value })
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "N\xBA CPF", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        type: "text",
                        className: INPUT_CLS,
                        value: fil.cpf,
                        onChange: (e) => updateFiliacao(idx, { cpf: maskCpf(e.target.value) }),
                        placeholder: "000.000.000-00"
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "N\xBA Cad\xFAnico / NIS", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        type: "text",
                        className: INPUT_CLS,
                        value: fil.cadunicoNis,
                        onChange: (e) => updateFiliacao(idx, { cadunicoNis: e.target.value })
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Ramal (comercial)", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        type: "text",
                        className: INPUT_CLS,
                        value: fil.ramal,
                        onChange: (e) => updateFiliacao(idx, { ramal: e.target.value })
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Profiss\xE3o", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "input",
                      {
                        type: "text",
                        className: INPUT_CLS,
                        disabled: fil.profissaoNaoDeclarada,
                        value: fil.profissaoNaoDeclarada ? "" : fil.profissao,
                        onChange: (e) => handleNameInputChange(e, (val) => updateFiliacao(idx, { profissao: val })),
                        onBlur: (e) => updateFiliacao(idx, { profissao: formatProperName(e.target.value, true) })
                      }
                    ) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "sm:col-span-3 flex items-end pb-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      CheckRow,
                      {
                        checked: fil.profissaoNaoDeclarada,
                        onChange: (checked) => updateFiliacao(idx, {
                          profissaoNaoDeclarada: checked,
                          profissao: checked ? "" : fil.profissao
                        }),
                        label: "N\xE3o declarado"
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-col gap-2 pt-1", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      CheckRow,
                      {
                        checked: fil.autorizaMensagensSeed,
                        onChange: (checked) => updateFiliacao(idx, { autorizaMensagensSeed: checked }),
                        label: "Autoriza a SEED a enviar mensagens por WhatsApp e e-mails de divulga\xE7\xF5es, a\xE7\xF5es e programas."
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      CheckRow,
                      {
                        checked: fil.autorizaAreaAluno,
                        onChange: (checked) => updateFiliacao(idx, { autorizaAreaAluno: checked }),
                        label: "Est\xE1 autorizado pelo respons\xE1vel legal a acessar a \xC1rea do Aluno e Aplicativos SEED."
                      }
                    )
                  ] })
                ] })
              ] })
            ] })
          ]
        },
        idx
      );
    }, "renderFiliacaoBlock");
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bg-emerald-50/70 border border-emerald-200 rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[13px] font-semibold text-emerald-950", children: "Etapa 1 de 4 \u2014 Dados Comuns do Estudante, Escola e Respons\xE1vel" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-[12px] text-emerald-900/80 mt-0.5", children: "Preencha uma \xFAnica vez. Todos os dados abaixo s\xE3o reaproveitados automaticamente na Ficha de Sa\xFAde, Termo de Uso de Imagem, Renova\xE7\xE3o e Requerimento de Matr\xEDcula." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            onClick: onNextStep,
            className: "inline-flex items-center gap-1.5 h-9 px-3.5 bg-emerald-700 hover:bg-emerald-800 text-white text-[12.5px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Ir para Etapa 2: Escolher Documento" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ArrowRight, { className: "w-4 h-4" })
            ]
          }
        )
      ] }),
      showValidation && !validation.valid && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
        className: "bg-red-50 border border-red-200 rounded-md px-4 py-3 text-xs text-red-800 space-y-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", {
            className: "font-semibold text-red-900",
            children: "Preencha os campos obrigat\xF3rios abaixo para avan\xE7ar:"
          }),
          validation.errors.map((err, eIdx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
            children: ["\u2022 ", err]
          }, eIdx))
        ]
      }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        SectionCard,
        {
          title: "1. Institui\xE7\xE3o de Ensino, Local e Data",
          subtitle: "Usado no cabe\xE7alho dos Requerimentos, Termo de Imagem e Autoriza\xE7\xE3o da Ficha de Sa\xFAde.",
          action: schoolDefaults.nomeEscola ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              onClick: applySchoolDefaults,
              className: "inline-flex items-center gap-1.5 h-8 px-2.5 text-[12px] font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded transition-colors cursor-pointer whitespace-nowrap",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Building2, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Aplicar Padr\xF5es da Escola" })
              ]
            }
          ) : void 0,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Nome da Institui\xE7\xE3o de Ensino / Col\xE9gio", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaNome,
                onChange: (e) => setField("escolaNome", e.target.value),
                placeholder: "Ex.: Col\xE9gio Estadual Paran\xE1"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "C\xF3digo INEP da Escola", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.escolaInep,
                onChange: (e) => setField("escolaInep", e.target.value),
                placeholder: "41000000"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "NRE (N\xFAcleo Regional)", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaNre,
                onChange: (e) => setField("escolaNre", e.target.value),
                placeholder: "Ex.: NRE Curitiba"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Endere\xE7o da Escola (Rua/Av.)", hint: "Termo de Imagem", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaEndereco,
                onChange: (e) => handleNameInputChange(e, (val) => setField("escolaEndereco", val)),
                onBlur: (e) => setField("escolaEndereco", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "N\xBA", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaNumero,
                onChange: (e) => setField("escolaNumero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Bairro", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaBairro,
                onChange: (e) => handleNameInputChange(e, (val) => setField("escolaBairro", val)),
                onBlur: (e) => setField("escolaBairro", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Munic\xEDpio da Escola", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaMunicipio,
                onChange: (e) => handleNameInputChange(e, (val) => setField("escolaMunicipio", val)),
                onBlur: (e) => setField("escolaMunicipio", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone da Escola", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.escolaTelefone,
                onChange: (e) => setField("escolaTelefone", maskPhone(e.target.value)),
                placeholder: "(41) 3333-3333"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "E-mail institucional da Escola", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "email",
                className: INPUT_CLS,
                value: comuns.escolaEmail,
                onChange: (e) => setField("escolaEmail", e.target.value),
                placeholder: "escola@escola.pr.gov.br"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Cidade (Local e data)", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.localCidade,
                onChange: (e) => handleNameInputChange(e, (val) => setField("localCidade", val)),
                onBlur: (e) => setField("localCidade", formatProperName(e.target.value, true)),
                placeholder: "Ex.: Reserva"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Data do documento", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.dataDocumento,
                onChange: (e) => setField("dataDocumento", maskDate(e.target.value)),
                placeholder: "DD/MM/AAAA"
              }
            ) })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        SectionCard,
        {
          title: "2. Dados Gerais do(a) Estudante",
          subtitle: "Compartilhados em todos os 5 documentos oficiais.",
          action: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.User, { className: "w-4 h-4 text-slate-400" }),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(Field, { label: "Nome civil completo (conforme Certid\xE3o) *", className: "sm:col-span-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "input",
                {
                  id: "campo-nome-estudante",
                  type: "text",
                  required: true,
                  className: INPUT_CLS,
                  style: showValidation && validation.missingNome ? { borderColor: "#dc2626", backgroundColor: "#fef2f2" } : void 0,
                  value: comuns.nomeCertidao,
                  onChange: (e) => handleNameInputChange(e, (val) => setField("nomeCertidao", val)),
                  onBlur: (e) => setField("nomeCertidao", formatProperName(e.target.value, true)),
                  placeholder: "Nome Completo do Estudante"
                }
              ),
              showValidation && validation.missingNome && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                className: "text-[11px] font-medium text-red-700",
                children: "Obrigat\xF3rio informar o nome completo do(a) estudante."
              })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "CGM", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.cgm,
                onChange: (e) => setField("cgm", e.target.value),
                placeholder: "000000000"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "C\xF3d. INEP", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.codInep,
                onChange: (e) => setField("codInep", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Nome social (se houver)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.nomeSocial,
                onChange: (e) => handleNameInputChange(e, (val) => setField("nomeSocial", val)),
                onBlur: (e) => setField("nomeSocial", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Data de Nascimento", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.dataNascimento,
                onChange: (e) => setField("dataNascimento", maskDate(e.target.value)),
                placeholder: "DD/MM/AAAA"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Sexo", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.375rem" }, children: [
              { value: "feminino", label: "Feminino" },
              { value: "masculino", label: "Masculino" }
            ].map((opt) => {
              const active = comuns.sexo === opt.value;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setField("sexo", active ? "" : opt.value),
                  className: `h-9 px-2 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 font-medium"}`,
                  children: opt.label
                },
                opt.value
              );
            }) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sm:col-span-12 bg-slate-50 border border-slate-200 rounded p-3 space-y-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-xs font-semibold text-slate-800", children: "Sele\xE7\xE3o R\xE1pida: S\xE9rie / Ano, Turma e Turno" }),
                resumoTurma ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "px-2 py-0.5 text-[11.5px] font-semibold bg-emerald-50 text-emerald-900 border border-emerald-200 rounded font-mono", children: [
                  "Turma: ",
                  resumoTurma
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[11px] text-slate-500", children: "Clique nos bot\xF5es ou digite abaixo" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.75rem" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Ensino Fundamental" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: SERIE_FUND_OPCOES.map((s) => {
                    const active = comuns.serie === s;
                    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => selectQuickSerie(s, "fund_finais"),
                        className: `h-8 px-3 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 font-medium"}`,
                        children: s
                      },
                      s
                    );
                  }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Ensino M\xE9dio" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: SERIE_MEDIO_OPCOES.map((s) => {
                    const active = comuns.serie === s;
                    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => selectQuickSerie(s, "medio_regular"),
                        className: `h-8 px-3 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 font-medium"}`,
                        children: s
                      },
                      s
                    );
                  }) })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.75rem" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Sigla da Turma" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: TURMA_LETRAS.map((letra) => {
                    const active = comuns.turma.trim().toUpperCase() === letra;
                    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setField("turma", active ? "" : letra),
                        className: `h-8 px-3 text-xs font-mono rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 font-medium"}`,
                        children: letra
                      },
                      letra
                    );
                  }) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Turno" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: TURNO_OPCOES.map((opt) => {
                    const active = comuns.turno === opt.value;
                    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      "button",
                      {
                        type: "button",
                        onClick: () => setField("turno", active ? "" : opt.value),
                        className: `h-8 px-2.5 text-xs rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100 font-medium"}`,
                        children: opt.label
                      },
                      opt.value
                    );
                  }) })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-200/80", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "S\xE9rie / Ano / M\xF3dulo (edit\xE1vel)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: comuns.serie,
                    onChange: (e) => setField("serie", e.target.value),
                    placeholder: "Ex.: 6\xBA, 9\xBA, 1\xAA S\xE9rie, EJA..."
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Turma (edit\xE1vel)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: comuns.turma,
                    onChange: (e) => {
                      const raw = e.target.value;
                      setField("turma", raw.length === 1 ? raw.toUpperCase() : raw);
                    },
                    placeholder: "Ex.: A, B, C, G..."
                  }
                ) })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Estado Civil", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "select",
              {
                className: INPUT_CLS,
                value: comuns.estadoCivil,
                onChange: (e) => setField("estadoCivil", e.target.value),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: "N\xE3o informado" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "solteiro", children: "Solteiro(a)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "casado", children: "Casado(a)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "divorciado", children: "Divorciado(a)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "viuvo", children: "Vi\xFAvo(a)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "outro", children: "Outro" })
                ]
              }
            ) }),
            comuns.estadoCivil === "outro" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Especifique estado civil", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.estadoCivilOutro,
                onChange: (e) => setField("estadoCivilOutro", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "E-mail pessoal do estudante", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "email",
                className: INPUT_CLS,
                value: comuns.emailPessoal,
                onChange: (e) => setField("emailPessoal", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "E-mail institucional (@escola)", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "email",
                className: INPUT_CLS,
                value: comuns.emailInstitucional,
                onChange: (e) => setField("emailInstitucional", e.target.value),
                placeholder: "nome.sobrenome@escola.pr.gov.br"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone do estudante", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.telefone,
                onChange: (e) => setField("telefone", maskPhone(e.target.value)),
                placeholder: "(41) 99999-9999"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sm:col-span-12 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[12.5px] font-medium text-slate-700", children: "Possui irm\xE3o g\xEAmeo?" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  YesNoToggle,
                  {
                    compact: true,
                    value: comuns.irmaoGemeo,
                    onChange: (v) => setField("irmaoGemeo", v)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex flex-wrap items-center gap-5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  CheckRow,
                  {
                    checked: comuns.bolsaFamilia,
                    onChange: (v) => setField("bolsaFamilia", v),
                    label: "Benefici\xE1rio do Prog. Bolsa Fam\xEDlia"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                  CheckRow,
                  {
                    checked: comuns.peDeMeia,
                    onChange: (v) => setField("peDeMeia", v),
                    label: "Eleg\xEDvel P\xE9-de-Meia"
                  }
                )
              ] })
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        SectionCard,
        {
          title: "3. Endere\xE7o Residencial do Estudante",
          subtitle: "Usado no Termo de Uso de Imagem, Renova\xE7\xE3o e Requerimento de Matr\xEDcula.",
          action: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.MapPin, { className: "w-4 h-4 text-slate-400" }),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Rua / Avenida / Travessa", className: "sm:col-span-7", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.rua,
                onChange: (e) => handleNameInputChange(e, (val) => setField("rua", val)),
                onBlur: (e) => setField("rua", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "N\xBA", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.numero,
                onChange: (e) => setField("numero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Complemento", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.complemento,
                onChange: (e) => setField("complemento", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Bairro", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.bairro,
                onChange: (e) => handleNameInputChange(e, (val) => setField("bairro", val)),
                onBlur: (e) => setField("bairro", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "CEP", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.cep,
                onChange: (e) => setField("cep", maskCep(e.target.value)),
                placeholder: "00000-000"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Munic\xEDpio", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.municipio,
                onChange: (e) => handleNameInputChange(e, (val) => setField("municipio", val)),
                onBlur: (e) => setField("municipio", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "UF", className: "sm:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comuns.uf,
                onChange: (e) => setField("uf", e.target.value.toUpperCase()),
                placeholder: "PR"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Zona", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.25rem" }, children: [
              { value: "urbana", label: "Urbana" },
              { value: "rural", label: "Rural" }
            ].map((opt) => {
              const active = comuns.zona === opt.value;
              return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setField("zona", active ? "" : opt.value),
                  className: `h-9 px-1.5 text-[11.5px] rounded border transition-colors cursor-pointer whitespace-nowrap ${active ? "bg-emerald-700 text-white border-emerald-700 font-semibold" : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 font-medium"}`,
                  children: opt.label
                },
                opt.value
              );
            }) }) })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        SectionCard,
        {
          title: "4. Filia\xE7\xF5es (1 a 4)",
          subtitle: "Marque \"\xC9 o(a) respons\xE1vel legal\" em uma filia\xE7\xE3o para preencher automaticamente a se\xE7\xE3o 5.",
          action: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Users, { className: "w-4 h-4 text-slate-400" }),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "space-y-3", children: [
            renderFiliacaoBlock(0),
            renderFiliacaoBlock(1),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2.5", style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem 1.25rem" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-[12px] font-semibold text-slate-600", children: "Filia\xE7\xF5es adicionais (desabilitadas por padr\xE3o):" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: enabledFil3,
                  onChange: (checked) => toggleFilOptional(2, checked),
                  label: "Habilitar Filia\xE7\xE3o 3"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: enabledFil4,
                  onChange: (checked) => toggleFilOptional(3, checked),
                  label: "Habilitar Filia\xE7\xE3o 4"
                }
              )
            ] }),
            enabledFil3 && renderFiliacaoBlock(2),
            enabledFil4 && renderFiliacaoBlock(3)
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        SectionCard,
        {
          title: "5. Respons\xE1vel Legal pelo Estudante",
          subtitle: "Preenchido automaticamente na assinatura da Ficha de Sa\xFAde, Termo de Imagem, Termo C\xEDvico e Requerimentos.",
          action: typeof comuns.responsavelFiliacaoIdx === "number" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              onClick: () => toggleFiliacaoAsResponsavel(comuns.responsavelFiliacaoIdx, false),
              className: "inline-flex items-center gap-1.5 h-8 px-2.5 text-[12px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap",
              children: "Desvincular (outro respons\xE1vel)"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: [
            comuns.filiacoes[0] && comuns.filiacoes[0].nome && !comuns.filiacoes[0].naoDeclarada && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => toggleFiliacaoAsResponsavel(0, true),
                className: "inline-flex items-center gap-1 h-8 px-2.5 text-[12px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Copy, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Usar Filia\xE7\xE3o 1" })
                ]
              }
            ),
            comuns.filiacoes[1] && comuns.filiacoes[1].nome && !comuns.filiacoes[1].naoDeclarada && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => toggleFiliacaoAsResponsavel(1, true),
                className: "inline-flex items-center gap-1 h-8 px-2.5 text-[12px] font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.Copy, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Usar Filia\xE7\xE3o 2" })
                ]
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            typeof comuns.responsavelFiliacaoIdx === "number" && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sm:col-span-12 px-3 py-2 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-900", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("strong", { children: [
                "Sincronizado com a Filia\xE7\xE3o ",
                comuns.responsavelFiliacaoIdx + 1,
                ":"
              ] }),
              " os dados preenchidos acima j\xE1 foram puxados automaticamente. Voc\xEA pode completar CPF, RG/CIN ou NIS aqui e eles tamb\xE9m ser\xE3o atualizados na Filia\xE7\xE3o ",
              comuns.responsavelFiliacaoIdx + 1,
              "."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Nome completo do Respons\xE1vel Legal", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelNome,
                onChange: (e) => handleNameInputChange(e, (val) => setResponsavelField("responsavelNome", val)),
                onBlur: (e) => setResponsavelField("responsavelNome", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "V\xEDnculo com o estudante", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
              "select",
              {
                className: INPUT_CLS,
                value: comuns.responsavelVinculo,
                onChange: (e) => setResponsavelField(
                  "responsavelVinculo",
                  e.target.value
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "", children: "N\xE3o selecionado" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "mae", children: "M\xE3e" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "pai", children: "Pai" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "tutor", children: "Tutor legal" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "avos", children: "Av\xF3s" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "proprio", children: "O pr\xF3prio aluno" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: "outro", children: "Outro" })
                ]
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "CPF do Respons\xE1vel", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comuns.responsavelCpf,
                onChange: (e) => setResponsavelField("responsavelCpf", maskCpf(e.target.value)),
                placeholder: "000.000.000-00"
              }
            ) }),
            comuns.responsavelVinculo === "outro" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Especifique v\xEDnculo", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelVinculoOutro,
                onChange: (e) => handleNameInputChange(e, (val) => setResponsavelField("responsavelVinculoOutro", val)),
                onBlur: (e) => setResponsavelField("responsavelVinculoOutro", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "RG / CIN", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelRgCin,
                onChange: (e) => setResponsavelField("responsavelRgCin", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "NIS", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelNis,
                onChange: (e) => setResponsavelField("responsavelNis", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "E-mail pessoal", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "email",
                className: INPUT_CLS,
                value: comuns.responsavelEmail,
                onChange: (e) => setResponsavelField("responsavelEmail", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone principal", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelTelefone,
                onChange: (e) => setResponsavelField("responsavelTelefone", maskPhone(e.target.value)),
                placeholder: "(41) 99999-9999"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Field, { label: "Telefone para recados", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comuns.responsavelRecado,
                onChange: (e) => setResponsavelField("responsavelRecado", maskPhone(e.target.value)),
                placeholder: "(41) 99999-9999"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "sm:col-span-12 space-y-2 pt-2 border-t border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "text-[11.5px] font-semibold text-slate-500 uppercase tracking-wide", children: "Declara\xE7\xF5es de guarda (usadas nos Requerimentos de Matr\xEDcula/Renova\xE7\xE3o)" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: comuns.guardaUnilateral,
                  onChange: (v) => setField("guardaUnilateral", v),
                  label: "O respons\xE1vel possui guarda unilateral do estudante (mediante apresenta\xE7\xE3o de documento oficial)."
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: comuns.paiMaeAutorizado,
                  onChange: (v) => setField("paiMaeAutorizado", v),
                  label: "Pai ou M\xE3e citado na certid\xE3o de nascimento est\xE1 autorizado a represent\xE1-lo perante a escola."
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                CheckRow,
                {
                  checked: comuns.processoGuarda,
                  onChange: (v) => setField("processoGuarda", v),
                  label: "Processo de guarda judicial (mediante apresenta\xE7\xE3o de documento oficial)."
                }
              )
            ] })
          ] })
        }
      ),
      showValidation && !validation.valid && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
        className: "bg-red-50 border border-red-200 rounded-md px-4 py-3 text-xs text-red-800 space-y-1",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", {
            className: "font-semibold text-red-900",
            children: "Campos obrigat\xF3rios pendentes na Etapa 1:"
          }),
          validation.errors.map((err, eIdx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
            children: ["\u2022 ", err]
          }, eIdx))
        ]
      }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "button",
        {
          type: "button",
          onClick: onNextStep,
          className: "inline-flex items-center gap-2 h-10 px-5 bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-semibold rounded transition-colors cursor-pointer",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Avan\xE7ar para Etapa 2: Escolher Documento" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react.ArrowRight, { className: "w-4 h-4" })
          ]
        }
      ) })
    ] });
  }, "Etapa1ComunsForm");

  // src/components/forms/FichaSaudeSpecForm.tsx
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var FichaSaudeSpecForm = /* @__PURE__ */ __name(({ data, comuns, onChange, onNotify }) => {
    const setF = /* @__PURE__ */ __name((k, v) => onChange((p) => ({ ...p, [k]: v })), "setF");
    const setDc = /* @__PURE__ */ __name((k, v) => onChange((p) => ({
      ...p,
      doencasCronicas: { ...p.doencasCronicas, [k]: v }
    })), "setDc");
    const setDef = /* @__PURE__ */ __name((k, v) => onChange((p) => ({
      ...p,
      deficiencias: { ...p.deficiencias, [k]: v }
    })), "setDef");
    const copyResponsavelEmergencia = /* @__PURE__ */ __name(() => {
      if (!comuns) return;
      const vinculoLabels = { mae: "M\xE3e", pai: "Pai", tutor: "Tutor(a)", avos: "Av\xF3/Av\xF4", proprio: "Pr\xF3prio aluno" };
      const vinc = comuns.responsavelVinculo === "outro" ? comuns.responsavelVinculoOutro : vinculoLabels[comuns.responsavelVinculo] || "";
      const nomeComVinc = [comuns.responsavelNome.trim(), vinc ? `(${vinc})` : ""].filter(Boolean).join(" ");
      onChange((p) => ({
        ...p,
        emergencia: {
          ...p.emergencia,
          nome: nomeComVinc || p.emergencia.nome,
          celular: comuns.responsavelTelefone || p.emergencia.celular,
          recado: comuns.responsavelRecado || p.emergencia.recado
        }
      }));
      if (onNotify) onNotify("Contato do respons\xE1vel copiado para emerg\xEAncia.");
    }, "copyResponsavelEmergencia");
    const applyHealthyDefaults = /* @__PURE__ */ __name(() => {
      onChange((p) => ({
        ...p,
        possuiPlanoSaude: "nao",
        planoSaudeQual: "",
        planoSaudeContatoCarteira: "",
        medicamentoContinuo: "nao",
        medicamentoQuais: "",
        autorizaMinistrarMedicamento: "",
        vacinacaoEmDia: "sim",
        esquemaVacinalAtualizado: "sim",
        realizouCirurgias: "nao",
        cirurgiasQuais: "",
        alergico: "nao",
        alergiaAlimentos: false,
        alergiaAlimentosQuais: "",
        alergiaMedicamentos: false,
        alergiaMedicamentosQuais: "",
        alergiaOutras: false,
        alergiaOutrasQuais: "",
        deficiencias: {
          ...p.deficiencias,
          restricaoAtividadeFisica: "nao",
          restricaoTipo: ""
        }
      }));
      if (onNotify) onNotify("Padr\xE3o sem intercorr\xEAncias aplicado na Ficha de Sa\xFAde.");
    }, "applyHealthyDefaults");
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        SectionCard,
        {
          title: "Contato na Aus\xEAncia dos Respons\xE1veis",
          subtitle: "Pessoa autorizada para contato de emerg\xEAncia.",
          action: comuns && comuns.responsavelNome && comuns.responsavelNome.trim() ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: copyResponsavelEmergencia,
              className: "h-7 px-2.5 text-[11.5px] font-medium bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-100 cursor-pointer whitespace-nowrap",
              children: "Copiar do Respons\xE1vel"
            }
          ) : void 0,
          children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Nome completo / Parentesco", className: "sm:col-span-12", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.emergencia.nome,
                onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({
                  ...p,
                  emergencia: { ...p.emergencia, nome: val }
                }))),
                onBlur: (e) => onChange((p) => ({
                  ...p,
                  emergencia: { ...p.emergencia, nome: formatProperName(e.target.value, true) }
                })),
                placeholder: "Ex.: Maria Souza (Av\xF3 Materna)"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Celular", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.emergencia.celular,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  emergencia: { ...p.emergencia, celular: maskPhone(e.target.value) }
                }))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Comercial", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.emergencia.comercial,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  emergencia: { ...p.emergencia, comercial: maskPhone(e.target.value) }
                }))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Recado", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.emergencia.recado,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  emergencia: { ...p.emergencia, recado: maskPhone(e.target.value) }
                }))
              }
            ) })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        SectionCard,
        {
          title: "Hist\xF3rico de Sa\xFAde do(a) Estudante",
          subtitle: "Quando uma pergunta for marcada como N\xE3o, os campos dependentes permanecem em branco no PDF.",
          action: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              onClick: applyHealthyDefaults,
              className: "h-7 px-2.5 text-[11.5px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
              children: "Padr\xE3o (Sem intercorr\xEAncias)"
            }
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3 pb-3 border-b border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] font-medium text-slate-800", children: "Possui conv\xEAnio / plano de sa\xFAde?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    value: data.possuiPlanoSaude,
                    onChange: (v) => onChange((p) => ({
                      ...p,
                      possuiPlanoSaude: v,
                      planoSaudeQual: v === "sim" ? p.planoSaudeQual : "",
                      planoSaudeContatoCarteira: v === "sim" ? p.planoSaudeContatoCarteira : ""
                    }))
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
                data.possuiPlanoSaude === "sim" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Qual plano de sa\xFAde?", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: data.planoSaudeQual,
                      onChange: (e) => setF("planoSaudeQual", e.target.value)
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Contato / N\xBA Carteirinha", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: data.planoSaudeContatoCarteira,
                      onChange: (e) => setF("planoSaudeContatoCarteira", e.target.value)
                    }
                  ) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Tipo Sangu\xEDneo", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: data.tipoSanguineo,
                    onChange: (e) => setF("tipoSanguineo", e.target.value),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: "", children: "N\xE3o informado" }),
                      ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((t) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("option", { value: t, children: t }, t))
                    ]
                  }
                ) })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3 pb-3 border-b border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] font-medium text-slate-800", children: "Faz uso de medicamento cont\xEDnuo?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    value: data.medicamentoContinuo,
                    onChange: (v) => onChange((p) => ({
                      ...p,
                      medicamentoContinuo: v,
                      medicamentoQuais: v === "sim" ? p.medicamentoQuais : "",
                      autorizaMinistrarMedicamento: v === "sim" ? p.autorizaMinistrarMedicamento : ""
                    }))
                  }
                )
              ] }),
              data.medicamentoContinuo === "sim" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 items-end", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Qual(is) medicamento(s)?", className: "sm:col-span-7", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: data.medicamentoQuais,
                    onChange: (e) => setF("medicamentoQuais", e.target.value)
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "sm:col-span-5 flex items-center justify-between gap-2 pb-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[12px] text-slate-700", children: "Autoriza a escola ministrar?" }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    YesNoToggle,
                    {
                      compact: true,
                      value: data.autorizaMinistrarMedicamento,
                      onChange: (v) => setF("autorizaMinistrarMedicamento", v)
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center justify-between gap-2 bg-slate-50/70 border border-slate-200/80 rounded p-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[12.5px] font-medium text-slate-800", children: "Vacina\xE7\xE3o em dia (Lei 14.886/24)?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    compact: true,
                    value: data.vacinacaoEmDia,
                    onChange: (v) => setF("vacinacaoEmDia", v)
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center justify-between gap-2 bg-slate-50/70 border border-slate-200/80 rounded p-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[12.5px] font-medium text-slate-800", children: "Esquema vacinal atualizado ap\xF3s in\xEDcio do ano?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    compact: true,
                    value: data.esquemaVacinalAtualizado,
                    onChange: (v) => setF("esquemaVacinalAtualizado", v)
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2.5 pb-3 border-b border-slate-100", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] font-medium text-slate-800", children: "J\xE1 realizou alguma cirurgia?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    value: data.realizouCirurgias,
                    onChange: (v) => onChange((p) => ({
                      ...p,
                      realizouCirurgias: v,
                      cirurgiasQuais: v === "sim" ? p.cirurgiasQuais : ""
                    }))
                  }
                )
              ] }),
              data.realizouCirurgias === "sim" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Qual(is) cirurgia(s)?", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: data.cirurgiasQuais,
                  onChange: (e) => setF("cirurgiasQuais", e.target.value)
                }
              ) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] font-medium text-slate-800", children: "O(a) estudante \xE9 al\xE9rgico(a)?" }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                  YesNoToggle,
                  {
                    value: data.alergico,
                    onChange: (v) => onChange((p) => ({
                      ...p,
                      alergico: v,
                      ...v !== "sim" ? {
                        alergiaAlimentos: false,
                        alergiaAlimentosQuais: "",
                        alergiaMedicamentos: false,
                        alergiaMedicamentosQuais: "",
                        alergiaOutras: false,
                        alergiaOutrasQuais: ""
                      } : {}
                    }))
                  }
                )
              ] }),
              data.alergico === "sim" && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2.5 bg-slate-50 border border-slate-200 rounded p-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    CheckRow,
                    {
                      checked: data.alergiaAlimentos,
                      onChange: (checked) => onChange((p) => ({
                        ...p,
                        alergiaAlimentos: checked,
                        alergiaAlimentosQuais: checked ? p.alergiaAlimentosQuais : ""
                      })),
                      label: "Alimentos"
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-9", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      disabled: !data.alergiaAlimentos,
                      className: `${INPUT_CLS} disabled:bg-slate-100`,
                      value: data.alergiaAlimentos ? data.alergiaAlimentosQuais : "",
                      onChange: (e) => setF("alergiaAlimentosQuais", e.target.value),
                      placeholder: "Quais alimentos?"
                    }
                  ) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    CheckRow,
                    {
                      checked: data.alergiaMedicamentos,
                      onChange: (checked) => onChange((p) => ({
                        ...p,
                        alergiaMedicamentos: checked,
                        alergiaMedicamentosQuais: checked ? p.alergiaMedicamentosQuais : ""
                      })),
                      label: "Medicamentos"
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-9", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      disabled: !data.alergiaMedicamentos,
                      className: `${INPUT_CLS} disabled:bg-slate-100`,
                      value: data.alergiaMedicamentos ? data.alergiaMedicamentosQuais : "",
                      onChange: (e) => setF("alergiaMedicamentosQuais", e.target.value),
                      placeholder: "Quais medicamentos?"
                    }
                  ) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    CheckRow,
                    {
                      checked: data.alergiaOutras,
                      onChange: (checked) => onChange((p) => ({
                        ...p,
                        alergiaOutras: checked,
                        alergiaOutrasQuais: checked ? p.alergiaOutrasQuais : ""
                      })),
                      label: "Outras"
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-9", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                    "input",
                    {
                      type: "text",
                      disabled: !data.alergiaOutras,
                      className: `${INPUT_CLS} disabled:bg-slate-100`,
                      value: data.alergiaOutras ? data.alergiaOutrasQuais : "",
                      onChange: (e) => setF("alergiaOutrasQuais", e.target.value),
                      placeholder: "Quais outras alergias?"
                    }
                  ) })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Observa\xE7\xF5es gerais do hist\xF3rico de sa\xFAde", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                "textarea",
                {
                  rows: 2,
                  className: TEXTAREA_CLS,
                  value: data.alergiaObservacoes,
                  onChange: (e) => setF("alergiaObservacoes", e.target.value)
                }
              ) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(SectionCard, { title: "Doen\xE7as Cr\xF4nicas", subtitle: "Marque somente as condi\xE7\xF5es aplic\xE1veis.", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.asmaBronquite,
              onChange: (v) => setDc("asmaBronquite", v),
              label: "Asma / Bronquite"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.riniteAlergica,
              onChange: (v) => setDc("riniteAlergica", v),
              label: "Rinite al\xE9rgica"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.cardiopatia,
              onChange: (v) => setDc("cardiopatia", v),
              label: "Cardiopatia"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.convulsaoNeurologica,
              onChange: (v) => setDc("convulsaoNeurologica", v),
              label: "Convuls\xE3o / Neurol\xF3gica"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.obesidade,
              onChange: (v) => setDc("obesidade", v),
              label: "Obesidade"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.doencaTireoide,
              onChange: (v) => setDc("doencaTireoide", v),
              label: "Doen\xE7a da tireoide"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.epilepsia,
              onChange: (v) => setDc("epilepsia", v),
              label: "Epilepsia"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.hipertensaoArterial,
              onChange: (v) => setDc("hipertensaoArterial", v),
              label: "Hipertens\xE3o arterial"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.diabetes,
              onChange: (v) => setDc("diabetes", v),
              label: "Diabetes"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.intoleranciaLactose,
              onChange: (v) => setDc("intoleranciaLactose", v),
              label: "Intoler\xE2ncia \xE0 lactose"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.doencasCronicas.doencaCeliaca,
              onChange: (v) => setDc("doencaCeliaca", v),
              label: "Doen\xE7a cel\xEDaca"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2.5 pt-2 border-t border-slate-100", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              CheckRow,
              {
                checked: data.doencasCronicas.hemofiliaSangue,
                onChange: (v) => {
                  setDc("hemofiliaSangue", v);
                  if (!v) setDc("hemofiliaQuais", "");
                },
                label: "Hemofilia / dist\xFArbio sangue"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-8", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                disabled: !data.doencasCronicas.hemofiliaSangue,
                className: `${INPUT_CLS} disabled:bg-slate-100`,
                value: data.doencasCronicas.hemofiliaSangue ? data.doencasCronicas.hemofiliaQuais : "",
                onChange: (e) => setDc("hemofiliaQuais", e.target.value),
                placeholder: "Quais?"
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              CheckRow,
              {
                checked: data.doencasCronicas.transtornosPsicologicos,
                onChange: (v) => {
                  setDc("transtornosPsicologicos", v);
                  if (!v) setDc("transtornosQuais", "");
                },
                label: "Transtornos psicol\xF3gicos"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-8", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                disabled: !data.doencasCronicas.transtornosPsicologicos,
                className: `${INPUT_CLS} disabled:bg-slate-100`,
                value: data.doencasCronicas.transtornosPsicologicos ? data.doencasCronicas.transtornosQuais : "",
                onChange: (e) => setDc("transtornosQuais", e.target.value),
                placeholder: "Quais?"
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              CheckRow,
              {
                checked: data.doencasCronicas.outras,
                onChange: (v) => {
                  setDc("outras", v);
                  if (!v) setDc("outrasQuais", "");
                },
                label: "Outras doen\xE7as cr\xF4nicas"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-8", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              "input",
              {
                type: "text",
                disabled: !data.doencasCronicas.outras,
                className: `${INPUT_CLS} disabled:bg-slate-100`,
                value: data.doencasCronicas.outras ? data.doencasCronicas.outrasQuais : "",
                onChange: (e) => setDc("outrasQuais", e.target.value),
                placeholder: "Quais?"
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Observa\xE7\xF5es (Doen\xE7as Cr\xF4nicas)", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "textarea",
            {
              rows: 2,
              className: TEXTAREA_CLS,
              value: data.doencasCronicas.observacoes,
              onChange: (e) => setDc("observacoes", e.target.value)
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(SectionCard, { title: "Defici\xEAncias e Restri\xE7\xE3o de Atividade F\xEDsica", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "space-y-2.5", children: [
          ["visual", "visualEspecifique", "Visual"],
          ["auditiva", "auditivaEspecifique", "Auditiva"],
          ["fisica", "fisicaEspecifique", "F\xEDsica"],
          ["outra", "outraEspecifique", "Outra"]
        ].map(([boolKey, txtKey, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-2 items-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            CheckRow,
            {
              checked: data.deficiencias[boolKey],
              onChange: (v) => {
                setDef(boolKey, v);
                if (!v) setDef(txtKey, "");
              },
              label: lbl
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "sm:col-span-9", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              type: "text",
              disabled: !data.deficiencias[boolKey],
              className: `${INPUT_CLS} disabled:bg-slate-100`,
              value: data.deficiencias[boolKey] ? data.deficiencias[txtKey] : "",
              onChange: (e) => setDef(txtKey, e.target.value),
              placeholder: "Especifique..."
            }
          ) })
        ] }, boolKey)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "pt-3 border-t border-slate-100 space-y-2.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[13px] font-medium text-slate-800", children: "Possui restri\xE7\xE3o para atividades f\xEDsicas?" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
              YesNoToggle,
              {
                value: data.deficiencias.restricaoAtividadeFisica,
                onChange: (v) => {
                  setDef("restricaoAtividadeFisica", v);
                  if (v !== "sim") setDef("restricaoTipo", "");
                }
              }
            )
          ] }),
          data.deficiencias.restricaoAtividadeFisica === "sim" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Field, { label: "Qual o tipo de restri\xE7\xE3o?", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: data.deficiencias.restricaoTipo,
              onChange: (e) => setDef("restricaoTipo", e.target.value)
            }
          ) })
        ] })
      ] })
    ] });
  }, "FichaSaudeSpecForm");

  // src/components/forms/TermoImagemSpecForm.tsx
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var CANAIS_LIST = [
    { key: "siteSeed", label: "Site institucional da SEED" },
    { key: "instagramSeed", label: "Perfil oficial da SEED no Instagram" },
    { key: "facebookSeed", label: "Perfil oficial da SEED no Facebook" },
    { key: "youtubeSeed", label: "Perfil oficial da SEED no YouTube" },
    {
      key: "grupoFamilias",
      label: "Grupo/canal oficial fechado para fam\xEDlias (WhatsApp/app da escola)"
    },
    {
      key: "impressoInterno",
      label: "Material impresso interno (jornal, mural da escola, \xE1lbum da turma)"
    },
    {
      key: "materialInstitucional",
      label: "Material institucional produzido pela SEED (banner, agenda, cartilhas, revistas)"
    },
    {
      key: "documentacaoPedagogica",
      label: "Documenta\xE7\xE3o pedag\xF3gica interna (relat\xF3rios, portf\xF3lios)"
    },
    { key: "outros", label: "Outros (especificar)" }
  ];
  var CONTEUDOS_LIST = [
    { key: "fotosSala", label: "Fotografias de atividades pedag\xF3gicas em sala de aula" },
    {
      key: "fotosEventos",
      label: "Fotografias em eventos escolares (feiras, festa junina, formatura, gincana etc.)"
    },
    {
      key: "videosAtividades",
      label: "V\xEDdeos de atividades pedag\xF3gicas ou apresenta\xE7\xF5es culturais"
    },
    { key: "videosInstitucionais", label: "V\xEDdeos institucionais de divulga\xE7\xE3o da escola" },
    { key: "trabalhosArtisticos", label: "Trabalhos e produ\xE7\xF5es art\xEDsticas do(a) estudante" },
    { key: "visitasPasseios", label: "Registros de visitas t\xE9cnicas e passeios pedag\xF3gicos" },
    { key: "entrevistasDepoimentos", label: "Entrevistas ou depoimentos para fins institucionais" }
  ];
  var TermoImagemSpecForm = /* @__PURE__ */ __name(({ data, onChange, onNotify }) => {
    const setAllCanais = /* @__PURE__ */ __name((v) => {
      onChange((prev) => ({
        ...prev,
        canais: {
          siteSeed: v,
          instagramSeed: v,
          facebookSeed: v,
          youtubeSeed: v,
          grupoFamilias: v,
          impressoInterno: v,
          materialInstitucional: v,
          documentacaoPedagogica: v,
          outros: v,
          outrosTexto: v === "sim" ? prev.canais.outrosTexto : ""
        }
      }));
    }, "setAllCanais");
    const setAllConteudos = /* @__PURE__ */ __name((v) => {
      onChange((prev) => ({
        ...prev,
        conteudos: {
          fotosSala: v,
          fotosEventos: v,
          videosAtividades: v,
          videosInstitucionais: v,
          trabalhosArtisticos: v,
          visitasPasseios: v,
          entrevistasDepoimentos: v
        }
      }));
    }, "setAllConteudos");
    const applyTermoPreset = /* @__PURE__ */ __name((modePreset) => {
      const val = modePreset === "recusar" ? "nao" : "sim";
      onChange((prev) => ({
        ...prev,
        canais: {
          siteSeed: val,
          instagramSeed: val,
          facebookSeed: val,
          youtubeSeed: val,
          grupoFamilias: val,
          impressoInterno: val,
          materialInstitucional: val,
          documentacaoPedagogica: val,
          outros: "nao",
          outrosTexto: ""
        },
        conteudos: {
          fotosSala: val,
          fotosEventos: val,
          videosAtividades: val,
          videosInstitucionais: val,
          trabalhosArtisticos: val,
          visitasPasseios: val,
          entrevistasDepoimentos: val
        },
        vigencia: modePreset === "ano_2027" ? "ano_2027" : modePreset === "matriculado" ? "enquanto_matriculado" : prev.vigencia,
        eventoEspecifico: modePreset === "recusar" ? prev.eventoEspecifico : ""
      }));
      if (onNotify) {
        onNotify(
          modePreset === "recusar" ? "Todos os canais e conte\xFAdos marcados como N\xC3O." : "Termo de Imagem preenchido em 1 clique."
        );
      }
    }, "applyTermoPreset");
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-xs font-semibold text-slate-700", children: "Preenchimento R\xE1pido (1 clique):" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.375rem" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => applyTermoPreset("matriculado"),
              className: "h-7 px-2.5 text-[11.5px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
              children: "Autorizar Tudo \xB7 Enquanto Matriculado"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => applyTermoPreset("ano_2027"),
              className: "h-7 px-2.5 text-[11.5px] font-medium bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-50 cursor-pointer whitespace-nowrap",
              children: "Autorizar Tudo \xB7 Ano 2027"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              onClick: () => applyTermoPreset("recusar"),
              className: "h-7 px-2.5 text-[11.5px] font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded hover:bg-slate-200 cursor-pointer whitespace-nowrap",
              children: "Recusar Tudo"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        SectionCard,
        {
          title: "2. Canais / Meios de Divulga\xE7\xE3o (P\xE1gina 2)",
          subtitle: "Autoriza\xE7\xE3o individualizada exigida pela LGPD e ECA Digital.",
          action: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setAllCanais("sim"),
                className: "h-7 px-2.5 text-[11.5px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
                children: "Todos SIM"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setAllCanais("nao"),
                className: "h-7 px-2.5 text-[11.5px] font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded hover:bg-slate-200 cursor-pointer whitespace-nowrap",
                children: "Todos N\xC3O"
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "divide-y divide-slate-100", children: CANAIS_LIST.map((item) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "py-2.5 first:pt-0 last:pb-0 space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[12.5px] text-slate-800", children: item.label }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                YesNoToggle,
                {
                  compact: true,
                  value: data.canais[item.key],
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    canais: {
                      ...p.canais,
                      [item.key]: v,
                      ...item.key === "outros" && v !== "sim" ? { outrosTexto: "" } : {}
                    }
                  }))
                }
              )
            ] }),
            item.key === "outros" && data.canais.outros === "sim" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "Especificar outros canais", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.canais.outrosTexto,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  canais: { ...p.canais, outrosTexto: e.target.value }
                })),
                placeholder: "Descreva o canal autorizado..."
              }
            ) })
          ] }, item.key)) })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        SectionCard,
        {
          title: "3. Tipos de Conte\xFAdos Autorizados (P\xE1gina 2)",
          subtitle: "Marque SIM ou N\xC3O para cada categoria de m\xEDdia.",
          action: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setAllConteudos("sim"),
                className: "h-7 px-2.5 text-[11.5px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
                children: "Todos SIM"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setAllConteudos("nao"),
                className: "h-7 px-2.5 text-[11.5px] font-medium bg-slate-100 text-slate-700 border border-slate-200 rounded hover:bg-slate-200 cursor-pointer whitespace-nowrap",
                children: "Todos N\xC3O"
              }
            )
          ] }),
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "divide-y divide-slate-100", children: CONTEUDOS_LIST.map((item) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "div",
            {
              className: "py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "text-[12.5px] text-slate-800", children: item.label }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                  YesNoToggle,
                  {
                    compact: true,
                    value: data.conteudos[item.key],
                    onChange: (v) => onChange((p) => ({
                      ...p,
                      conteudos: { ...p.conteudos, [item.key]: v }
                    }))
                  }
                )
              ]
            },
            item.key
          )) })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        SectionCard,
        {
          title: "5.1 Vig\xEAncia da Autoriza\xE7\xE3o (P\xE1gina 2)",
          subtitle: "Selecione o prazo de validade deste termo.",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "space-y-2", children: [
              [
                "ano_2027",
                "Apenas para o ano letivo de 2027 (encerra-se automaticamente ao fim do ano letivo)"
              ],
              [
                "enquanto_matriculado",
                "Enquanto o(a) estudante estiver matriculado nesta institui\xE7\xE3o de ensino"
              ],
              ["evento_especifico", "Para a a\xE7\xE3o/evento espec\xEDfico"]
            ].map(([val, lbl]) => {
              const active = data.vigencia === val;
              return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => onChange((p) => ({
                    ...p,
                    vigencia: active ? "" : val,
                    eventoEspecifico: val === "evento_especifico" && !active ? p.eventoEspecifico : ""
                  })),
                  className: `w-full text-left px-3 py-2.5 rounded border text-[12.5px] transition-colors cursor-pointer ${active ? "bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`,
                  children: lbl
                },
                val
              );
            }) }),
            data.vigencia === "evento_especifico" && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "Qual a\xE7\xE3o / evento espec\xEDfico?", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.eventoEspecifico,
                onChange: (e) => onChange((p) => ({ ...p, eventoEspecifico: e.target.value })),
                placeholder: "Ex.: Feira de Ci\xEAncias Regional 2027"
              }
            ) })
          ]
        }
      )
    ] });
  }, "TermoImagemSpecForm");

  // TermoCivicoSpecForm
  var TermoCivicoSpecForm = /* @__PURE__ */ __name(({ data, comuns, onChange, onChangeComuns }) => {
    const turmaAutomatica = [comuns.serie, comuns.turma].filter(Boolean).join(" ").trim();
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        SectionCard,
        {
          title: "1. Campos Espec\xEDficos do Termo C\xEDvico-Militar",
          subtitle: "Os demais campos (respons\xE1vel, RG, CPF, estudante e data) s\xE3o preenchidos automaticamente a partir da Etapa 1.",
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "Nacionalidade do respons\xE1vel legal", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: data.nacionalidade,
                onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({ ...p, nacionalidade: val }))),
                onBlur: (e) => onChange((p) => ({ ...p, nacionalidade: formatProperName(e.target.value, true) })),
                placeholder: "Ex.: Brasileira"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, {
              label: "Turma no Termo (opcional)",
              hint: turmaAutomatica ? `Se deixar em branco, ser\xE1 usado "${turmaAutomatica}" da Etapa 1.` : "Se deixar em branco, usa S\xE9rie + Turma da Etapa 1.",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: data.turma,
                  onChange: (e) => onChange((p) => ({ ...p, turma: e.target.value })),
                  placeholder: turmaAutomatica || "Ex.: 7\xBA Ano B"
                }
              )
            })
          ] })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        SectionCard,
        {
          title: "2. Confer\xEAncia R\xE1pida dos Dados Reaproveitados (Etapa 1)",
          subtitle: "Qualquer ajuste feito aqui atualiza automaticamente os Dados Comuns da sess\xE3o.",
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-600 flex flex-wrap gap-x-5 gap-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: "text-slate-800", children: "Estudante:" }),
                " ",
                comuns.nomeCertidao.trim() || "N\xE3o informado"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: "text-slate-800", children: "Turma impressa:" }),
                " ",
                (data.turma || turmaAutomatica || "Em branco")
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "Nome do respons\xE1vel legal", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comuns.responsavelNome,
                  onChange: (e) => handleNameInputChange(e, (val) => onChangeComuns((p) => ({ ...p, responsavelNome: val }))),
                  onBlur: (e) => onChangeComuns((p) => ({ ...p, responsavelNome: formatProperName(e.target.value, true) })),
                  placeholder: "Nome completo do respons\xE1vel"
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "C\xE9dula de identidade (RG / CIN)", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comuns.responsavelRgCin,
                  onChange: (e) => onChangeComuns((p) => ({ ...p, responsavelRgCin: e.target.value })),
                  placeholder: "Ex.: 12.345.678-9"
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "CPF do respons\xE1vel", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comuns.responsavelCpf,
                  onChange: (e) => onChangeComuns((p) => ({ ...p, responsavelCpf: maskCpf(e.target.value) })),
                  placeholder: "000.000.000-00"
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Field, { label: "Data do documento (DD/MM/AAAA)", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comuns.dataDocumento,
                  onChange: (e) => onChangeComuns((p) => ({ ...p, dataDocumento: maskDate(e.target.value) })),
                  placeholder: "DD/MM/AAAA"
                }
              ) })
            ] })
          ] })
        }
      )
    ] });
  }, "TermoCivicoSpecForm");

  // src/components/forms/MatriculaSpecForm.tsx
  var import_react4 = __toESM(require_react(), 1);
  var import_lucide_react3 = __toESM(require_lucide_react(), 1);

  // src/components/forms/MatriculaAnexosSection.tsx
  var import_react3 = __toESM(require_react(), 1);
  var import_lucide_react2 = __toESM(require_lucide_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var AEE_TIPOS = [
    ["altas_habilidades", "Altas habilidades / Superdota\xE7\xE3o"],
    ["def_fisica", "Defici\xEAncia F\xEDsica"],
    ["surdocegueira", "Surdocegueira"],
    ["visao_monocular", "Vis\xE3o monocular"],
    ["transtornos_mentais", "Transtornos mentais"],
    ["baixa_visao", "Baixa vis\xE3o"],
    ["cegueira", "Cegueira"],
    ["def_intelectual", "Defici\xEAncia Intelectual"],
    ["disturbios_aprendizagem", "Dist\xFArbios de Aprendizagem - TFE"],
    ["surdez_libras", "Surdez - usu\xE1rio Libras"],
    ["def_multiplas", "Defici\xEAncias M\xFAltiplas"],
    ["tea", "Transtorno do Espectro Autista"],
    ["def_auditiva", "Defici\xEAncia auditiva"]
  ];
  var AEE_AVALIACOES = [
    ["audiometria", "Audiometria"],
    ["ingresso", "Avalia\xE7\xE3o de ingresso"],
    ["psicologica", "Psicol\xF3gica / Psicom\xE9trica"],
    ["psicopedagogica", "Psicopedag\xF3gica"],
    ["biopsicossocial", "Avalia\xE7\xE3o Biopsicossocial"],
    ["estudo_caso", "Estudo de Caso"],
    ["outra", "Outra"]
  ];
  var AEE_LAUDOS = [
    ["fisioterapico", "Fisioter\xE1pico"],
    ["medico", "M\xE9dico - cl\xEDnico geral"],
    ["neurologico", "Neurol\xF3gico / psiqui\xE1trico"],
    ["oftalmologico", "Oftalmol\xF3gico"],
    ["outro", "Outro"]
  ];
  var AEE_DIAG_GROUPS = [
    {
      title: "Cegueira",
      items: [
        ["ceg_acidente", "Acidente"],
        ["ceg_catarata", "Catarata cong\xEAnita"],
        ["ceg_desconhecido", "Diagn\xF3stico desconhecido"],
        ["ceg_glaucoma", "Glaucoma"],
        ["ceg_retinose", "Retinose Pigmentar"]
      ]
    },
    {
      title: "Baixa Vis\xE3o",
      items: [
        ["bv_80_150", "Baixa Vis\xE3o (20/80 a 20/150)"],
        ["bv_200_400", "Baixa Vis\xE3o (20/200 a 20/400)"],
        ["bv_500_1000", "Baixa Vis\xE3o (20/500 a 20/1000)"]
      ]
    },
    {
      title: "Defici\xEAncia F\xEDsica",
      items: [
        ["fis_distrofia", "Distrofia muscular"],
        ["fis_medular", "Les\xE3o medular"],
        ["fis_desconhecido", "Diagn\xF3stico desconhecido"],
        ["fis_neurologica", "Les\xE3o neurol\xF3gica"],
        ["fis_neuromuscular", "Les\xE3o neuromuscular"],
        ["fis_paralisia", "Paralisia cerebral"]
      ]
    },
    {
      title: "Defici\xEAncia Auditiva",
      items: [
        ["aud_leve", "Perda leve - 26 a 40 dB"],
        ["aud_moderada", "Perda moderada - 41 a 55 dB"],
        ["aud_mod_severa", "Perda mod. severa - 56 a 70 dB"],
        ["aud_severa", "Perda severa - 71 a 90 dB"],
        ["aud_profunda", "Perda profunda - acima de 91 dB"]
      ]
    },
    {
      title: "Surdez - Usu\xE1rio de Libras",
      items: [
        ["sur_moderada", "Perda moderada 41 a 55 dB"],
        ["sur_mod_severa", "Perda mod. severa 56 a 70 dB"],
        ["sur_severa", "Perda severa 71 a 90 dB"],
        ["sur_profunda", "Perda profunda acima de 91 dB"]
      ]
    },
    {
      title: "Vis\xE3o Monocular",
      items: [
        ["mon_retina", "Doen\xE7as da retina"],
        ["mon_cornea", "Doen\xE7as da c\xF3rnea"],
        ["mon_glaucoma", "Glaucoma"],
        ["mon_infeccoes", "Infec\xE7\xF5es"],
        ["mon_congenitos", "Problemas cong\xEAnitos"],
        ["mon_traumatismo", "Traumatismo no olho"],
        ["mon_tumores", "Tumores"]
      ]
    },
    {
      title: "Dist\xFArbios de Aprendizagem",
      items: [
        ["da_discalculia", "Discalculia"],
        ["da_dislalia", "Dislalia"],
        ["da_dislexia", "Dislexia"],
        ["da_disortografia", "Disortografia"],
        ["da_tdah", "TDAH"]
      ]
    },
    {
      title: "Defici\xEAncia Intelectual",
      items: [
        ["int_desconhecido", "Diagn\xF3stico desconhecido"],
        ["int_microcefalia", "Microcefalia"],
        ["int_down", "S\xEDndrome de Down"],
        ["int_xfragil", "S\xEDndrome do X Fr\xE1gil"]
      ]
    },
    {
      title: "Surdocegueira",
      items: [
        ["sc_desconhecido", "Diagn\xF3stico desconhecido"],
        ["sc_anomalias", "Anomalias mult. cong\xEAnitas"],
        ["sc_prematuridade", "Prematuridade"],
        ["sc_usher", "S\xEDndrome de Usher"]
      ]
    },
    {
      title: "Transtornos Mentais e TEA (P\xE1gina 7)",
      items: [
        ["tm_tod", "Transtorno Opositor Desafiante"],
        ["tm_esquizofrenia", "Esquizofrenia"],
        ["tm_psicose", "Psicose"],
        ["tm_conduta", "Transtorno de conduta / bipolaridade"],
        ["tea_autismo", "Autismo (TEA)"],
        ["tea_asperger", "S\xEDndrome de Asperger"]
      ]
    }
  ];
  var RECURSOS_AVALIACAO = [
    ["auxilio_ledor", "Aux\xEDlio ledor"],
    ["auxilio_transcricao", "Aux\xEDlio transcri\xE7\xE3o"],
    ["guia_interprete", "Guia int\xE9rprete"],
    ["leitura_labial", "Leitura labial"],
    ["prova_braile", "Prova em Braile"],
    ["prova_lp_segunda_lingua", "Prova de LP como 2\xAA l\xEDngua para Surdos"],
    ["video_libras", "V\xEDdeo em Libras"],
    ["prova_fonte_18", "Prova ampliada - fonte 18"],
    ["prova_fonte_24", "Prova ampliada - fonte 24"],
    ["cd_audio", "CD/m\xEDdia com \xE1udio para deficiente visual"],
    ["nenhum", "Nenhum"]
  ];
  var MatriculaAnexosSection = /* @__PURE__ */ __name(({
    extras,
    onChange
  }) => {
    const [sub, setSub] = (0, import_react3.useState)("anexo1");
    const renderHorarioGrid = /* @__PURE__ */ __name((h, onUpdate) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-2 sm:grid-cols-6 gap-2", children: [
      [
        ["seg", "Segunda"],
        ["ter", "Ter\xE7a"],
        ["qua", "Quarta"],
        ["qui", "Quinta"],
        ["sex", "Sexta"]
      ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: lbl, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "input",
        {
          type: "text",
          className: INPUT_CLS,
          value: h[k],
          onChange: (e) => onUpdate({ ...h, [k]: e.target.value }),
          placeholder: "08:00-09:00"
        }
      ) }, k)),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "input",
        {
          type: "text",
          className: INPUT_CLS,
          value: h.obs,
          onChange: (e) => onUpdate({ ...h, obs: e.target.value })
        }
      ) })
    ] }), "renderHorarioGrid");
    const renderAnexo3List = /* @__PURE__ */ __name((title, key, maxRows, hasObs = false) => {
      const list = extras.anexo3[key];
      const updateList = /* @__PURE__ */ __name((next) => onChange((p) => ({ ...p, anexo3: { ...p.anexo3, [key]: next } })), "updateList");
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        SectionCard,
        {
          title,
          subtitle: `At\xE9 ${maxRows} curso(s) na P\xE1gina 9 do Requerimento.`,
          action: list.length < maxRows ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => updateList([
                ...list,
                { curso: "", codigo: "", turma: "", turno: "", numero: "", obs: "" }
              ]),
              className: "inline-flex items-center gap-1 h-7 px-2.5 text-[11.5px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react2.Plus, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "Adicionar linha" })
              ]
            }
          ) : void 0,
          children: list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-[12px] text-slate-500", children: "Nenhum curso adicionado (permanece em branco no PDF)." }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "space-y-2.5", children: list.map((row, idx) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
            "div",
            {
              className: "p-2.5 bg-slate-50 border border-slate-200 rounded space-y-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-2 sm:grid-cols-12 gap-2 items-end", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: `Curso ${idx + 1}`, className: "col-span-2 sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: row.curso,
                      onChange: (e) => {
                        const next = [...list];
                        next[idx] = { ...row, curso: e.target.value };
                        updateList(next);
                      }
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "C\xF3digo", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: row.codigo,
                      onChange: (e) => {
                        const next = [...list];
                        next[idx] = { ...row, codigo: e.target.value };
                        updateList(next);
                      }
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Turma", className: "sm:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: row.turma,
                      onChange: (e) => {
                        const next = [...list];
                        next[idx] = { ...row, turma: e.target.value };
                        updateList(next);
                      }
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Turno", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: row.turno,
                      onChange: (e) => {
                        const next = [...list];
                        next[idx] = { ...row, turno: e.target.value };
                        updateList(next);
                      }
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "N\xBA", className: "sm:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "input",
                    {
                      type: "text",
                      className: INPUT_CLS,
                      value: row.numero,
                      onChange: (e) => {
                        const next = [...list];
                        next[idx] = { ...row, numero: e.target.value };
                        updateList(next);
                      }
                    }
                  ) }),
                  /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "sm:col-span-1 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => updateList(list.filter((_, i) => i !== idx)),
                      className: "h-9 w-9 flex items-center justify-center text-slate-400 hover:text-red-600 rounded border border-slate-200 bg-white cursor-pointer",
                      title: "Remover linha",
                      children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react2.Trash2, { className: "w-4 h-4" })
                    }
                  ) })
                ] }),
                hasObs && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS.:", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: row.obs || "",
                    onChange: (e) => {
                      const next = [...list];
                      next[idx] = { ...row, obs: e.target.value };
                      updateList(next);
                    }
                  }
                ) })
              ]
            },
            idx
          )) })
        }
      );
    }, "renderAnexo3List");
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-md border border-slate-200", children: [
        ["anexo1", "Anexo I \u2014 AEE (P\xE1gs. 6\u20137)"],
        ["anexo2", "Anexo II \u2014 Estudante Trabalhador (P\xE1g. 8)"],
        ["anexo3", "Anexo III \u2014 Atividades / CELEM (P\xE1g. 9)"]
      ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          onClick: () => setSub(k),
          className: `px-3 py-1.5 text-[12px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${sub === k ? "bg-white text-emerald-800 shadow-xs font-semibold" : "text-slate-600 hover:text-slate-900"}`,
          children: lbl
        },
        k
      )) }),
      sub === "anexo1" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          SectionCard,
          {
            title: "Anexo I \u2014 Tipo de Defici\xEAncia, TEA ou Altas Habilidades (P\xE1gina 6)",
            subtitle: "Preencha apenas se o estudante possuir necessidade de Atendimento Educacional Especializado.",
            children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2", children: AEE_TIPOS.map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              CheckRow,
              {
                checked: Boolean(extras.aee.tipos[k]),
                onChange: (v) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, tipos: { ...p.aee.tipos, [k]: v } }
                })),
                label: lbl
              },
              k
            )) })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SectionCard, { title: "Documentos Apresentados (Avalia\xE7\xF5es e Laudos \u2014 P\xE1gina 6)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Tipo de Avalia\xE7\xE3o + Data" }),
            AEE_AVALIACOES.map(([k, lbl]) => {
              const cur = extras.aee.avaliacoes[k] || { checked: false, data: "" };
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  CheckRow,
                  {
                    checked: cur.checked,
                    onChange: (checked) => onChange((p) => ({
                      ...p,
                      aee: {
                        ...p.aee,
                        avaliacoes: {
                          ...p.aee.avaliacoes,
                          [k]: { checked, data: checked ? cur.data : "" }
                        }
                      }
                    })),
                    label: lbl
                  }
                ),
                cur.checked && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "w-28 h-8 px-2 text-[12px] font-mono border border-slate-300 rounded",
                    placeholder: "DD/MM/AAAA",
                    value: cur.data,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      aee: {
                        ...p.aee,
                        avaliacoes: {
                          ...p.aee.avaliacoes,
                          [k]: { ...cur, data: maskDate(e.target.value) }
                        }
                      }
                    }))
                  }
                )
              ] }, k);
            }),
            extras.aee.avaliacoes.outra?.checked && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Qual outra avalia\xE7\xE3o?", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: extras.aee.avaliacaoOutraTexto,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, avaliacaoOutraTexto: e.target.value }
                }))
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Tipo de Laudo + Data" }),
            AEE_LAUDOS.map(([k, lbl]) => {
              const cur = extras.aee.laudos[k] || { checked: false, data: "" };
              return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  CheckRow,
                  {
                    checked: cur.checked,
                    onChange: (checked) => onChange((p) => ({
                      ...p,
                      aee: {
                        ...p.aee,
                        laudos: {
                          ...p.aee.laudos,
                          [k]: { checked, data: checked ? cur.data : "" }
                        }
                      }
                    })),
                    label: lbl
                  }
                ),
                cur.checked && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: "w-28 h-8 px-2 text-[12px] font-mono border border-slate-300 rounded",
                    placeholder: "DD/MM/AAAA",
                    value: cur.data,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      aee: {
                        ...p.aee,
                        laudos: {
                          ...p.aee.laudos,
                          [k]: { ...cur, data: maskDate(e.target.value) }
                        }
                      }
                    }))
                  }
                )
              ] }, k);
            }),
            extras.aee.laudos.outro?.checked && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Qual outro laudo?", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: extras.aee.laudoOutroTexto,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, laudoOutroTexto: e.target.value }
                }))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS GERAL (Laudos)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: extras.aee.laudoObsGeral,
                onChange: (e) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, laudoObsGeral: e.target.value }
                }))
              }
            ) })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          SectionCard,
          {
            title: "Diagn\xF3sticos e Necessidade de Atendimento (P\xE1ginas 6\u20137)",
            subtitle: "Marque o diagn\xF3stico e indique se necessita atendimento (Sim/N\xE3o).",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-3", children: AEE_DIAG_GROUPS.map((grp) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                "div",
                {
                  className: "border border-slate-200 rounded p-3 bg-slate-50/50 space-y-1.5",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-800 pb-1 border-b border-slate-200", children: grp.title }),
                    grp.items.map(([k, lbl]) => {
                      const cur = extras.aee.diagnosticos[k] || { checked: false, atendimento: "" };
                      return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between gap-2 py-0.5", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                          CheckRow,
                          {
                            checked: cur.checked,
                            onChange: (checked) => onChange((p) => ({
                              ...p,
                              aee: {
                                ...p.aee,
                                diagnosticos: {
                                  ...p.aee.diagnosticos,
                                  [k]: { checked, atendimento: checked ? cur.atendimento : "" }
                                }
                              }
                            })),
                            label: lbl
                          }
                        ),
                        cur.checked && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                          YesNoToggle,
                          {
                            compact: true,
                            value: cur.atendimento,
                            onChange: (atendimento) => onChange((p) => ({
                              ...p,
                              aee: {
                                ...p.aee,
                                diagnosticos: {
                                  ...p.aee.diagnosticos,
                                  [k]: { ...cur, atendimento }
                                }
                              }
                            }))
                          }
                        )
                      ] }, k);
                    })
                  ]
                },
                grp.title
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Observa\xE7\xF5es (Diagn\xF3stico P\xE1g. 6)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: extras.aee.diagObs,
                    onChange: (e) => onChange((p) => ({ ...p, aee: { ...p.aee, diagObs: e.target.value } }))
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS. GERAL (Transtornos / TEA P\xE1g. 7)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: extras.aee.teaObsGeral,
                    onChange: (e) => onChange((p) => ({ ...p, aee: { ...p.aee, teaObsGeral: e.target.value } }))
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(SectionCard, { title: "Locomo\xE7\xE3o, Adapta\xE7\xE3o, Avalia\xE7\xF5es, Recursos Humanos e Hor\xE1rios (P\xE1gina 7)", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Locomo\xE7\xE3o" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.locomocao.cadeiraRodas,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: { ...p.aee, locomocao: { ...p.aee.locomocao, cadeiraRodas: v } }
                  })),
                  label: "Faz uso de cadeira de rodas"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.locomocao.muletas,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: { ...p.aee, locomocao: { ...p.aee.locomocao, muletas: v } }
                  })),
                  label: "Faz uso de muletas, bengalas e etc."
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.locomocao.outros,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      locomocao: {
                        ...p.aee.locomocao,
                        outros: v,
                        outrosQuais: v ? p.aee.locomocao.outrosQuais : ""
                      }
                    }
                  })),
                  label: "Outros"
                }
              ),
              extras.aee.locomocao.outros && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  placeholder: "Quais?",
                  value: extras.aee.locomocao.outrosQuais,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      locomocao: { ...p.aee.locomocao, outrosQuais: e.target.value }
                    }
                  }))
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Adapta\xE7\xE3o em Material Pedag\xF3gico" }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-2 gap-1.5", children: [
                ["livrosAmpliados", "Livros ampliados"],
                ["braile", "Material em Braile"],
                ["comunicacaoAlternativa", "Comunica\xE7\xE3o alternativa"],
                ["reglete", "Reglete"],
                ["cadeirasAdaptadas", "Cadeiras adaptadas"],
                ["soroba", "Sorob\xE3"]
              ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.adaptacao[k],
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: { ...p.aee, adaptacao: { ...p.aee.adaptacao, [k]: v } }
                  })),
                  label: lbl
                },
                k
              )) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pt-3 border-t border-slate-100 space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Recursos Necess\xE1rios para Avalia\xE7\xF5es" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-2", children: RECURSOS_AVALIACAO.map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              CheckRow,
              {
                checked: Boolean(extras.aee.recursosAvaliacao[k]),
                onChange: (v) => onChange((p) => ({
                  ...p,
                  aee: {
                    ...p.aee,
                    recursosAvaliacao: { ...p.aee.recursosAvaliacao, [k]: v }
                  }
                })),
                label: lbl
              },
              k
            )) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pt-3 border-t border-slate-100 space-y-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Recursos Humanos" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.recursosHumanos.tradutorLibras,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      recursosHumanos: { ...p.aee.recursosHumanos, tradutorLibras: v }
                    }
                  })),
                  label: "Tradutor int\xE9rprete de Libras"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.recursosHumanos.professorApoio,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      recursosHumanos: { ...p.aee.recursosHumanos, professorApoio: v }
                    }
                  })),
                  label: "Professor de apoio permanente"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.recursosHumanos.atendente,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      recursosHumanos: { ...p.aee.recursosHumanos, atendente: v }
                    }
                  })),
                  label: "Atendente"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "N\xBA do Protocolo de autoriza\xE7\xE3o", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.recursosHumanos.protocolo,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      recursosHumanos: { ...p.aee.recursosHumanos, protocolo: e.target.value }
                    }
                  }))
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS.:", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.recursosHumanos.obs,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      recursosHumanos: { ...p.aee.recursosHumanos, obs: e.target.value }
                    }
                  }))
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pt-3 border-t border-slate-100 space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Sugest\xE3o para o Atendimento do AEE" }),
            renderHorarioGrid(
              extras.aee.horarioAee,
              (next) => onChange((p) => ({ ...p, aee: { ...p.aee, horarioAee: next } }))
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "pt-3 border-t border-slate-100 space-y-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "SAREH \u2014 Escolariza\xE7\xE3o Hospitalar / Domiciliar" }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              CheckRow,
              {
                checked: extras.aee.sareh.naoRecebe,
                onChange: (v) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, sareh: { ...p.aee.sareh, naoRecebe: v } }
                })),
                label: "N\xE3o recebe atendimento educacional em espa\xE7o diferente \xE0 Institui\xE7\xE3o de Ensino"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
              CheckRow,
              {
                checked: extras.aee.sareh.domicilio,
                onChange: (v) => onChange((p) => ({
                  ...p,
                  aee: { ...p.aee, sareh: { ...p.aee.sareh, domicilio: v } }
                })),
                label: "Recebe atendimento educacional em seu domic\xEDlio"
              }
            ),
            extras.aee.sareh.domicilio && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pl-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Per\xEDodo domiciliar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.sareh.periodoDomiciliar,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      sareh: { ...p.aee.sareh, periodoDomiciliar: e.target.value }
                    }
                  }))
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS domiciliar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.sareh.obsDomiciliar,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      sareh: { ...p.aee.sareh, obsDomiciliar: e.target.value }
                    }
                  }))
                }
              ) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex flex-wrap gap-5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.sareh.hospitalMesmo,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: { ...p.aee, sareh: { ...p.aee.sareh, hospitalMesmo: v } }
                  })),
                  label: "Hospital no mesmo munic\xEDpio"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                CheckRow,
                {
                  checked: extras.aee.sareh.hospitalOutro,
                  onChange: (v) => onChange((p) => ({
                    ...p,
                    aee: { ...p.aee, sareh: { ...p.aee.sareh, hospitalOutro: v } }
                  })),
                  label: "Hospital em outro munic\xEDpio"
                }
              )
            ] }),
            (extras.aee.sareh.hospitalMesmo || extras.aee.sareh.hospitalOutro) && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pl-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Per\xEDodo hospitalar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.sareh.periodoHospitalar,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      sareh: { ...p.aee.sareh, periodoHospitalar: e.target.value }
                    }
                  }))
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS hospitalar", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: extras.aee.sareh.obsHospitalar,
                  onChange: (e) => onChange((p) => ({
                    ...p,
                    aee: {
                      ...p.aee,
                      sareh: { ...p.aee.sareh, obsHospitalar: e.target.value }
                    }
                  }))
                }
              ) })
            ] })
          ] })
        ] })
      ] }),
      sub === "anexo2" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          SectionCard,
          {
            title: "Anexo II \u2014 Dados Empregat\xEDcios do Estudante Trabalhador (P\xE1gina 8)",
            subtitle: "Preencha apenas se o estudante exercer atividade remunerada, est\xE1gio ou Jovem Aprendiz.",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "V\xEDnculo", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                RadioOptions,
                {
                  value: extras.trabalhador.vinculo,
                  onChange: (v) => onChange((p) => ({ ...p, trabalhador: { ...p.trabalhador, vinculo: v } })),
                  options: [
                    { value: "clt", label: "CLT" },
                    { value: "autonomo", label: "Aut\xF4nomo" },
                    { value: "familiar", label: "Familiar" },
                    { value: "estagio_remunerado", label: "Est\xE1gio remunerado" },
                    { value: "informal", label: "Informal" },
                    { value: "estagio_curricular", label: "Est\xE1gio Curricular" },
                    { value: "jovem_aprendiz", label: "Jovem Aprendiz" }
                  ]
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "OBS. do v\xEDnculo", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: extras.trabalhador.vinculoObs,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      trabalhador: { ...p.trabalhador, vinculoObs: e.target.value }
                    }))
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "\xC1rea de atua\xE7\xE3o", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: extras.trabalhador.atividade,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      trabalhador: { ...p.trabalhador, atividade: e.target.value }
                    })),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "", children: "N\xE3o informada" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "administrativo", children: "Administrativo" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "operacoes", children: "Opera\xE7\xF5es" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "comercial", children: "Comercial" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "financeiro", children: "Financeiro" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "marketing", children: "Marketing" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "compras", children: "Compras" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "pedagogica", children: "Pedag\xF3gica" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "saude", children: "Sa\xFAde e cuidado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "atendimento", children: "Atendimento ao cliente" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "rh", children: "Recursos Humanos" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ti", children: "Tecnologia da informa\xE7\xE3o" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "midia", children: "M\xEDdia e Comunica\xE7\xE3o" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "outro", children: "Outro" })
                    ]
                  }
                ) }),
                extras.trabalhador.atividade === "outro" && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Qual outra \xE1rea?", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: extras.trabalhador.atividadeOutro,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      trabalhador: { ...p.trabalhador, atividadeOutro: e.target.value }
                    }))
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Agente integrador (Est\xE1gio)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: extras.trabalhador.agenteIntegrador,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      trabalhador: { ...p.trabalhador, agenteIntegrador: e.target.value }
                    })),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "", children: "N\xE3o se aplica" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ciee", children: "CIEE" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "gerar", children: "GERAR" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "iel", children: "IEL" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ceinee", children: "CEINEE" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "nueep", children: "NUEEP" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "isbet", children: "ISBET" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "cetef", children: "CETEF" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "pro_estagios", children: "Pr\xF3-Est\xE1gios" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "mais_estagios", children: "Mais Est\xE1gios" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "central_estagios", children: "Central de Est\xE1gios" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "super_estagios", children: "Super Est\xE1gios" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "outros", children: "Outros" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Entidade ofertante (Jovem Aprendiz)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: extras.trabalhador.entidadeAprendiz,
                    onChange: (e) => onChange((p) => ({
                      ...p,
                      trabalhador: { ...p.trabalhador, entidadeAprendiz: e.target.value }
                    })),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "", children: "N\xE3o se aplica" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "ciee", children: "CIEE" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "senai", children: "SENAI" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "senac", children: "SENAC" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "senat", children: "SENAT" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "senar", children: "SENAR" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "sescoop", children: "SESCOOP" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "gerar", children: "GERAR" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "proa", children: "PROA" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "guarda_mirim", children: "GUARDA MIRIM" }),
                      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("option", { value: "outro", children: "Outro" })
                    ]
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(SectionCard, { title: "Dados do Local de Trabalho", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Nome Fantasia", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.nomeFantasia,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, nomeFantasia: e.target.value }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Raz\xE3o Social", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.razaoSocial,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, razaoSocial: e.target.value }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "CNPJ", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: `${INPUT_CLS} font-mono`,
              value: extras.trabalhador.cnpj,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, cnpj: maskCnpj(e.target.value) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Inscri\xE7\xE3o Estadual", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.inscricaoEstadual,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, inscricaoEstadual: e.target.value }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "UF", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              maxLength: 2,
              className: `${INPUT_CLS} uppercase text-center`,
              value: extras.trabalhador.uf,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, uf: e.target.value.toUpperCase() }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Rua", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.rua,
              onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, rua: val }
              }))),
              onBlur: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, rua: formatProperName(e.target.value, true) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "N\xBA", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.numero,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, numero: e.target.value }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Bairro", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.bairro,
              onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, bairro: val }
              }))),
              onBlur: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, bairro: formatProperName(e.target.value, true) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "CEP", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: `${INPUT_CLS} font-mono`,
              value: extras.trabalhador.cep,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, cep: maskCep(e.target.value) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Munic\xEDpio", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.municipio,
              onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, municipio: val }
              }))),
              onBlur: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, municipio: formatProperName(e.target.value, true) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Telefone", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.telefone,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, telefone: maskPhone(e.target.value) }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "E-mail", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "email",
              className: INPUT_CLS,
              value: extras.trabalhador.email,
              onChange: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, email: e.target.value }
              }))
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: "Gestor", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: extras.trabalhador.gestor,
              onChange: (e) => handleNameInputChange(e, (val) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, gestor: val }
              }))),
              onBlur: (e) => onChange((p) => ({
                ...p,
                trabalhador: { ...p.trabalhador, gestor: formatProperName(e.target.value, true) }
              }))
            }
          ) })
        ] }) })
      ] }),
      sub === "anexo3" && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-4", children: [
        renderAnexo3List("Atividade(s) Complementar(es)", "atividades", 8),
        renderAnexo3List("Programa(s)", "programas", 8),
        renderAnexo3List("Sala de Recursos Multifuncional", "salaRecursos", 6, true),
        renderAnexo3List("CELEM Presencial", "celemPresencial", 5),
        renderAnexo3List("CELEM On-line", "celemOnline", 5)
      ] })
    ] });
  }, "MatriculaAnexosSection");

  // src/components/forms/MatriculaSpecForm.tsx
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var MatriculaSpecForm = /* @__PURE__ */ __name(({
    mode,
    comum,
    extras,
    comuns,
    onChangeComum,
    onChangeExtras,
    onNotify
  }) => {
    const [tab, setTab] = (0, import_react4.useState)("docs");
    const setM = /* @__PURE__ */ __name((k, v) => onChangeComum((p) => ({ ...p, [k]: v })), "setM");
    const setX = /* @__PURE__ */ __name((k, v) => onChangeExtras((p) => ({ ...p, [k]: v })), "setX");
    const applyStandardMatricula = /* @__PURE__ */ __name(() => {
      const serieTxt = (comuns?.serie || "").toLowerCase();
      const inferredEtapa = /^[6-9]/.test(serieTxt) ? "fund_finais" : /^[1-3]/.test(serieTxt) ? "medio_regular" : "";
      onChangeComum((p) => {
        const tj = p.transporteJustificativas || {};
        const hasOtherTransp = tj.acessibilidade || tj.deficienciaLocomocao || tj.fatoresRisco || tj.distancia2km || tj.obstaculosFisicos;
        return {
          ...p,
          autodeclaracaoOrientado: true,
          certidaoTipo: p.certidaoTipo || "nascimento",
          certidaoModelo: p.certidaoModelo || "novo",
          nacionalidade: p.nacionalidade || "brasileira",
          estrangeiroDocsBr: p.estrangeiroDocsBr || "nao",
          vacinacaoComprovacao: p.vacinacaoComprovacao || "sim",
          localDiferenciado: p.localDiferenciado || "nao",
          paisResidencia: p.paisResidencia || "brasil",
          transporteJustificativas: hasOtherTransp ? tj : { ...tj, naoUtiliza: true },
          transporteAdaptado: p.transporteAdaptado || "nao",
          transporteAbdica: p.transporteAbdica || "nao",
          matriculaModalidade: p.matriculaModalidade || "regular",
          matriculaEtapa: p.matriculaEtapa || inferredEtapa,
          cienteTratamentoDados: true,
          cienteEmailEscola: true,
          cienteRegimento: true,
          cienteRevogacao: true,
          cienteTermoImagem: true
        };
      });
      if (onNotify) {
        onNotify("Padr\xE3o escolar aplicado (docs, transporte, modalidade e termos). Ajuste apenas exce\xE7\xF5es.");
      }
    }, "applyStandardMatricula");
    const tabs = [
      { id: "docs", label: "Autodeclara\xE7\xE3o e Docs" },
      { id: "moradia", label: "Moradia e Transporte" },
      { id: "curso", label: "Curso, Situa\xE7\xE3o e Termos" },
      ...mode === "matricula" ? [
        { id: "socio", label: "Socioecon\xF4mico e Origem" },
        { id: "anexos", label: "Anexos I\u2013III (Opcionais)" }
      ] : []
    ];
    const activeTab = mode === "renovacao" && (tab === "socio" || tab === "anexos") ? "docs" : tab;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-xs text-slate-600", children: "Marque os campos padr\xF5es (certid\xE3o, vacina\xE7\xE3o, Brasil, sem transporte e 5 ci\xEAncias) em 1 clique:" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            onClick: applyStandardMatricula,
            className: "h-7 px-3 text-[11.5px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
            children: "Aplicar Padr\xE3o Escolar"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "flex flex-wrap gap-1.5 border-b border-slate-200 pb-2", children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        "button",
        {
          type: "button",
          onClick: () => setTab(t.id),
          className: `px-3 py-1.5 text-[12.5px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${activeTab === t.id ? "bg-emerald-700 text-white font-semibold" : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`,
          children: t.label
        },
        t.id
      )) }),
      activeTab === "docs" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SectionCard, { title: "Autodeclara\xE7\xE3o de Cor / Ra\xE7a", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            CheckRow,
            {
              checked: comum.autodeclaracaoOrientado,
              onChange: (v) => setM("autodeclaracaoOrientado", v),
              label: "O respons\xE1vel / estudante maior de 16 anos foi orientado pela Institui\xE7\xE3o de Ensino sobre a import\xE2ncia da autodeclara\xE7\xE3o."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            RadioOptions,
            {
              value: comum.corRaca,
              onChange: (v) => setM("corRaca", v),
              columns: "grid-cols-2 sm:grid-cols-4",
              options: [
                { value: "amarelo", label: "Amarelo" },
                { value: "branco", label: "Branco" },
                { value: "pardo", label: "Pardo" },
                { value: "preto", label: "Preto" },
                { value: "indigena", label: "Ind\xEDgena" },
                { value: "quilombo", label: "Remanescente Quilombo" },
                { value: "tradicional", label: "Comunidade Tradicional" },
                { value: "nao_declarar", label: "Optou em n\xE3o declarar" }
              ]
            }
          ),
          comum.corRaca === "indigena" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "bg-slate-50 border border-slate-200 rounded p-3 space-y-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "text-[12px] font-medium text-slate-700", children: "Etnia Ind\xEDgena:" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              RadioOptions,
              {
                value: comum.indigenaEtnia,
                onChange: (v) => setM("indigenaEtnia", v),
                columns: "grid-cols-2 sm:grid-cols-5",
                options: [
                  { value: "guarani", label: "Guarani" },
                  { value: "kaingang", label: "Kaingang" },
                  { value: "xeta", label: "Xet\xE1" },
                  { value: "xokleng", label: "Xokleng" },
                  { value: "outro", label: "Outro" }
                ]
              }
            ),
            comum.indigenaEtnia === "outro" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual outra etnia?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.indigenaOutro,
                onChange: (e) => setM("indigenaOutro", e.target.value)
              }
            ) })
          ] }),
          comum.corRaca === "quilombo" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual comunidade quilombola?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.quilomboQual,
              onChange: (e) => setM("quilomboQual", e.target.value)
            }
          ) }),
          comum.corRaca === "tradicional" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual comunidade / povo tradicional?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.tradicionalQual,
              onChange: (e) => setM("tradicionalQual", e.target.value)
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SectionCard, { title: "Documentos Pessoais \u2014 Dados da Certid\xE3o", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Tipo de Certid\xE3o", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              RadioOptions,
              {
                value: comum.certidaoTipo,
                onChange: (v) => setM("certidaoTipo", v),
                columns: "grid-cols-2",
                options: [
                  { value: "nascimento", label: "Nascimento" },
                  { value: "casamento", label: "Casamento" }
                ]
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Modelo", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              RadioOptions,
              {
                value: comum.certidaoModelo,
                onChange: (v) => setM("certidaoModelo", v),
                columns: "grid-cols-2",
                options: [
                  { value: "novo", label: "Modelo novo (Matr\xEDcula)" },
                  { value: "antigo", label: "Modelo antigo (N\xBA/Folha/Livro)" }
                ]
              }
            ) })
          ] }),
          comum.certidaoModelo === "novo" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA da Matr\xEDcula (Certid\xE3o modelo novo)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: `${INPUT_CLS} font-mono`,
              value: comum.certidaoMatricula,
              onChange: (e) => setM("certidaoMatricula", e.target.value)
            }
          ) }),
          comum.certidaoModelo === "antigo" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-3 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.certidaoNumero,
                onChange: (e) => setM("certidaoNumero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Folha", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.certidaoFolha,
                onChange: (e) => setM("certidaoFolha", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Livro", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.certidaoLivro,
                onChange: (e) => setM("certidaoLivro", e.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Nome do Cart\xF3rio", className: "sm:col-span-12", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.cartorioNome,
                onChange: (e) => handleNameInputChange(e, (val) => setM("cartorioNome", val)),
                onBlur: (e) => setM("cartorioNome", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Munic\xEDpio do Cart\xF3rio", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.cartorioMunicipio,
                onChange: (e) => handleNameInputChange(e, (val) => setM("cartorioMunicipio", val)),
                onBlur: (e) => setM("cartorioMunicipio", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "UF", className: "sm:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comum.cartorioUf,
                onChange: (e) => setM("cartorioUf", e.target.value.toUpperCase())
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Munic\xEDpio de Nascimento", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.nascimentoMunicipio,
                onChange: (e) => handleNameInputChange(e, (val) => setM("nascimentoMunicipio", val)),
                onBlur: (e) => setM("nascimentoMunicipio", formatProperName(e.target.value, true))
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "UF", className: "sm:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comum.nascimentoUf,
                onChange: (e) => setM("nascimentoUf", e.target.value.toUpperCase())
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Nacionalidade", className: "sm:col-span-8", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              RadioOptions,
              {
                value: comum.nacionalidade,
                onChange: (v) => setM("nacionalidade", v),
                columns: "grid-cols-3",
                options: [
                  { value: "brasileira", label: "Brasileira" },
                  { value: "brasileira_exterior", label: "Brasileira (exterior)" },
                  { value: "outra", label: "Outra / Estrangeiro" }
                ]
              }
            ) }),
            comum.nacionalidade === "outra" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual nacionalidade?", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.nacionalidadeOutra,
                onChange: (e) => handleNameInputChange(e, (val) => setM("nacionalidadeOutra", val)),
                onBlur: (e) => setM("nacionalidadeOutra", formatProperName(e.target.value, true))
              }
            ) })
          ] }),
          comum.certidaoTipo === "casamento" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Pa\xEDs de Nascimento", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              RadioOptions,
              {
                value: comum.paisNascimento,
                onChange: (v) => setM("paisNascimento", v),
                columns: "grid-cols-2",
                options: [
                  { value: "brasil", label: "Brasil" },
                  { value: "outro", label: "Outro" }
                ]
              }
            ) }),
            comum.paisNascimento === "outro" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual pa\xEDs?", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.paisNascimentoOutro,
                onChange: (e) => handleNameInputChange(e, (val) => setM("paisNascimentoOutro", val)),
                onBlur: (e) => setM("paisNascimentoOutro", formatProperName(e.target.value, true))
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pt-2 border-t border-slate-100 space-y-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12.5px] font-medium text-slate-700", children: "Se estrangeiro, possui documentos brasileiros (RNE/RNM)?" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                YesNoToggle,
                {
                  compact: true,
                  value: comum.estrangeiroDocsBr,
                  onChange: (v) => {
                    setM("estrangeiroDocsBr", v);
                    if (v !== "sim") {
                      onChangeComum((p) => ({ ...p, rneRnm: "", rneEmissor: "", rneData: "" }));
                    }
                  }
                }
              )
            ] }),
            comum.estrangeiroDocsBr === "sim" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-3 gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "RNE / RNM", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comum.rneRnm,
                  onChange: (e) => setM("rneRnm", e.target.value)
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Emissor", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comum.rneEmissor,
                  onChange: (e) => setM("rneEmissor", e.target.value)
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Data", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: `${INPUT_CLS} font-mono`,
                  value: comum.rneData,
                  onChange: (e) => setM("rneData", maskDate(e.target.value))
                }
              ) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SectionCard, { title: "RG, CIN, CPF, SUS e Vacina\xE7\xE3o do Estudante", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA do RG", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.rgNumero,
                onChange: (e) => setM("rgNumero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "UF", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comum.rgUf,
                onChange: (e) => setM("rgUf", e.target.value.toUpperCase())
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Emissor", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.rgEmissor,
                onChange: (e) => setM("rgEmissor", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Data emiss\xE3o", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comum.rgDataEmissao,
                onChange: (e) => setM("rgDataEmissao", maskDate(e.target.value)),
                placeholder: "DD/MM/AAAA"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA do CIN", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.cinNumero,
                onChange: (e) => setM("cinNumero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "UF", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comum.cinUf,
                onChange: (e) => setM("cinUf", e.target.value.toUpperCase())
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Emissor", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.cinEmissor,
                onChange: (e) => setM("cinEmissor", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Data validade", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comum.cinDataValidade,
                onChange: (e) => setM("cinDataValidade", maskDate(e.target.value)),
                placeholder: "DD/MM/AAAA"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "CPF do Estudante", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comum.cpfEstudante,
                onChange: (e) => setM("cpfEstudante", maskCpf(e.target.value)),
                placeholder: "000.000.000-00"
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA Cart\xE3o do SUS", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: `${INPUT_CLS} font-mono`,
                value: comum.cartaoSus,
                onChange: (e) => setM("cartaoSus", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "N\xBA Cad\xFAnico", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.cadunicoEstudante,
                onChange: (e) => setM("cadunicoEstudante", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "T\xEDtulo de Eleitor", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.tituloEleitor,
                onChange: (e) => setM("tituloEleitor", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Zona", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.tituloZona,
                onChange: (e) => setM("tituloZona", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Se\xE7\xE3o", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.tituloSecao,
                onChange: (e) => setM("tituloSecao", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Passaporte", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.passaporte,
                onChange: (e) => setM("passaporte", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Carteira de Reservista", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.reservista,
                onChange: (e) => setM("reservista", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Carteira de Trabalho", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.ctpsNumero,
                onChange: (e) => setM("ctpsNumero", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "S\xE9rie", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: comum.ctpsSerie,
                onChange: (e) => setM("ctpsSerie", e.target.value)
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "UF", className: "sm:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                maxLength: 2,
                className: `${INPUT_CLS} uppercase text-center`,
                value: comum.ctpsUf,
                onChange: (e) => setM("ctpsUf", e.target.value.toUpperCase())
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "pt-3 border-t border-slate-100", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Comprova\xE7\xE3o do esquema de vacina\xE7\xE3o (Lei estadual n\xBA 19.534/2018)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            RadioOptions,
            {
              value: comum.vacinacaoComprovacao,
              onChange: (v) => setM("vacinacaoComprovacao", v),
              columns: "grid-cols-3",
              options: [
                { value: "sim", label: "Sim" },
                { value: "nao", label: "N\xE3o" },
                { value: "nao_se_aplica", label: "N\xE3o se aplica" }
              ]
            }
          ) }) })
        ] })
      ] }),
      activeTab === "moradia" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          SectionCard,
          {
            title: "Caracter\xEDsticas da Moradia e Servi\xE7os P\xFAblicos",
            subtitle: "O endere\xE7o (Rua, N\xBA, Bairro, CEP, Munic\xEDpio, UF, Zona) j\xE1 vem preenchido da Etapa 1.",
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12.5px] font-medium text-slate-800", children: "A resid\xEAncia est\xE1 em local diferenciado?" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  YesNoToggle,
                  {
                    compact: true,
                    value: comum.localDiferenciado,
                    onChange: (v) => {
                      setM("localDiferenciado", v);
                      if (v !== "sim") {
                        onChangeComum((p) => ({
                          ...p,
                          localDiferenciadoTipo: "",
                          localDiferenciadoQuilomboQual: ""
                        }));
                      }
                    }
                  }
                )
              ] }),
              comum.localDiferenciado === "sim" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "bg-slate-50 border border-slate-200 rounded p-3 space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  RadioOptions,
                  {
                    value: comum.localDiferenciadoTipo,
                    onChange: (v) => setM("localDiferenciadoTipo", v),
                    columns: "grid-cols-3",
                    options: [
                      { value: "assentamento", label: "Assentamento" },
                      { value: "terra_indigena", label: "Terra ind\xEDgena" },
                      { value: "quilombo", label: "Quilombo" }
                    ]
                  }
                ),
                comum.localDiferenciadoTipo === "quilombo" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual quilombo?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: comum.localDiferenciadoQuilomboQual,
                    onChange: (e) => setM("localDiferenciadoQuilomboQual", e.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Pa\xEDs da resid\xEAncia", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  RadioOptions,
                  {
                    value: comum.paisResidencia,
                    onChange: (v) => setM("paisResidencia", v),
                    columns: "grid-cols-2",
                    options: [
                      { value: "brasil", label: "Brasil" },
                      { value: "outro", label: "Outro" }
                    ]
                  }
                ) }),
                comum.paisResidencia === "outro" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual pa\xEDs?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: comum.paisResidenciaOutro,
                    onChange: (e) => handleNameInputChange(e, (val) => setM("paisResidenciaOutro", val)),
                    onBlur: (e) => setM("paisResidenciaOutro", formatProperName(e.target.value, true))
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Tipo de constru\xE7\xE3o", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: comum.tipoConstrucao,
                    onChange: (e) => setM(
                      "tipoConstrucao",
                      e.target.value
                    ),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o informado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "alvenaria", children: "Alvenaria" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "madeira", children: "Madeira" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "mista", children: "Mista" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "outro", children: "Outro" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_declarou", children: "N\xE3o declarou" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Tipo de moradia", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: comum.tipoMoradia,
                    onChange: (e) => setM("tipoMoradia", e.target.value),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o informado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "casa", children: "Casa" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "apartamento", children: "Apartamento" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "coletiva", children: "Coletiva" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "comodo", children: "C\xF4modo" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "outro", children: "Outro" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_declarou", children: "N\xE3o declarou" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Situa\xE7\xE3o do im\xF3vel", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: comum.situacaoMoradia,
                    onChange: (e) => setM(
                      "situacaoMoradia",
                      e.target.value
                    ),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o informado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "proprio", children: "Pr\xF3prio" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "cedido", children: "Cedido" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "alugado", children: "Alugado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "pensionato", children: "Pensionato" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "hotel_social", children: "Hotel Social" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "casa_lar", children: "Casa lar / Abrigo" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "outro", children: "Outro" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_declarou", children: "N\xE3o declarou" })
                    ]
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Identifica\xE7\xE3o GEO", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  RadioOptions,
                  {
                    value: comum.geoTipo,
                    onChange: (v) => {
                      setM("geoTipo", v);
                      if (v === "nao_possui") setM("geoConcessionariaNumero", "");
                    },
                    columns: "grid-cols-3",
                    options: [
                      { value: "energia", label: "Energia El\xE9trica" },
                      { value: "agua", label: "\xC1gua" },
                      { value: "nao_possui", label: "N\xE3o possui" }
                    ]
                  }
                ) }),
                comum.geoTipo && comum.geoTipo !== "nao_possui" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Concession\xE1ria / N\xFAmero", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: comum.geoConcessionariaNumero,
                    onChange: (e) => setM("geoConcessionariaNumero", e.target.value),
                    placeholder: "Ex.: Copel / 12345678"
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pt-2 border-t border-slate-100 space-y-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Servi\xE7os p\xFAblicos existentes na moradia" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: [
                  ["aguaEncanada", "\xC1gua encanada"],
                  ["energiaEletrica", "Energia el\xE9trica"],
                  ["esgoto", "Esgoto"],
                  ["coletaLixo", "Coleta de lixo"],
                  ["iluminacaoPublica", "Ilumina\xE7\xE3o p\xFAblica"],
                  ["naoDeclarou", "N\xE3o declarou"]
                ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.servicos[k],
                    onChange: (v) => onChangeComum((p) => ({
                      ...p,
                      servicos: { ...p.servicos, [k]: v }
                    })),
                    label: lbl
                  },
                  k
                )) })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SectionCard, { title: "Programa de Transporte Escolar P\xFAblico", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "text-[12px] font-semibold text-slate-700", children: "Justificativa para participa\xE7\xE3o" }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            CheckRow,
            {
              checked: comum.transporteJustificativas.naoUtiliza,
              onChange: (v) => onChangeComum((p) => ({
                ...p,
                transporteJustificativas: v ? {
                  acessibilidade: false,
                  deficienciaLocomocao: false,
                  fatoresRisco: false,
                  distancia2km: false,
                  obstaculosFisicos: false,
                  naoUtiliza: true
                } : { ...p.transporteJustificativas, naoUtiliza: false },
                transporteVeiculo: v ? "" : p.transporteVeiculo
              })),
              label: "O aluno n\xE3o utiliza o transporte escolar p\xFAblico"
            }
          ),
          !comum.transporteJustificativas.naoUtiliza && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2 pl-1 pt-1", children: [
            [
              ["acessibilidade", "Aus\xEAncia de acessibilidade e/ou presen\xE7a de barreiras no trajeto"],
              ["deficienciaLocomocao", "Defici\xEAncia de locomo\xE7\xE3o"],
              ["fatoresRisco", "No trajeto h\xE1 fatores de risco ao aluno"],
              ["distancia2km", "Reside a dist\xE2ncia igual ou superior a 2km"],
              ["obstaculosFisicos", "Obst\xE1culos f\xEDsicos no trajeto (rodovias, rios, ferrovias)"]
            ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              CheckRow,
              {
                checked: comum.transporteJustificativas[k],
                onChange: (v) => onChangeComum((p) => ({
                  ...p,
                  transporteJustificativas: { ...p.transporteJustificativas, [k]: v }
                })),
                label: lbl
              },
              k
            )),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Tipo de ve\xEDculo utilizado", className: "pt-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "select",
              {
                className: INPUT_CLS,
                value: comum.transporteVeiculo,
                onChange: (e) => setM(
                  "transporteVeiculo",
                  e.target.value
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o informado" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "onibus", children: "\xD4nibus" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "microonibus", children: "Micro-\xF4nibus" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "van", children: "Van / Kombi" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "bicicleta", children: "Bicicleta" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "tracao_animal", children: "Tra\xE7\xE3o animal" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "barco_05", children: "Barco para at\xE9 05 pessoas" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "barco_06_15", children: "Barco para 06 at\xE9 15 pessoas" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "barco_16_35", children: "Barco para 16 a 35 pessoas" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "barco_35_mais", children: "Barco para mais de 35 pessoas" })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded p-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12px] font-medium text-slate-700", children: "O transporte utilizado \xE9 adaptado?" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                YesNoToggle,
                {
                  compact: true,
                  value: comum.transporteAdaptado,
                  onChange: (v) => setM("transporteAdaptado", v)
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded p-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12px] font-medium text-slate-700", children: "Abdica do direito ao transporte (op\xE7\xE3o por outra escola)?" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                YesNoToggle,
                {
                  compact: true,
                  value: comum.transporteAbdica,
                  onChange: (v) => setM("transporteAbdica", v)
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Observa\xE7\xF5es sobre transporte", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.transporteObs,
              onChange: (e) => setM("transporteObs", e.target.value)
            }
          ) })
        ] }) })
      ] }),
      activeTab === "curso" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SectionCard, { title: "Situa\xE7\xE3o do Estudante no Ano Letivo Anterior", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            RadioOptions,
            {
              value: comum.situacaoAnterior,
              onChange: (v) => setM("situacaoAnterior", v),
              columns: "grid-cols-2 sm:grid-cols-3",
              options: [
                { value: "aprovado", label: "Aprovado" },
                { value: "reprovado", label: "Reprovado" },
                { value: "rep_frequencia", label: "Rep. por frequ\xEAncia" },
                { value: "desistente", label: "Desistente" },
                { value: "reclassificado", label: "Reclassificado" },
                { value: "classificado", label: "Classificado" },
                { value: "nao_frequentou", label: "N\xE3o frequentou" },
                { value: "progressao", label: "Progress\xE3o Parcial / Depend\xEAncia" },
                { value: "concluinte_exames", label: "Concluinte por exames" },
                { value: "outro", label: "Outro" }
              ]
            }
          ),
          comum.situacaoAnterior === "progressao" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Progress\xE3o Parcial / Depend\xEAncia em:", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.progressaoEm,
              onChange: (e) => setM("progressaoEm", e.target.value)
            }
          ) }),
          comum.situacaoAnterior === "nao_frequentou" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "\xDAltimo ano frequentado", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.naoFrequentouUltimoAno,
              onChange: (e) => setM("naoFrequentouUltimoAno", e.target.value)
            }
          ) }),
          comum.situacaoAnterior === "concluinte_exames" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Qual exame?", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            RadioOptions,
            {
              value: comum.concluinteExameTipo,
              onChange: (v) => setM("concluinteExameTipo", v),
              columns: "grid-cols-3",
              options: [
                { value: "enem", label: "ENEM" },
                { value: "encceja", label: "ENCCEJA" },
                { value: "exames", label: "EXAMES" }
              ]
            }
          ) }),
          comum.situacaoAnterior === "outro" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Especificar outra situa\xE7\xE3o", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "input",
            {
              type: "text",
              className: INPUT_CLS,
              value: comum.situacaoAnteriorOutro,
              onChange: (e) => setM("situacaoAnteriorOutro", e.target.value)
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          SectionCard,
          {
            title: "Matr\xEDcula Escolar 2027 \u2014 Ensino / Etapa / Curso",
            subtitle: "S\xE9rie, Turma e Turno j\xE1 v\xEAm automaticamente da Etapa 1.",
            children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Modalidade", className: "sm:col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "select",
                {
                  className: INPUT_CLS,
                  value: comum.matriculaModalidade,
                  onChange: (e) => setM(
                    "matriculaModalidade",
                    e.target.value
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "regular", children: "Regular" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "especial", children: "Especial" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja", children: "EJA" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "creche", children: "Creche" })
                  ]
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Etapa / Curso", className: "sm:col-span-5", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "select",
                {
                  className: INPUT_CLS,
                  value: comum.matriculaEtapa,
                  onChange: (e) => setM(
                    "matriculaEtapa",
                    e.target.value
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "ed_infantil", children: "Educa\xE7\xE3o Infantil" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "fund_iniciais", children: "Fundamental - Anos Iniciais" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "fund_finais", children: "Fundamental - Anos Finais" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "medio_regular", children: "Ensino M\xE9dio - Regular" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "medio_tecnico", children: "Ensino M\xE9dio T\xE9cnico em..." }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "subsequente", children: "Subsequente em..." }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "qualificacao", children: "Qualifica\xE7\xE3o em..." }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_fase1", children: "EJA Fase I" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_fase2", children: "EJA Fase II" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_medio", children: "EJA Ensino M\xE9dio" })
                  ]
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "C\xF3d. Curso", className: "sm:col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: `${INPUT_CLS} font-mono`,
                  value: comum.codCurso,
                  onChange: (e) => setM("codCurso", e.target.value)
                }
              ) }),
              (comum.matriculaEtapa === "medio_tecnico" || comum.matriculaEtapa === "subsequente" || comum.matriculaEtapa === "qualificacao") && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Nome do curso t\xE9cnico / subsequente / qualifica\xE7\xE3o", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comum.matriculaCursoEm,
                  onChange: (e) => setM("matriculaCursoEm", e.target.value)
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "OBS. do curso / seria\xE7\xE3o", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "input",
                {
                  type: "text",
                  className: INPUT_CLS,
                  value: comum.obsCurso,
                  onChange: (e) => setM("obsCurso", e.target.value)
                }
              ) }),
              mode === "matricula" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Forma de Ingresso na Institui\xE7\xE3o (P\xE1g. 4)", className: "sm:col-span-12", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                RadioOptions,
                {
                  value: extras.formaIngresso,
                  onChange: (v) => setX("formaIngresso", v),
                  columns: "grid-cols-2 sm:grid-cols-4",
                  options: [
                    { value: "inicial", label: "Matr\xEDcula inicial" },
                    { value: "renovada", label: "Matr\xEDcula renovada" },
                    { value: "reclassificacao", label: "Proc. de reclassifica\xE7\xE3o" },
                    { value: "classificacao", label: "Proc. de classifica\xE7\xE3o" },
                    { value: "transf_online", label: "Transfer\xEAncia On-line" },
                    { value: "transf_fisica", label: "Transfer\xEAncia f\xEDsica" },
                    { value: "certificador", label: "Concluintes certificador" },
                    { value: "classificatorio", label: "Processo classificat\xF3rio" }
                  ]
                }
              ) })
            ] })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          SectionCard,
          {
            title: "Manifesta\xE7\xF5es de Ci\xEAncia e Livre Consentimento",
            subtitle: "Assinatura final da Renova\xE7\xE3o (P\xE1g. 3) e Matr\xEDcula (P\xE1g. 5).",
            action: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "button",
              {
                type: "button",
                onClick: () => onChangeComum((p) => ({
                  ...p,
                  cienteTratamentoDados: true,
                  cienteEmailEscola: true,
                  cienteRegimento: true,
                  cienteRevogacao: true,
                  cienteTermoImagem: true
                })),
                className: "h-7 px-2.5 text-[11.5px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 rounded hover:bg-emerald-100 cursor-pointer whitespace-nowrap",
                children: "Marcar todas as ci\xEAncias"
              }
            ),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cientePendenciaDocs,
                    onChange: (v) => setM("cientePendenciaDocs", v),
                    label: "Estou ciente da exist\xEAncia de pend\xEAncia de documentos obrigat\xF3rios para fins de matr\xEDcula escolar"
                  }
                ),
                comum.cientePendenciaDocs && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2 bg-slate-50 border border-slate-200 rounded p-3", children: [
                  ["certidaoNascimento", "Certid\xE3o de Nascimento"],
                  ["certidaoCasamento", "Certid\xE3o de Casamento"],
                  ["rgCin", "RG / CIN do estudante"],
                  ["comprovanteVacinacao", "Comprovante de vacina\xE7\xE3o"],
                  ["historicoFundamental", "Hist\xF3rico Ensino Fundamental"],
                  ["comprovanteResidencia", "Comprovante de resid\xEAncia"],
                  ["cpfResponsavel", "CPF do respons\xE1vel legal"],
                  ["cpfEstudante", "CPF do estudante"],
                  ["historicoMedio", "Hist\xF3rico Ensino M\xE9dio"]
                ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.docsPendentes[k],
                    onChange: (v) => onChangeComum((p) => ({
                      ...p,
                      docsPendentes: { ...p.docsPendentes, [k]: v }
                    })),
                    label: lbl
                  },
                  k
                )) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cienteTratamentoDados,
                    onChange: (v) => setM("cienteTratamentoDados", v),
                    label: "Ciente do tratamento de dados pessoais (Censo Escolar, Bolsa Fam\xEDlia, P\xE9-de-Meia e rede de prote\xE7\xE3o)"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cienteEmailEscola,
                    onChange: (v) => setM("cienteEmailEscola", v),
                    label: 'Ciente de que o e-mail "@escola" \xE9 de uso exclusivo para rotinas escolares'
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cienteRegimento,
                    onChange: (v) => setM("cienteRegimento", v),
                    label: "Ciente das principais regras do Regimento Escolar / Manual do Aluno"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cienteRevogacao,
                    onChange: (v) => setM("cienteRevogacao", v),
                    label: "Ciente de que as manifesta\xE7\xF5es de livre consentimento podem ser revistas ou revogadas a qualquer momento"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  CheckRow,
                  {
                    checked: comum.cienteTermoImagem,
                    onChange: (v) => setM("cienteTermoImagem", v),
                    label: "Ciente de que o termo de uso de imagem/voz (ECA Digital) tornou-se dois documentos espec\xEDficos"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "pt-3 border-t border-slate-200 space-y-2.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "text-[12px] font-semibold text-slate-800", children: "Manifesta\xE7\xF5es de Livre Consentimento (Sim / N\xE3o)" }),
                [
                  [
                    "consAtividadesComplementares",
                    "Autorizo matr\xEDcula em atividades complementares em contraturno (sem transporte gratuito)"
                  ],
                  [
                    "consAee",
                    "Autorizo matr\xEDcula em Sala de Atendimento Especializado (AEE), se indicada (sem transporte gratuito)"
                  ],
                  [
                    "consParceiroEscola",
                    "Se a escola participar do Programa Parceiro da Escola, autorizo compartilhamento dos dados"
                  ],
                  [
                    "consCarteirinha",
                    "Autorizo captura de foto exclusivamente para cadastro, seguran\xE7a e carteirinha estudantil SERE"
                  ]
                ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "div",
                  {
                    className: "flex items-center justify-between gap-3 py-1.5 border-b border-slate-100 last:border-b-0",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12.5px] text-slate-700", children: lbl }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                        YesNoToggle,
                        {
                          compact: true,
                          value: comum[k],
                          onChange: (v) => setM(k, v)
                        }
                      )
                    ]
                  },
                  k
                ))
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          SectionCard,
          {
            title: "Movimenta\xE7\xF5es e Exce\xE7\xF5es de Matr\xEDcula (Opcional)",
            subtitle: "Deixe vazio se n\xE3o houver remanejamento, transfer\xEAncia interna ou depend\xEAncia.",
            action: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex gap-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setM("movimentacoes", [
                    ...comum.movimentacoes,
                    { tipo: "remanejado", turma: "", data: "", obs: "" }
                  ]),
                  className: "inline-flex items-center gap-1 h-7 px-2 text-[11.5px] font-medium bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react3.Plus, { className: "w-3 h-3" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Movimenta\xE7\xE3o" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setM("excecoes", [
                    ...comum.excecoes,
                    { curso: "", disciplina: "", serie: "", turno: "" }
                  ]),
                  className: "inline-flex items-center gap-1 h-7 px-2 text-[11.5px] font-medium bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react3.Plus, { className: "w-3 h-3" }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "Exce\xE7\xE3o" })
                  ]
                }
              )
            ] }),
            children: [
              comum.movimentacoes.length === 0 && comum.excecoes.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { className: "text-[12px] text-slate-500", children: "Nenhuma movimenta\xE7\xE3o ou exce\xE7\xE3o registrada." }),
              comum.movimentacoes.map((mov, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-12 gap-2 items-end bg-slate-50 p-2 rounded border border-slate-200", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Tipo", className: "col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
                  "select",
                  {
                    className: INPUT_CLS,
                    value: mov.tipo,
                    onChange: (e) => {
                      const next = [...comum.movimentacoes];
                      next[i] = { ...mov, tipo: e.target.value };
                      setM("movimentacoes", next);
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "remanejado", children: "Remanejado" }),
                      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "transferido", children: "Transferido turno/curso" })
                    ]
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Turma", className: "col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: mov.turma,
                    onChange: (e) => {
                      const next = [...comum.movimentacoes];
                      next[i] = { ...mov, turma: e.target.value };
                      setM("movimentacoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Data", className: "col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: `${INPUT_CLS} font-mono`,
                    value: mov.data,
                    onChange: (e) => {
                      const next = [...comum.movimentacoes];
                      next[i] = { ...mov, data: maskDate(e.target.value) };
                      setM("movimentacoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "OBS", className: "col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: mov.obs,
                    onChange: (e) => {
                      const next = [...comum.movimentacoes];
                      next[i] = { ...mov, obs: e.target.value };
                      setM("movimentacoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "col-span-1 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setM(
                      "movimentacoes",
                      comum.movimentacoes.filter((_, idx) => idx !== i)
                    ),
                    className: "h-9 w-9 flex items-center justify-center text-slate-400 hover:text-red-600 cursor-pointer",
                    children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react3.Trash2, { className: "w-4 h-4" })
                  }
                ) })
              ] }, i)),
              comum.excecoes.map((exc, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-12 gap-2 items-end bg-slate-50 p-2 rounded border border-slate-200", children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Curso", className: "col-span-3", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: exc.curso,
                    onChange: (e) => {
                      const next = [...comum.excecoes];
                      next[i] = { ...exc, curso: e.target.value };
                      setM("excecoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Disciplina/Componente", className: "col-span-4", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: exc.disciplina,
                    onChange: (e) => {
                      const next = [...comum.excecoes];
                      next[i] = { ...exc, disciplina: e.target.value };
                      setM("excecoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "S\xE9rie/Ano", className: "col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: exc.serie,
                    onChange: (e) => {
                      const next = [...comum.excecoes];
                      next[i] = { ...exc, serie: e.target.value };
                      setM("excecoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Turno", className: "col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "input",
                  {
                    type: "text",
                    className: INPUT_CLS,
                    value: exc.turno,
                    onChange: (e) => {
                      const next = [...comum.excecoes];
                      next[i] = { ...exc, turno: e.target.value };
                      setM("excecoes", next);
                    }
                  }
                ) }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "col-span-1 flex justify-end", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setM(
                      "excecoes",
                      comum.excecoes.filter((_, idx) => idx !== i)
                    ),
                    className: "h-9 w-9 flex items-center justify-center text-slate-400 hover:text-red-600 cursor-pointer",
                    children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_lucide_react3.Trash2, { className: "w-4 h-4" })
                  }
                ) })
              ] }, i))
            ]
          }
        )
      ] }),
      activeTab === "socio" && mode === "matricula" && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(SectionCard, { title: "Dados Socioecon\xF4micos e Composi\xE7\xE3o Familiar (P\xE1gina 3)", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12.5px] font-medium text-slate-800", children: "Autoriza utiliza\xE7\xE3o dos dados quantitativos (anonimizados) para indicadores educacionais?" }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              YesNoToggle,
              {
                compact: true,
                value: extras.autorizaIndicadores,
                onChange: (v) => setX("autorizaIndicadores", v)
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12px] font-semibold text-slate-700", children: "Quem mora com o estudante e quantos?" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                CheckRow,
                {
                  checked: extras.moradoresNaoDeclarado,
                  onChange: (v) => setX("moradoresNaoDeclarado", v),
                  label: "N\xE3o declarado"
                }
              )
            ] }),
            !extras.moradoresNaoDeclarado && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid grid-cols-3 sm:grid-cols-5 gap-2", children: [
              ["pais", "Pai(s)"],
              ["maes", "M\xE3e(s)"],
              ["avos", "Av\xF3s"],
              ["tios", "Tio(s)"],
              ["irmaos", "Irm\xE3o(s)"],
              ["filhos", "Filho(s)"],
              ["conjuge", "C\xF4njuge"],
              ["tutor", "Tutor legal"],
              ["outro", "Outro"]
            ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: lbl, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: extras.moradores[k],
                onChange: (e) => onChangeExtras((p) => ({
                  ...p,
                  moradores: { ...p.moradores, [k]: e.target.value }
                })),
                placeholder: "Qtd"
              }
            ) }, k)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "space-y-2 pt-3 border-t border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "text-[12px] font-semibold text-slate-700", children: "Quais e quantos itens existem na moradia?" }),
              /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                CheckRow,
                {
                  checked: extras.itensNaoDeclarado,
                  onChange: (v) => setX("itensNaoDeclarado", v),
                  label: "N\xE3o declarou"
                }
              )
            ] }),
            !extras.itensNaoDeclarado && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "grid grid-cols-3 sm:grid-cols-4 gap-2", children: [
              ["banheiro", "Banheiro"],
              ["televisao", "Televis\xE3o"],
              ["radio", "R\xE1dio"],
              ["geladeira", "Geladeira"],
              ["freezer", "Freezer"],
              ["celular", "Celular"],
              ["tablet", "Tablet"],
              ["bicicleta", "Bicicleta"],
              ["maquinaLavar", "M\xE1q. de lavar"],
              ["computador", "Computador"],
              ["motocicleta", "Motocicleta"],
              ["automovel", "Autom\xF3vel"]
            ].map(([k, lbl]) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: lbl, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              "input",
              {
                type: "text",
                className: INPUT_CLS,
                value: extras.itens[k],
                onChange: (e) => onChangeExtras((p) => ({
                  ...p,
                  itens: { ...p.itens, [k]: e.target.value }
                })),
                placeholder: "Qtd"
              }
            ) }, k)) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-slate-100", children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Renda familiar m\xE9dia", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "select",
              {
                className: INPUT_CLS,
                value: extras.rendaFamiliar,
                onChange: (e) => setX(
                  "rendaFamiliar",
                  e.target.value
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "sem_renda", children: "Sem renda" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "ate_1", children: "At\xE9 01 sal\xE1rio" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "1_a_3", children: "De 01 at\xE9 03 sal\xE1rios" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "3_a_5", children: "De 03 at\xE9 05 sal\xE1rios" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "acima_5", children: "Acima de 05 sal\xE1rios" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_declarou", children: "N\xE3o declarou" })
                ]
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Acesso \xE0 Internet", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
              "select",
              {
                className: INPUT_CLS,
                value: extras.acessoInternet,
                onChange: (e) => setX(
                  "acessoInternet",
                  e.target.value
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionado" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "fibra", children: "Fibra \xF3ptica" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "cabo", children: "Via cabo" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "satelite", children: "Via Sat\xE9lite" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "radio", children: "Via r\xE1dio" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "movel", children: "M\xF3vel (4G/5G)" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "publica", children: "P\xFAblica" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "compartilhada", children: "Compartilhada" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_possui", children: "N\xE3o possui" }),
                  /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "nao_declarou", children: "N\xE3o declarou" })
                ]
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SectionCard, { title: "Dados Escolares de Origem (P\xE1gina 3)", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "grid grid-cols-1 sm:grid-cols-12 gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Rede de Ensino de Origem", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "select",
            {
              className: INPUT_CLS,
              value: extras.origemRede,
              onChange: (e) => setX("origemRede", e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "est_pr", children: "P\xFAblica estadual do Paran\xE1" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "mun_pr", children: "P\xFAblica municipal do Paran\xE1" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "part_pr", children: "Particular ofertada no Paran\xE1" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "est_outro", children: "P\xFAblica estadual de outro estado/pa\xEDs" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "mun_outro", children: "P\xFAblica municipal de outro estado/pa\xEDs" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "part_outro", children: "Particular de outro estado/pa\xEDs" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "federal", children: "Federal" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "exames", children: "Exames" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "encceja", children: "ENCCEJA" })
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Modalidade de Origem", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "select",
            {
              className: INPUT_CLS,
              value: extras.origemModalidade,
              onChange: (e) => setX(
                "origemModalidade",
                e.target.value
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "regular", children: "Regular" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "especial", children: "Especial" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja", children: "EJA" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "creche", children: "Creche" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "ed_infantil", children: "Educa\xE7\xE3o Infantil" })
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Etapa / Curso de Origem", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "select",
            {
              className: INPUT_CLS,
              value: extras.origemEtapa,
              onChange: (e) => setX("origemEtapa", e.target.value),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o selecionada" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "fund_iniciais", children: "Fund. Anos iniciais" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "fund_finais", children: "Fund. Anos finais" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "medio_regular", children: "Ensino M\xE9dio - Regular" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "medio_profissional", children: "Ensino M\xE9dio - Profissional" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "subsequente", children: "Subsequente" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_fase1", children: "EJA Fase I" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_fase2", children: "EJA Fase II" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "eja_medio", children: "EJA M\xE9dio" })
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Field, { label: "Processos certificadores (se aplic\xE1vel)", className: "sm:col-span-6", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            "select",
            {
              className: INPUT_CLS,
              value: extras.origemCertificador,
              onChange: (e) => setX(
                "origemCertificador",
                e.target.value
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "", children: "N\xE3o se aplica" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "exames_eja", children: "Exames Online da EJA - SEED" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "encceja", children: "ENCCEJA" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "enem", children: "ENEM" }),
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("option", { value: "outro", children: "Outro" })
              ]
            }
          ) })
        ] }) })
      ] }),
      activeTab === "anexos" && mode === "matricula" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(MatriculaAnexosSection, { extras, onChange: onChangeExtras })
    ] });
  }, "MatriculaSpecForm");

  // src/components/Modals.tsx
  var import_react5 = __toESM(require_react(), 1);
  var import_lucide_react4 = __toESM(require_lucide_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var SchoolDefaultsModal = /* @__PURE__ */ __name(({
    open,
    defaults,
    onClose,
    onSave
  }) => {
    const [nomeEscola, setNomeEscola] = (0, import_react5.useState)(defaults.nomeEscola || "");
    const [applyToCurrent, setApplyToCurrent] = (0, import_react5.useState)(true);
    (0, import_react5.useEffect)(() => {
      if (open) setNomeEscola(defaults.nomeEscola || "");
    }, [open, defaults.nomeEscola]);
    if (!open) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md shadow-xl w-full max-w-lg overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-5 py-3.5 border-b border-slate-200 flex items-center justify-between", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react4.Building2, { className: "w-4 h-4 text-emerald-700" }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "text-[14px] font-semibold text-slate-900", children: "Nome da Escola (Cache de 24h)" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "p-1 text-slate-400 hover:text-slate-700 rounded cursor-pointer",
            children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_lucide_react4.X, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "p-5 space-y-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "text-[12.5px] text-slate-600 leading-relaxed", children: "Apenas o nome da escola fica salvo no cache local deste navegador por 24 horas para agilizar os atendimentos. Nenhum dado de estudante \xE9 armazenado." }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Field, { label: "Nome da Escola / Col\xE9gio", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "input",
          {
            type: "text",
            className: INPUT_CLS,
            value: nomeEscola,
            onChange: (e) => setNomeEscola(e.target.value),
            placeholder: "Ex.: Col\xE9gio Estadual Paran\xE1"
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: "flex items-center gap-2 text-[12.5px] text-slate-700 cursor-pointer pt-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "input",
            {
              type: "checkbox",
              checked: applyToCurrent,
              onChange: (e) => setApplyToCurrent(e.target.checked),
              className: "h-4 w-4 rounded border-slate-300 text-emerald-700"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { children: "Aplicar este nome ao atendimento aberto agora" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "px-5 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
          "button",
          {
            type: "button",
            onClick: () => onSave({ ...createEmptySchoolDefaults(), nomeEscola: "" }, applyToCurrent),
            className: "h-9 px-3 text-[12px] font-medium text-red-700 hover:bg-red-50 rounded cursor-pointer",
            children: "Limpar cache"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "h-9 px-3.5 text-[12.5px] font-medium text-slate-700 bg-white border border-slate-300 rounded hover:bg-slate-50 cursor-pointer",
              children: "Cancelar"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "button",
            {
              type: "button",
              onClick: () => onSave({ ...createEmptySchoolDefaults(), nomeEscola }, applyToCurrent),
              className: "h-9 px-4 text-[12.5px] font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded cursor-pointer",
              children: "Salvar por 24h"
            }
          )
        ] })
      ] })
    ] }) });
  }, "SchoolDefaultsModal");

  // src/App.tsx
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var STEP_LIST = [
    { num: 1, label: "Dados Comuns", shortLabel: "Dados Comuns" },
    { num: 2, label: "Escolher Documento", shortLabel: "Documento" },
    { num: 3, label: "Campos do Documento", shortLabel: "Especificidades" },
    { num: 4, label: "Impress\xE3o e PDF", shortLabel: "Impress\xE3o" }
  ];

  var DOC_ICONS = {
    ficha_saude: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.HeartPulse, { className: "w-5 h-5 shrink-0" }),
    termo_imagem: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Camera, { className: "w-5 h-5 shrink-0" }),
    termo_civico: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ShieldCheck, { className: "w-5 h-5 shrink-0" }),
    renovacao: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.RefreshCw, { className: "w-5 h-5 shrink-0" }),
    matricula: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.FileCheck2, { className: "w-5 h-5 shrink-0" })
  };
  var DOC_ICONS_SM = {
    ficha_saude: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.HeartPulse, { className: "w-4 h-4 shrink-0" }),
    termo_imagem: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Camera, { className: "w-4 h-4 shrink-0" }),
    termo_civico: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ShieldCheck, { className: "w-4 h-4 shrink-0" }),
    renovacao: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.RefreshCw, { className: "w-4 h-4 shrink-0" }),
    matricula: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.FileCheck2, { className: "w-4 h-4 shrink-0" })
  };
  var DOC_HIGHLIGHTS = {
    ficha_saude: "Emerg\xEAncia, plano de sa\xFAde, tipo sangu\xEDneo, medicamentos, vacina\xE7\xE3o, cirurgias, alergias, doen\xE7as cr\xF4nicas e defici\xEAncias.",
    termo_imagem: "Autoriza\xE7\xE3o LGPD / ECA Digital para captura e divulga\xE7\xE3o em canais institucionais (Site, Instagram, Facebook, YouTube, etc.).",
    termo_civico: "Termo de Ci\xEAncia e Concord\xE2ncia do Programa Col\xE9gios C\xEDvico-Militares (respons\xE1vel, RG, CPF, estudante, turma e data).",
    renovacao: "Autodeclara\xE7\xE3o, documentos, moradia, transporte escolar, curso/turno, servi\xE7os, consentimentos e declara\xE7\xE3o de documentos pendentes.",
    matricula: "Matr\xEDcula completa com filia\xE7\xF5es, origem escolar, question\xE1rio socioecon\xF4mico e Anexos I (AEE), II (Trabalhador) e III (Programas)."
  };
  function App() {
    const isStandalone = typeof window !== "undefined" && (Boolean(window.__IS_STANDALONE__) || window.location.protocol === "file:");
    const [schoolDefaults, setSchoolDefaults] = (0, import_react6.useState)(() => {
      clearLegacyStudentStorage();
      return loadSchoolDefaults();
    });
    const [cadastro, setCadastro] = (0, import_react6.useState)(
      () => createEmptyCadastro(loadSchoolDefaults())
    );
    const [step, setStep] = (0, import_react6.useState)(1);
    const [activeDoc, setActiveDoc] = (0, import_react6.useState)("ficha_saude");
    const [activePage, setActivePage] = (0, import_react6.useState)(0);
    const [showAllPages, setShowAllPages] = (0, import_react6.useState)(false);
    const [sidebarOpen, setSidebarOpen] = (0, import_react6.useState)(false);
    const [schoolModalOpen, setSchoolModalOpen] = (0, import_react6.useState)(false);
    const [confirmClear, setConfirmClear] = (0, import_react6.useState)(false);
    const [isGeneratingPdf, setIsGeneratingPdf] = (0, import_react6.useState)(false);
    const [toast, setToast] = (0, import_react6.useState)(
      null
    );
    const mainScrollRef = (0, import_react6.useRef)(null);
    const pdfFrameRef = (0, import_react6.useRef)(null);
    const toastTimerRef = (0, import_react6.useRef)(null);
    const lastCachedSchoolRef = (0, import_react6.useRef)(schoolDefaults.nomeEscola.trim());
    const showToast = (0, import_react6.useCallback)(
      (message, kind = "success") => {
        setToast({ message, kind });
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => setToast(null), 3500);
      },
      []
    );
    const escolaNomeAtual = cadastro.comuns.escolaNome.trim();
    (0, import_react6.useEffect)(() => {
      if (escolaNomeAtual === lastCachedSchoolRef.current) return;
      lastCachedSchoolRef.current = escolaNomeAtual;
      const nextDefaults = { ...createEmptySchoolDefaults(), nomeEscola: escolaNomeAtual };
      setSchoolDefaults(nextDefaults);
      saveSchoolDefaults(nextDefaults);
    }, [escolaNomeAtual]);
    const [showEtapa1Errors, setShowEtapa1Errors] = (0, import_react6.useState)(false);
    const goToStep = (0, import_react6.useCallback)((nextStep) => {
      if (nextStep > 1) {
        const check = validateEtapa1(cadastro.comuns);
        if (!check.valid) {
          setShowEtapa1Errors(true);
          setStep(1);
          showToast(check.errors[0], "error");
          window.setTimeout(() => {
            const targetId = check.missingNome
              ? "campo-nome-estudante"
              : check.missingFiliacao
                ? "campo-filiacao-1-nome"
                : "campo-filiacao-1-bloco";
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
              if (typeof el.focus === "function") el.focus();
            }
          }, 50);
          return;
        }
        setShowEtapa1Errors(false);
      }
      setStep(nextStep);
      mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }, [cadastro.comuns, showToast]);
    const handleSelectDoc = (0, import_react6.useCallback)((doc) => {
      setActiveDoc(doc);
      setActivePage(0);
      setShowAllPages(false);
    }, []);
    const updateComuns = (0, import_react6.useCallback)((updater) => {
      setCadastro((prev) => ({
        ...prev,
        comuns: updater(prev.comuns),
        atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
      }));
    }, []);
    const updateFichaSaude = (0, import_react6.useCallback)(
      (updater) => {
        setCadastro((prev) => ({
          ...prev,
          fichaSaude: updater(prev.fichaSaude),
          atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
        }));
      },
      []
    );
    const updateTermoImagem = (0, import_react6.useCallback)(
      (updater) => {
        setCadastro((prev) => ({
          ...prev,
          termoImagem: updater(prev.termoImagem),
          atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
        }));
      },
      []
    );
    const updateTermoCivico = (0, import_react6.useCallback)(
      (updater) => {
        setCadastro((prev) => ({
          ...prev,
          termoCivico: updater(prev.termoCivico || { nacionalidade: "Brasileira", turma: "" }),
          atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
        }));
      },
      []
    );
    const updateMatriculaComum = (0, import_react6.useCallback)(
      (updater) => {
        setCadastro((prev) => ({
          ...prev,
          matriculaComum: updater(prev.matriculaComum),
          atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
        }));
      },
      []
    );
    const updateMatriculaExtras = (0, import_react6.useCallback)(
      (updater) => {
        setCadastro((prev) => ({
          ...prev,
          matriculaExtras: updater(prev.matriculaExtras),
          atualizadoEm: (/* @__PURE__ */ new Date()).toISOString()
        }));
      },
      []
    );
    const handleNewStudent = /* @__PURE__ */ __name(() => {
      const fresh = createEmptyCadastro(schoolDefaults);
      setCadastro(fresh);
      setShowEtapa1Errors(false);
      setStep(1);
      setSidebarOpen(false);
      setConfirmClear(false);
      mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Novo atendimento iniciado.");
    }, "handleNewStudent");
    const handleNewSibling = /* @__PURE__ */ __name(() => {
      const fresh = createEmptyCadastro(schoolDefaults);
      const cur = cadastro.comuns;
      fresh.comuns = {
        ...fresh.comuns,
        escolaNome: cur.escolaNome,
        escolaInep: cur.escolaInep,
        escolaNre: cur.escolaNre,
        escolaEndereco: cur.escolaEndereco,
        escolaNumero: cur.escolaNumero,
        escolaBairro: cur.escolaBairro,
        escolaMunicipio: cur.escolaMunicipio,
        escolaTelefone: cur.escolaTelefone,
        escolaEmail: cur.escolaEmail,
        localCidade: cur.localCidade,
        dataDocumento: cur.dataDocumento,
        rua: cur.rua,
        numero: cur.numero,
        complemento: cur.complemento,
        bairro: cur.bairro,
        cep: cur.cep,
        municipio: cur.municipio,
        uf: cur.uf,
        zona: cur.zona,
        responsavelFiliacaoIdx: typeof cur.responsavelFiliacaoIdx === "number" ? cur.responsavelFiliacaoIdx : null,
        responsavelNome: cur.responsavelNome,
        responsavelVinculo: cur.responsavelVinculo,
        responsavelVinculoOutro: cur.responsavelVinculoOutro,
        responsavelCpf: cur.responsavelCpf,
        responsavelRgCin: cur.responsavelRgCin,
        responsavelNis: cur.responsavelNis,
        responsavelEmail: cur.responsavelEmail,
        responsavelTelefone: cur.responsavelTelefone,
        responsavelRecado: cur.responsavelRecado,
        guardaUnilateral: cur.guardaUnilateral,
        paiMaeAutorizado: cur.paiMaeAutorizado,
        processoGuarda: cur.processoGuarda,
        filiacoes: (cur.filiacoes || []).map((f) => ({ ...f }))
      };
      setCadastro(fresh);
      setShowEtapa1Errors(false);
      setStep(1);
      setSidebarOpen(false);
      setConfirmClear(false);
      mainScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      showToast("Novo estudante iniciado mantendo fam\xEDlia e endere\xE7o (sem salvar no navegador).");
    }, "handleNewSibling");
    const handleSelectNivel = (0, import_react6.useCallback)((etapa) => {
      updateMatriculaComum((prev) => ({
        ...prev,
        matriculaModalidade: prev.matriculaModalidade || "regular",
        matriculaEtapa: etapa
      }));
    }, [updateMatriculaComum]);
    const handleLoadSample = /* @__PURE__ */ __name(() => {
      const sample = createSampleCadastro(schoolDefaults);
      setCadastro(sample);
      setShowEtapa1Errors(false);
      setConfirmClear(false);
      showToast("Exemplo completo preenchido para os 5 documentos.");
    }, "handleLoadSample");
    const handleClearCurrent = /* @__PURE__ */ __name(() => {
      const fresh = createEmptyCadastro(schoolDefaults);
      setCadastro(fresh);
      setShowEtapa1Errors(false);
      setConfirmClear(false);
      showToast("Campos do estudante limpos (nome da escola mantido).");
    }, "handleClearCurrent");
    const handleSaveSchoolDefaults = /* @__PURE__ */ __name((next, applyToCurrent) => {
      const cleaned = { ...createEmptySchoolDefaults(), nomeEscola: String(next.nomeEscola || "").trim() };
      lastCachedSchoolRef.current = cleaned.nomeEscola;
      setSchoolDefaults(cleaned);
      saveSchoolDefaults(cleaned);
      if (applyToCurrent) {
        updateComuns((prev) => ({
          ...prev,
          escolaNome: cleaned.nomeEscola
        }));
      }
      setSchoolModalOpen(false);
      showToast(
        cleaned.nomeEscola ? "Nome da escola mantido em cache por 24 horas." : "Cache do nome da escola limpo."
      );
    }, "handleSaveSchoolDefaults");
    const handleGeneratePdf = /* @__PURE__ */ __name(async () => {
      setIsGeneratingPdf(true);
      try {
        const fileName = await generateDocumentPdf(activeDoc, cadastro);
        showToast(`PDF original preenchido gerado: ${fileName}`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Erro ao gerar o PDF.";
        showToast(msg, "error");
      } finally {
        setIsGeneratingPdf(false);
      }
    }, "handleGeneratePdf");
    const handlePrint = /* @__PURE__ */ __name(async () => {
      try {
        const frame = pdfFrameRef.current;
        if (frame && frame.contentWindow) {
          frame.contentWindow.focus();
          frame.contentWindow.print();
          return;
        }
      } catch {
        // Fallback below if iframe print is restricted
      }
      try {
        const pdfBytes = await buildFilledDocumentPdfBytes(activeDoc, cadastro);
        const arrayBuffer = pdfBytes.buffer.slice(
          pdfBytes.byteOffset,
          pdfBytes.byteOffset + pdfBytes.byteLength
        );
        const blob = new Blob([arrayBuffer], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const hiddenFrame = document.createElement("iframe");
        hiddenFrame.style.position = "fixed";
        hiddenFrame.style.right = "0";
        hiddenFrame.style.bottom = "0";
        hiddenFrame.style.width = "0";
        hiddenFrame.style.height = "0";
        hiddenFrame.style.border = "0";
        hiddenFrame.src = url;
        hiddenFrame.onload = () => {
          try {
            hiddenFrame.contentWindow?.focus();
            hiddenFrame.contentWindow?.print();
          } catch {
            showToast("Use o botão de impressão do visualizador de PDF ou baixe o PDF para imprimir.");
          }
          window.setTimeout(() => {
            hiddenFrame.remove();
            URL.revokeObjectURL(url);
          }, 60000);
        };
        document.body.appendChild(hiddenFrame);
      } catch {
        showToast("Baixe o PDF preenchido para imprimir diretamente.", "error");
      }
    }, "handlePrint");
    const activeMeta = DOC_CATALOG[activeDoc];
    const commonFilledCount = (0, import_react6.useMemo)(() => {
      const c = cadastro.comuns;
      const checks = [
        c.escolaNome,
        c.nomeCertidao,
        c.cgm,
        c.dataNascimento,
        c.responsavelCpf,
        c.municipio,
        c.responsavelNome,
        c.filiacoes[0].nome
      ];
      return checks.filter((v) => v.trim().length > 0).length;
    }, [cadastro.comuns]);

    const sidebarContent = /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col h-full bg-white border-r border-slate-200 select-none", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "px-4 py-3.5 border-b border-slate-200 flex items-center justify-between gap-2.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "h-8 w-8 rounded bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center shrink-0 tracking-tight", children: "PR" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-[13.5px] font-bold text-slate-900 tracking-tight truncate", children: "Documentos SEED-PR" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-[11px] text-slate-500 truncate", children: "5 PDFs oficiais \xB7 Sem altera\xE7\xF5es" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          "button",
          {
            type: "button",
            onClick: () => setSidebarOpen(false),
            "aria-label": "Fechar menu",
            className: "lg:hidden p-1.5 text-slate-500 hover:text-slate-900 rounded cursor-pointer",
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.X, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "p-3 border-b border-slate-200 space-y-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            type: "button",
            onClick: handleNewStudent,
            className: "w-full h-9 px-3 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors cursor-pointer whitespace-nowrap",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Plus, { className: "w-4 h-4" }),
              "Novo Atendimento"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            type: "button",
            onClick: handleNewSibling,
            title: "Limpa apenas os dados do aluno atual e mant\xE9m filia\xE7\xF5es, respons\xE1vel e endere\xE7o para cadastrar irm\xE3o(s)",
            className: "w-full h-8 px-2.5 inline-flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded transition-colors cursor-pointer whitespace-nowrap",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Users, { className: "w-3.5 h-3.5 text-emerald-700" }),
              "Outro Aluno (Mesma Fam\xEDlia)"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex-1 overflow-y-auto px-3 py-3 space-y-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "px-2 mb-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Etapas do Preenchimento" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("nav", { className: "space-y-1", "aria-label": "Etapas", children: STEP_LIST.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => {
                  goToStep(s.num);
                  setSidebarOpen(false);
                },
                className: `w-full flex items-center justify-between gap-2 px-2.5 py-2 text-xs rounded transition-colors text-left cursor-pointer border ${isCurrent ? "bg-emerald-50 text-emerald-950 font-semibold border-emerald-200" : "text-slate-700 hover:bg-slate-100 font-medium border-transparent"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      "span",
                      {
                        className: `w-5 h-5 rounded flex items-center justify-center font-mono text-[10.5px] font-bold shrink-0 ${isCurrent ? "bg-emerald-700 text-white" : isDone ? "bg-emerald-100 text-emerald-800" : "bg-slate-200/80 text-slate-600"}`,
                        children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Check, { className: "w-3 h-3" }) : s.num
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate", children: s.label })
                  ] }),
                  s.num === 1 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "font-mono text-[10.5px] text-slate-500 tabular-nums shrink-0", children: [
                    commonFilledCount,
                    "/8"
                  ] }),
                  (s.num === 3 || s.num === 4) && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-[10.5px] text-slate-500 truncate max-w-[82px]", children: activeMeta.tituloCurto.split(" ")[0] })
                ]
              },
              s.num
            );
          }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "px-2 mb-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wide", children: "Privacidade" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "px-2.5 py-2.5 text-[11.5px] text-slate-600 bg-slate-50 border border-slate-200/80 rounded space-y-1.5 leading-relaxed", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { children: "Os dados comuns da Etapa 1 s\xE3o reutilizados nos 5 documentos apenas durante esta sess\xE3o e nunca ficam salvos." }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-slate-500", children: "Apenas o nome da escola permanece em cache local por 24 horas." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "p-3 border-t border-slate-200 space-y-1 bg-slate-50/70", children: [
        !isStandalone && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "a",
          {
            href: "/Documentos_SEED_PR_Offline.html",
            download: "Documentos_SEED_PR_Offline.html",
            className: "w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-semibold text-emerald-800 hover:text-emerald-950 hover:bg-emerald-100/70 rounded transition-colors",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Download, { className: "w-4 h-4 text-emerald-700 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate", children: "Baixar HTML Offline (Linux Mint)" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => {
              setSchoolModalOpen(true);
              setSidebarOpen(false);
            },
            className: "w-full flex items-center gap-2.5 px-2.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 rounded transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Building2, { className: "w-4 h-4 text-slate-500 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate", children: "Nome da Escola (cache 24h)" })
            ]
          }
        )
      ] })
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "no-print h-screen flex overflow-hidden bg-[#F6F7F9]", children: [
        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("aside", { className: "hidden lg:block w-[264px] shrink-0 h-full", children: sidebarContent }),
        sidebarOpen && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "fixed inset-0 z-40 lg:hidden flex", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            "div",
            {
              className: "fixed inset-0 bg-slate-950/40",
              onClick: () => setSidebarOpen(false)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("aside", { className: "relative z-10 w-[280px] max-w-[85vw] h-full shadow-2xl", children: sidebarContent })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex-1 flex flex-col min-w-0 h-full", children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("header", { className: "h-14 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setSidebarOpen(true),
                  "aria-label": "Abrir menu lateral",
                  className: "lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded cursor-pointer",
                  children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Menu, { className: "w-5 h-5" })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "min-w-0", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { className: "text-[14px] font-bold text-slate-900 truncate", children: cadastro.comuns.nomeCertidao.trim() || "Novo Estudante" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "text-[11.5px] text-slate-500 flex items-center gap-2 truncate tabular-nums", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: cadastro.comuns.cgm.trim() ? `CGM ${cadastro.comuns.cgm}` : "Sem CGM informado" }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { "aria-hidden": "true", children: "\xB7" }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "truncate", children: [
                    "Etapa ",
                    step,
                    " de 4: ",
                    STEP_LIST[step - 1].label
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
              !isStandalone && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "a",
                {
                  href: "/Documentos_SEED_PR_Offline.html",
                  download: "Documentos_SEED_PR_Offline.html",
                  title: "Baixar arquivo \xFAnico HTML+JS com os 5 PDFs embutidos para rodar offline no Linux Mint",
                  className: "hidden md:inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded transition-colors whitespace-nowrap shrink-0",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Download, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "HTML Offline" })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: handleLoadSample,
                  className: "inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Sparkles, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "hidden sm:inline", children: "Exemplo" })
                  ]
                }
              ),
              confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "inline-flex items-center gap-1.5 bg-red-50 border border-red-200 px-2 py-1 rounded", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-[11px] font-semibold text-red-800", children: "Limpar?" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: handleClearCurrent,
                    className: "px-2 py-0.5 text-[11px] font-semibold text-white bg-red-600 hover:bg-red-700 rounded cursor-pointer",
                    children: "Sim"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setConfirmClear(false),
                    className: "px-2 py-0.5 text-[11px] font-medium text-slate-700 bg-white border border-slate-300 rounded cursor-pointer",
                    children: "N\xE3o"
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => setConfirmClear(true),
                  className: "inline-flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.RotateCcw, { className: "w-3.5 h-3.5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "hidden sm:inline", children: "Limpar" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2.5 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2", children: STEP_LIST.map((s) => {
            const isCurrent = step === s.num;
            const isDone = step > s.num;
            return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => goToStep(s.num),
                className: `flex items-center gap-2 px-3 py-2 rounded border text-left transition-colors cursor-pointer ${isCurrent ? "bg-emerald-700 text-white border-emerald-700 shadow-xs" : isDone ? "bg-white text-emerald-900 border-emerald-300 hover:bg-emerald-50" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "span",
                    {
                      className: `w-5 h-5 rounded flex items-center justify-center font-mono text-[11px] font-bold shrink-0 ${isCurrent ? "bg-white/20 text-white" : isDone ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"}`,
                      children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Check, { className: "w-3.5 h-3.5" }) : s.num
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "text-xs font-semibold truncate", children: s.label })
                ]
              },
              s.num
            );
          }) }) }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("main", { ref: mainScrollRef, className: "flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-6", children: [
            step === 1 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              Etapa1ComunsForm,
              {
                comuns: cadastro.comuns,
                schoolDefaults,
                onChange: updateComuns,
                onSelectNivel: handleSelectNivel,
                onNextStep: () => goToStep(2),
                showValidation: showEtapa1Errors
              },
              cadastro.id
            ) }),
            step === 2 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "max-w-4xl mx-auto space-y-5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md p-5 space-y-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-[11.5px] font-semibold uppercase tracking-wide text-emerald-700", children: "Etapa 2 de 4 \u2014 Sele\xE7\xE3o de Documento" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "text-lg font-bold text-slate-900", children: "Qual documento voc\xEA deseja preencher agora?" }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-[13px] text-slate-600", children: "Os dados preenchidos na Etapa 1 j\xE1 est\xE3o prontos e ser\xE3o inseridos automaticamente no documento escolhido, sem alterar o arquivo PDF original." })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bg-slate-50 border border-slate-200 rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap items-center gap-x-5 gap-y-1 text-slate-700", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "text-slate-900", children: "Estudante:" }),
                    " ",
                    cadastro.comuns.nomeCertidao.trim() || "N\xE3o informado"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "text-slate-900", children: "CGM:" }),
                    " ",
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-mono", children: cadastro.comuns.cgm.trim() || "\u2014" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "text-slate-900", children: "Escola:" }),
                    " ",
                    cadastro.comuns.escolaNome.trim() || "N\xE3o informada"
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => goToStep(1),
                    className: "text-xs font-semibold text-emerald-800 hover:text-emerald-950 cursor-pointer whitespace-nowrap",
                    children: "Editar dados comuns"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: DOC_ORDER.map((docKey) => {
                const meta = DOC_CATALOG[docKey];
                const selected = activeDoc === docKey;
                return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "div",
                  {
                    onClick: () => handleSelectDoc(docKey),
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectDoc(docKey);
                      }
                    },
                    className: `p-5 rounded-md border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 bg-white ${selected ? "border-emerald-700 shadow-sm ring-1 ring-emerald-700/15" : "border-slate-200 hover:border-slate-300"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "space-y-3", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-start justify-between gap-3", children: [
                          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                            "div",
                            {
                              className: `p-2.5 rounded ${selected ? "bg-emerald-700 text-white" : "bg-slate-100 text-slate-600"}`,
                              children: DOC_ICONS[docKey]
                            }
                          ),
                          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "font-mono text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded", children: [
                            meta.pageCount,
                            " ",
                            meta.pageCount === 1 ? "p\xE1gina A4" : "p\xE1ginas A4"
                          ] })
                        ] }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h3", { className: "text-[15px] font-bold text-slate-900", children: meta.titulo }),
                          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-[12.5px] text-slate-600 mt-1 leading-relaxed", children: DOC_HIGHLIGHTS[docKey] })
                        ] })
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "pt-3 border-t border-slate-100 flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                          "button",
                          {
                            type: "button",
                            onClick: (e) => {
                              e.stopPropagation();
                              handleSelectDoc(docKey);
                              goToStep(3);
                            },
                            className: `inline-flex items-center gap-1.5 h-8 px-3 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${selected ? "bg-emerald-700 hover:bg-emerald-800 text-white" : "bg-slate-900 hover:bg-slate-800 text-white"}`,
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Preencher campos" }),
                              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowRight, { className: "w-3.5 h-3.5" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                          "button",
                          {
                            type: "button",
                            onClick: (e) => {
                              e.stopPropagation();
                              handleSelectDoc(docKey);
                              goToStep(4);
                            },
                            className: "inline-flex items-center gap-1 h-8 px-2.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded transition-colors cursor-pointer whitespace-nowrap",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Printer, { className: "w-3.5 h-3.5" }),
                              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Ir p/ impress\xE3o" })
                            ]
                          }
                        )
                      ] })
                    ]
                  },
                  docKey
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center justify-between pt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => goToStep(1),
                    className: "inline-flex items-center gap-2 h-10 px-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[13px] font-semibold rounded transition-colors cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowLeft, { className: "w-4 h-4" }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Voltar: Dados Comuns" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => goToStep(3),
                    className: "inline-flex items-center gap-2 h-10 px-5 bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-semibold rounded transition-colors cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
                        "Avan\xE7ar: Campos de ",
                        activeMeta.tituloCurto
                      ] }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowRight, { className: "w-4 h-4" })
                    ]
                  }
                )
              ] })
            ] }),
            step === 3 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "max-w-4xl mx-auto space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bg-emerald-50/70 border border-emerald-200 rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "p-2 rounded bg-emerald-700 text-white shrink-0", children: DOC_ICONS_SM[activeDoc] }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-emerald-800", children: "Etapa 3 de 4 \u2014 Campos Espec\xEDficos" }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "text-[14px] font-bold text-emerald-950 truncate", children: [
                      activeMeta.titulo,
                      " (",
                      activeMeta.pageCount,
                      " ",
                      activeMeta.pageCount === 1 ? "p\xE1gina" : "p\xE1ginas",
                      ")"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-2 shrink-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => goToStep(2),
                      className: "inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded cursor-pointer whitespace-nowrap",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowLeft, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Trocar documento" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => goToStep(4),
                      className: "inline-flex items-center gap-1.5 h-8 px-3.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded cursor-pointer whitespace-nowrap",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Ir para Impress\xE3o e PDF" }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowRight, { className: "w-3.5 h-3.5" })
                      ]
                    }
                  )
                ] })
              ] }),
              activeDoc === "ficha_saude" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                FichaSaudeSpecForm,
                {
                  data: cadastro.fichaSaude,
                  comuns: cadastro.comuns,
                  onChange: updateFichaSaude,
                  onNotify: showToast
                }
              ),
              activeDoc === "termo_imagem" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                TermoImagemSpecForm,
                {
                  data: cadastro.termoImagem,
                  onChange: updateTermoImagem,
                  onNotify: showToast
                }
              ),
              activeDoc === "termo_civico" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                TermoCivicoSpecForm,
                {
                  data: cadastro.termoCivico,
                  comuns: cadastro.comuns,
                  onChange: updateTermoCivico,
                  onChangeComuns: updateComuns
                }
              ),
              (activeDoc === "renovacao" || activeDoc === "matricula") && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                MatriculaSpecForm,
                {
                  mode: activeDoc,
                  comum: cadastro.matriculaComum,
                  extras: cadastro.matriculaExtras,
                  comuns: cadastro.comuns,
                  onChangeComum: updateMatriculaComum,
                  onChangeExtras: updateMatriculaExtras,
                  onNotify: showToast
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3 pt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => goToStep(2),
                    className: "inline-flex items-center gap-2 h-10 px-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-[13px] font-semibold rounded transition-colors cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowLeft, { className: "w-4 h-4" }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Voltar: Escolher Documento" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => goToStep(4),
                    className: "inline-flex items-center gap-2 h-10 px-5 bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-semibold rounded transition-colors cursor-pointer",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Avan\xE7ar para Etapa 4: Impress\xE3o e PDF" }),
                      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowRight, { className: "w-4 h-4" })
                    ]
                  }
                )
              ] })
            ] }),
            step === 4 && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "max-w-5xl mx-auto space-y-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md p-4 flex flex-wrap items-center justify-between gap-4 shadow-xs", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "p-2.5 rounded bg-emerald-700 text-white shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.FileText, { className: "w-5 h-5" }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "text-[11px] font-semibold uppercase tracking-wide text-emerald-700", children: "Etapa 4 de 4 \u2014 Confer\xEAncia, Impress\xE3o e PDF Original" }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h2", { className: "text-[15px] font-bold text-slate-900 truncate", children: activeMeta.titulo }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-xs text-slate-500", children: "Documento oficial intacto com apenas os campos preenchidos sobrepostos." })
                  ] })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "select",
                  {
                    "aria-label": "Trocar documento rapidamente",
                    value: activeDoc,
                    onChange: (e) => handleSelectDoc(e.target.value),
                    className: "h-9 px-2.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-emerald-700 cursor-pointer",
                    children: DOC_ORDER.map((docKey) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("option", { value: docKey, children: [
                      DOC_CATALOG[docKey].tituloCurto,
                      " (",
                      DOC_CATALOG[docKey].pageCount,
                      "p)"
                    ] }, docKey))
                  }
                ) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "bg-slate-200/75 border border-slate-300 rounded-md p-3", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                DocumentPreview,
                {
                  docType: activeDoc,
                  cadastro,
                  iframeRef: pdfFrameRef
                }
              ) }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "bg-white border border-slate-200 rounded-md p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => goToStep(3),
                      className: "inline-flex items-center gap-1.5 h-10 px-3.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.ArrowLeft, { className: "w-4 h-4" }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Editar campos" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => goToStep(2),
                      className: "inline-flex items-center gap-1.5 h-10 px-3.5 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded transition-colors cursor-pointer whitespace-nowrap",
                      children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Outro documento deste aluno" })
                    }
                  )
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-wrap items-center gap-2 shrink-0", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: handlePrint,
                      className: "inline-flex items-center gap-2 h-10 px-4 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Printer, { className: "w-4 h-4" }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { children: [
                          "Imprimir (",
                          activeMeta.pageCount,
                          "p A4)"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                    "button",
                    {
                      type: "button",
                      disabled: isGeneratingPdf,
                      onClick: handleGeneratePdf,
                      className: "inline-flex items-center gap-2 h-10 px-5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.FileDown, { className: "w-4 h-4" }),
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: isGeneratingPdf ? "Gerando PDF..." : "Baixar PDF Original Preenchido" })
                      ]
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("footer", {
            className: "bg-white border-t border-slate-200 px-4 sm:px-6 py-2 shrink-0",
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
              className: "max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-slate-500",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", {
                  children: [
                    "Criado por ",
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-semibold text-slate-700", children: "Professor Lucas Mercer Leniar" }),
                    " \xB7 ",
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("a", {
                      href: "https://www.lucasleniar.com.br",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "font-semibold text-emerald-700 hover:text-emerald-950",
                      style: { textDecoration: "underline", textUnderlineOffset: "2px" },
                      children: "www.lucasleniar.com.br"
                    })
                  ]
                }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", {
                  className: "text-[11px] text-slate-500",
                  children: "PDFs oficiais SEED-PR mantidos sem altera\xE7\xF5es"
                })
              ]
            })
          })
        ] }),
        toast && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
          "div",
          {
            role: "status",
            "aria-live": "polite",
            className: `fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded shadow-lg text-xs font-semibold border ${toast.kind === "error" ? "bg-red-700 text-white border-red-800" : "bg-slate-900 text-white border-slate-800"}`,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react5.Check, { className: "w-4 h-4 text-emerald-400 shrink-0" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: toast.message })
            ]
          }
        ),
        schoolModalOpen && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          SchoolDefaultsModal,
          {
            open: schoolModalOpen,
            defaults: schoolDefaults,
            onClose: () => setSchoolModalOpen(false),
            onSave: handleSaveSchoolDefaults
          }
        )
      ] })
    ] });
  }
  __name(App, "App");

  // src/main.tsx
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  class AppErrorBoundary extends import_react6.Component {
    constructor(props) {
      super(props);
      this.state = { error: null };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    render() {
      if (this.state.error) {
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
          style: { padding: "24px", maxWidth: "640px", margin: "40px auto", fontFamily: "system-ui, sans-serif", background: "#fff", border: "1px solid #fecaca", borderRadius: "8px", color: "#7f1d1d" },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { style: { fontSize: "16px", fontWeight: 700, marginBottom: "8px" }, children: "Erro ao renderizar o sistema" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("pre", { style: { fontSize: "12px", whiteSpace: "pre-wrap", background: "#fef2f2", padding: "12px", borderRadius: "4px" }, children: String(this.state.error && (this.state.error.stack || this.state.error.message || this.state.error)) })
            ]
          })
        });
      }
      return this.props.children;
    }
  }
  function mountSeedPrApp() {
    try {
      const container = document.getElementById("root");
      if (!container) return;
      window.__SEEDPR_MOUNTED__ = true;
      (0, import_client.createRoot)(container).render(
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AppErrorBoundary, {
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(App, {})
        })
      );
    } catch (err) {
      const container = document.getElementById("root");
      if (container) {
        container.innerHTML = '<div style="padding:24px;max-width:640px;margin:40px auto;font-family:system-ui,sans-serif;background:#fff;border:1px solid #fecaca;border-radius:8px;color:#7f1d1d"><strong>Erro ao iniciar o sistema:</strong><pre style="margin-top:8px;white-space:pre-wrap;font-size:12px">' + String(err && (err.stack || err.message || err)).replace(/</g, "&lt;") + "</pre></div>";
      }
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountSeedPrApp);
  } else {
    mountSeedPrApp();
  }
})();
