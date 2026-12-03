var SeedPrStamps = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/utils/stamps/index.ts
  var index_exports = {};
  __export(index_exports, {
    buildDocumentStamps: () => buildDocumentStamps,
    buildFichaSaudeStamps: () => buildFichaSaudeStamps,
    buildMatriculaStamps: () => buildMatriculaStamps,
    buildRenovacaoStamps: () => buildRenovacaoStamps,
    buildTermoCivicoStamps: () => buildTermoCivicoStamps,
    buildTermoImagemStamps: () => buildTermoImagemStamps,
    createPageStamper: () => createPageStamper
  });

  // src/types/documentos.ts
  function formatLocalDataExtenso(cidade, dataDDMMYYYY) {
    const meses = [
      "Janeiro",
      "Fevereiro",
      "Mar\xE7o",
      "Abril",
      "Maio",
      "Junho",
      "Julho",
      "Agosto",
      "Setembro",
      "Outubro",
      "Novembro",
      "Dezembro"
    ];
    const m = (dataDDMMYYYY || "").trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    const c = (cidade || "").trim();
    if (m) {
      const mesIdx = Number(m[2]) - 1;
      const mesNome = meses[mesIdx] || m[2];
      const dataExt = `${m[1]} de ${mesNome} de ${m[3]}`;
      return c ? `${c}, ${dataExt}` : dataExt;
    }
    if (c && dataDDMMYYYY.trim()) return `${c}, ${dataDDMMYYYY.trim()}`;
    return c || dataDDMMYYYY.trim();
  }
  function splitPhoneParts(phone) {
    const digits = (phone || "").replace(/\D/g, "");
    if (digits.length >= 10) {
      const ddd = digits.slice(0, 2);
      const rest = digits.slice(2);
      if (rest.length === 9) {
        return { ddd, numero: `${rest.slice(0, 5)}-${rest.slice(5)}` };
      }
      return { ddd, numero: `${rest.slice(0, 4)}-${rest.slice(4)}` };
    }
    return { ddd: "", numero: (phone || "").trim() };
  }
  function splitDateParts(date) {
    const digits = (date || "").replace(/\D/g, "");
    if (digits.length >= 8) {
      return { d: digits.slice(0, 2), m: digits.slice(2, 4), y: digits.slice(4, 8) };
    }
    const parts = (date || "").split("/");
    return {
      d: (parts[0] || "").trim(),
      m: (parts[1] || "").trim(),
      y: (parts[2] || "").trim()
    };
  }

  // src/utils/stamps/types.ts
  function createPageStamper() {
    const map = {};
    const ensure = (p) => {
      if (!map[p]) map[p] = [];
      return map[p];
    };
    return {
      page(pageIdx) {
        const list = ensure(pageIdx);
        return {
          mark(cx, y, size = 7.4) {
            list.push({
              x: cx,
              y,
              text: "X",
              size,
              align: "center",
              isMark: true
            });
          },
          text(x, y, raw, maxWidth, size = 8, opts) {
            const text = (raw || "").trim();
            if (!text) return;
            list.push({
              x,
              y,
              text,
              size,
              maxWidth,
              maxLines: opts?.maxLines ?? 1,
              lineHeight: opts?.lineHeight ?? size * 1.18,
              align: opts?.align ?? "left"
            });
          }
        };
      },
      result() {
        return map;
      }
    };
  }

  // src/utils/stamps/fichaSaudeStamps.ts
  function buildFichaSaudeStamps(cad) {
    const stamper = createPageStamper();
    const p = stamper.page(0);
    const c = cad.comuns;
    const f = cad.fichaSaude;
    p.text(25, 757.8, c.cgm, 46.5, 8);
    p.text(75.5, 757.8, c.nomeCertidao, 492, 8.2);
    p.text(25, 740.3, c.codInep, 46.5, 7.6);
    p.text(75.5, 740.3, c.nomeSocial, 492, 8.2);
    const filCoords = [
      { ndY: 723.94, nameY: 711.6, contactY: 690.5 },
      { ndY: 680.5, nameY: 668.2, contactY: 647 },
      { ndY: 637.06, nameY: 624.7, contactY: 603.5 },
      { ndY: 593.59, nameY: 581.3, contactY: 560.1 }
    ];
    c.filiacoes.forEach((fil, idx) => {
      const fc = filCoords[idx];
      if (fil.naoDeclarada) {
        p.mark(63.6, fc.ndY, 7);
      } else {
        p.text(25, fc.nameY, fil.nome, 542, 8);
        p.text(25, fc.contactY, fil.email, 239, 7.6);
        p.text(269.5, fc.contactY, fil.celular, 90, 7.8);
        p.text(364.2, fc.contactY, fil.comercial, 94, 7.8);
        p.text(463.6, fc.contactY, fil.recado, 104, 7.8);
      }
    });
    p.text(25, 538.4, f.emergencia.nome, 239, 7.8);
    p.text(269.5, 538.4, f.emergencia.celular, 90, 7.8);
    p.text(364.2, 538.4, f.emergencia.comercial, 94, 7.8);
    p.text(463.6, 538.4, f.emergencia.recado, 104, 7.8);
    if (f.possuiPlanoSaude === "nao") {
      p.mark(130.72, 508.27);
    } else if (f.possuiPlanoSaude === "sim") {
      p.mark(130.72, 499.15);
      p.text(176.2, 498.6, f.planoSaudeQual, 183, 7.8);
      p.text(364, 498.6, f.planoSaudeContatoCarteira, 95, 7.2);
    }
    p.text(464, 498.6, f.tipoSanguineo, 104, 8.2);
    if (f.medicamentoContinuo === "nao") {
      p.mark(130.72, 483.91);
    } else if (f.medicamentoContinuo === "sim") {
      p.mark(130.72, 474.79);
      p.text(176.2, 480.2, f.medicamentoQuais, 139, 7.4, {
        maxLines: 2,
        lineHeight: 8.6
      });
      if (f.autorizaMinistrarMedicamento === "nao") {
        p.mark(468.76, 488.95, 7);
      } else if (f.autorizaMinistrarMedicamento === "sim") {
        p.mark(499.36, 488.95, 7);
      }
    }
    if (f.vacinacaoEmDia === "nao") {
      p.mark(192.64, 432.43);
    } else if (f.vacinacaoEmDia === "sim") {
      p.mark(193, 423.31);
    }
    if (f.esquemaVacinalAtualizado === "nao") {
      p.mark(380.49, 432.43);
    } else if (f.esquemaVacinalAtualizado === "sim") {
      p.mark(380.85, 423.31);
    }
    if (f.realizouCirurgias === "nao") {
      p.mark(142.12, 412.73);
    } else if (f.realizouCirurgias === "sim") {
      p.mark(142.48, 403.61);
      p.text(176.2, 404, f.cirurgiasQuais, 392, 7.8);
    }
    if (f.alergico === "nao") {
      p.mark(142.12, 377.09);
    } else if (f.alergico === "sim") {
      p.mark(142.48, 367.97);
      if (f.alergiaAlimentos) {
        p.mark(231.48, 389.93, 6.8);
        p.text(320, 384.6, f.alergiaAlimentosQuais, 248, 7.6);
      }
      if (f.alergiaMedicamentos) {
        p.mark(231.02, 372.05, 6.6);
        p.text(320, 367.2, f.alergiaMedicamentosQuais, 248, 7.6);
      }
      if (f.alergiaOutras) {
        p.mark(231.86, 353.81, 6.6);
        p.text(320, 351.2, f.alergiaOutrasQuais, 248, 7.6);
      }
    }
    p.text(25, 332.4, f.alergiaObservacoes, 542, 7.4, {
      maxLines: 2,
      lineHeight: 8.2
    });
    const dc = f.doencasCronicas;
    if (dc.asmaBronquite) p.mark(29.66, 300.41);
    if (dc.riniteAlergica) p.mark(97.08, 300.41);
    if (dc.cardiopatia) p.mark(158.99, 300.41);
    if (dc.convulsaoNeurologica) p.mark(210.46, 300.41);
    if (dc.obesidade) p.mark(324.69, 300.41);
    if (dc.doencaTireoide) p.mark(379.05, 300.41);
    if (dc.epilepsia) p.mark(457.42, 300.41);
    if (dc.hemofiliaSangue) {
      p.mark(29.66, 288.05);
      p.text(133, 288.6, dc.hemofiliaQuais, 60, 6.6);
    }
    if (dc.hipertensaoArterial) p.mark(200.67, 288.05);
    if (dc.diabetes) p.mark(281.77, 288.05);
    if (dc.transtornosPsicologicos) {
      p.mark(328.93, 288.05);
      p.text(437.5, 288.6, dc.transtornosQuais, 130, 6.6);
    }
    if (dc.intoleranciaLactose) p.mark(29.66, 275.69);
    if (dc.doencaCeliaca) p.mark(117.14, 275.69);
    if (dc.outras) {
      p.mark(182.42, 275.69);
      p.text(235.5, 275.8, dc.outrasQuais, 332, 7);
    }
    p.text(25, 258.8, dc.observacoes, 542, 7.4, {
      maxLines: 2,
      lineHeight: 8
    });
    const def = f.deficiencias;
    if (def.visual) {
      p.mark(29.66, 228.53);
      p.text(116, 228.5, def.visualEspecifique, 452, 7.4);
    }
    if (def.auditiva) {
      p.mark(29.66, 216.14);
      p.text(116, 216.1, def.auditivaEspecifique, 452, 7.4);
    }
    if (def.fisica) {
      p.mark(29.66, 203.78);
      p.text(116, 203.8, def.fisicaEspecifique, 452, 7.4);
    }
    if (def.outra) {
      p.mark(29.66, 191.42);
      p.text(116, 191.4, def.outraEspecifique, 452, 7.4);
    }
    if (def.restricaoAtividadeFisica === "nao") {
      p.mark(181.24, 177.14);
    } else if (def.restricaoAtividadeFisica === "sim") {
      p.mark(181.24, 168.02);
      p.text(226.5, 173, def.restricaoTipo, 134, 7.2, {
        maxLines: 2,
        lineHeight: 8.4
      });
    }
    p.text(39, 130.5, c.responsavelNome, 255, 8);
    p.text(83.5, 120.3, c.escolaNome, 220, 8);
    p.text(124.4, 73.2, formatLocalDataExtenso(c.localCidade, c.dataDocumento), 198, 7.8, {
      align: "center"
    });
    p.text(380, 70.2, c.responsavelNome, 148, 7);
    p.text(374, 62.2, c.responsavelCpf, 152, 7.2);
    return stamper.result();
  }

  // src/utils/stamps/matriculaStamps.ts
  function buildMatriculaStamps(cad) {
    const stamper = createPageStamper();
    const c = cad.comuns;
    const m = cad.matriculaComum;
    const x = cad.matriculaExtras;
    for (let pi = 0; pi < 9; pi++) {
      stamper.page(pi).text(150, 720.8, c.escolaNome, 420, 8.6);
    }
    const p1 = stamper.page(0);
    p1.text(25, 673, c.nomeCertidao, 545, 8.6);
    p1.text(142, 656.8, c.nomeSocial, 288, 8.2);
    p1.text(468, 657.5, c.cgm, 102, 8.2);
    p1.text(468, 643.5, c.codInep, 102, 8);
    const dn = splitDateParts(c.dataNascimento);
    if (dn.d) p1.text(165, 630, dn.d, 22, 8, { align: "center" });
    if (dn.m) p1.text(194, 630, dn.m, 24, 8, { align: "center" });
    if (dn.y) p1.text(226, 630, dn.y, 30, 8, { align: "center" });
    if (c.sexo === "feminino") p1.mark(301.5, 628.8);
    if (c.sexo === "masculino") p1.mark(301.5, 615);
    if (c.estadoCivil === "solteiro") p1.mark(445.5, 628.8);
    if (c.estadoCivil === "casado") p1.mark(505.5, 628.8);
    if (c.estadoCivil === "divorciado") p1.mark(446, 615);
    if (c.estadoCivil === "viuvo") p1.mark(517, 615);
    if (c.estadoCivil === "outro") {
      p1.mark(445.5, 601.8);
      p1.text(490, 601.8, c.estadoCivilOutro, 84, 7.6);
    }
    if (c.irmaoGemeo === "sim") p1.mark(151.5, 615);
    if (c.irmaoGemeo === "nao") p1.mark(206, 615);
    if (c.bolsaFamilia) p1.mark(33, 601.8);
    if (c.peDeMeia) p1.mark(230.5, 601.8);
    p1.text(60, 588.8, c.emailPessoal || c.emailInstitucional, 370, 8);
    const fEst = splitPhoneParts(c.telefone);
    if (fEst.ddd) p1.text(478.5, 588.8, fEst.ddd, 16, 7.6, { align: "center" });
    p1.text(492, 588.8, fEst.numero, 82, 7.8);
    if (m.autodeclaracaoOrientado) p1.mark(32.5, 560.8);
    if (m.corRaca === "amarelo") p1.mark(33, 533.8);
    if (m.corRaca === "branco") p1.mark(33, 519.8);
    if (m.corRaca === "pardo") p1.mark(105, 533.8);
    if (m.corRaca === "preto") p1.mark(105, 519.8);
    if (m.corRaca === "indigena") {
      p1.mark(221, 527.8);
      if (m.indigenaEtnia === "guarani") p1.mark(301.5, 533.8);
      if (m.indigenaEtnia === "kaingang") p1.mark(301.5, 519.8);
      if (m.indigenaEtnia === "xeta") p1.mark(401.5, 533.8);
      if (m.indigenaEtnia === "xokleng") p1.mark(402.5, 519.8);
      if (m.indigenaEtnia === "outro") {
        p1.mark(451.5, 533.8);
        p1.text(500, 534.5, m.indigenaOutro, 70, 7.4);
      }
    }
    if (m.corRaca === "quilombo") {
      p1.mark(39, 506.7);
      p1.text(38, 494.6, m.quilomboQual, 140, 7.4);
    }
    if (m.corRaca === "tradicional") {
      p1.mark(229, 506.7);
      p1.text(225, 494.6, m.tradicionalQual, 214, 7.4);
    }
    if (m.corRaca === "nao_declarar") p1.mark(496.5, 506.7);
    if (m.certidaoTipo === "nascimento") {
      p1.mark(106.5, 459.8);
      if (m.certidaoModelo === "antigo") {
        p1.mark(204.5, 466.8);
        p1.text(309, 467.5, m.certidaoNumero, 50, 7.2);
        p1.text(421, 467.5, m.certidaoFolha, 46, 7.2);
        p1.text(510, 467.5, m.certidaoLivro, 52, 7.2);
      } else if (m.certidaoModelo === "novo") {
        p1.mark(204.5, 452.8);
        p1.text(342, 452.8, m.certidaoMatricula, 224, 7.6);
      }
      p1.text(165, 437.5, m.cartorioNome, 350, 7.6);
      p1.text(186, 422.8, m.cartorioMunicipio, 320, 7.6);
      p1.text(534, 423.5, m.cartorioUf, 24, 7.6);
      p1.text(203, 410.5, m.nascimentoMunicipio, 304, 7.6);
      p1.text(534, 410.5, m.nascimentoUf, 24, 7.6);
      if (m.nacionalidade === "brasileira") p1.mark(159.5, 395.8);
      if (m.nacionalidade === "brasileira_exterior") p1.mark(228, 395.8);
      if (m.nacionalidade === "outra") {
        p1.mark(395, 395.8);
        p1.text(434, 396.5, m.nacionalidadeOutra, 96, 7.4);
      }
    } else if (m.certidaoTipo === "casamento") {
      p1.mark(107.5, 375.8);
      if (m.certidaoModelo === "antigo") {
        p1.mark(204.5, 381.8);
        p1.text(309, 382.5, m.certidaoNumero, 50, 7.2);
        p1.text(421, 382.5, m.certidaoFolha, 46, 7.2);
        p1.text(510, 382.5, m.certidaoLivro, 52, 7.2);
      } else if (m.certidaoModelo === "novo") {
        p1.mark(204.5, 368.8);
        p1.text(364, 369.5, m.certidaoMatricula, 195, 7.4);
      }
      p1.text(196, 355.5, m.cartorioNome, 348, 7.6);
      p1.text(184, 340.8, m.cartorioMunicipio, 322, 7.6);
      p1.text(530, 341.5, m.cartorioUf, 24, 7.6);
      p1.text(196, 327.5, m.nascimentoMunicipio, 310, 7.6);
      p1.text(530, 327.5, m.nascimentoUf, 24, 7.6);
      if (m.paisNascimento === "brasil") p1.mark(204.5, 312.8);
      if (m.paisNascimento === "outro") {
        p1.mark(324, 312.8);
        p1.text(362, 313.5, m.paisNascimentoOutro, 188, 7.4);
      }
      if (m.nacionalidade === "brasileira") p1.mark(159.5, 298.8);
      if (m.nacionalidade === "brasileira_exterior") p1.mark(228, 298.8);
      if (m.nacionalidade === "outra") {
        p1.mark(395, 298.8);
        p1.text(460, 299.5, m.nacionalidadeOutra, 92, 7.4);
      }
    }
    if (m.estrangeiroDocsBr === "nao") {
      p1.mark(274, 278.8);
    } else if (m.estrangeiroDocsBr === "sim") {
      p1.mark(315, 278.8);
      p1.text(406, 279.5, m.rneRnm, 60, 7.2);
      p1.text(510, 286.5, m.rneEmissor, 50, 7);
      p1.text(497, 271.5, m.rneData, 60, 7);
    }
    p1.text(76, 258.5, m.rgNumero, 114, 7.8);
    p1.text(216, 258.5, m.rgUf, 26, 7.6);
    p1.text(310, 258.5, m.rgEmissor, 68, 7.6);
    const rgD = splitDateParts(m.rgDataEmissao);
    if (rgD.d) p1.text(493, 259, rgD.d, 18, 7, { align: "center" });
    if (rgD.m) p1.text(520, 259, rgD.m, 18, 7, { align: "center" });
    if (rgD.y) p1.text(552, 259, rgD.y, 26, 7, { align: "center" });
    p1.text(76, 245, m.cinNumero, 114, 7.8);
    p1.text(216, 245, m.cinUf, 26, 7.6);
    p1.text(310, 245, m.cinEmissor, 68, 7.6);
    const cinD = splitDateParts(m.cinDataValidade);
    if (cinD.d) p1.text(496, 245.5, cinD.d, 18, 7, { align: "center" });
    if (cinD.m) p1.text(521, 245.5, cinD.m, 18, 7, { align: "center" });
    if (cinD.y) p1.text(553, 245.5, cinD.y, 26, 7, { align: "center" });
    p1.text(76, 230.5, m.cpfEstudante, 80, 7.6);
    p1.text(236, 230.5, m.tituloEleitor, 166, 7.6);
    p1.text(437, 230.5, m.tituloZona, 36, 7.6);
    p1.text(512, 230.5, m.tituloSecao, 58, 7.6);
    p1.text(130, 216.5, m.reservista, 82, 7.4);
    p1.text(271, 216.5, m.passaporte, 118, 7.4);
    p1.text(476, 216.5, m.cadunicoEstudante, 94, 7.4);
    p1.text(117, 202.5, m.ctpsNumero, 80, 7.4);
    p1.text(230, 202.5, m.ctpsSerie, 54, 7.4);
    p1.text(308, 202.5, m.ctpsUf, 24, 7.4);
    p1.text(444, 202.5, m.cartaoSus, 126, 7.4);
    if (m.vacinacaoComprovacao === "sim") p1.mark(381, 181.8);
    if (m.vacinacaoComprovacao === "nao") p1.mark(420, 181.8);
    if (m.vacinacaoComprovacao === "nao_se_aplica") p1.mark(458.5, 181.8);
    const f1 = c.filiacoes[0];
    if (f1.naoDeclarada) {
      p1.mark(112.5, 131.8);
    } else {
      p1.text(78, 145.5, f1.nome, 488, 8);
      p1.text(80, 116.5, f1.cinRg, 110, 7.6);
      p1.text(242, 116.5, f1.cpf, 144, 7.6);
      p1.text(482, 116.5, f1.cadunicoNis, 84, 7.4);
      const w1 = splitPhoneParts(f1.celular);
      if (w1.ddd) p1.text(127.5, 102.5, w1.ddd, 16, 7.4, { align: "center" });
      p1.text(142, 102.5, w1.numero, 100, 7.6);
      const c1 = splitPhoneParts(f1.comercial);
      if (c1.ddd) p1.text(359.5, 102.5, c1.ddd, 16, 7.4, { align: "center" });
      p1.text(374, 102.5, c1.numero, 92, 7.6);
      p1.text(508, 102.5, f1.ramal, 56, 7.4);
      const r1 = splitPhoneParts(f1.recado);
      if (r1.ddd) p1.text(115.5, 88.5, r1.ddd, 16, 7.4, { align: "center" });
      p1.text(130, 88.5, r1.numero, 110, 7.6);
      if (f1.profissaoNaoDeclarada) {
        p1.mark(470, 87.8);
      } else {
        p1.text(302, 88.5, f1.profissao, 148, 7.6);
      }
      if (f1.autorizaMensagensSeed) p1.mark(31.5, 74.8);
      if (f1.autorizaAreaAluno) p1.mark(31.5, 60.8);
    }
    const p2 = stamper.page(1);
    const stampFilP2 = (fil, cfg) => {
      if (fil.naoDeclarada) {
        p2.mark(112.5, cfg.ndY);
        return;
      }
      p2.text(78, cfg.nomeY + 0.7, fil.nome, 488, 8);
      p2.text(84, cfg.docY + 0.7, fil.cinRg, 112, 7.6);
      p2.text(248, cfg.docY + 0.7, fil.cpf, 94, 7.6);
      p2.text(435, cfg.docY + 0.7, fil.cadunicoNis, 128, 7.4);
      const w = splitPhoneParts(fil.celular);
      if (w.ddd) p2.text(127, cfg.telY + 0.7, w.ddd, 16, 7.4, { align: "center" });
      p2.text(142, cfg.telY + 0.7, w.numero, 112, 7.6);
      const cm = splitPhoneParts(fil.comercial);
      if (cm.ddd) p2.text(373.5, cfg.telY + 0.7, cm.ddd, 16, 7.4, { align: "center" });
      p2.text(388, cfg.telY + 0.7, cm.numero, 94, 7.6);
      p2.text(522, cfg.telY + 0.7, fil.ramal, 42, 7.4);
      const r = splitPhoneParts(fil.recado);
      if (r.ddd) p2.text(114.5, cfg.recY + 0.7, r.ddd, 16, 7.4, { align: "center" });
      p2.text(129, cfg.recY + 0.7, r.numero, 128, 7.6);
      if (fil.profissaoNaoDeclarada) {
        p2.mark(475.5, cfg.recY);
      } else {
        p2.text(326, cfg.recY + 0.7, fil.profissao, 130, 7.6);
      }
      p2.text(60, cfg.emailY + 0.7, fil.email, 480, 7.6);
      if (fil.autorizaMensagensSeed) p2.mark(30.5, cfg.wppY);
      if (fil.autorizaAreaAluno) p2.mark(30.5, cfg.areaY);
    };
    stampFilP2(c.filiacoes[1], {
      nomeY: 688.8,
      ndY: 672.8,
      docY: 656.8,
      telY: 643.2,
      recY: 629.3,
      emailY: 614.8,
      wppY: 601.8,
      areaY: 588.8
    });
    stampFilP2(c.filiacoes[2], {
      nomeY: 574.8,
      ndY: 561.8,
      docY: 547.8,
      telY: 534.2,
      recY: 520.3,
      emailY: 506.8,
      wppY: 492.8,
      areaY: 479.8
    });
    stampFilP2(c.filiacoes[3], {
      nomeY: 466.8,
      ndY: 452.8,
      docY: 436.8,
      telY: 423.2,
      recY: 409.8,
      emailY: 395.8,
      wppY: 381.8,
      areaY: 368.8
    });
    p2.text(128, 341.5, c.responsavelNome, 430, 8.2);
    if (c.responsavelVinculo === "pai") p2.mark(168.5, 326.8);
    if (c.responsavelVinculo === "mae") p2.mark(212, 326.8);
    if (c.responsavelVinculo === "tutor") p2.mark(274, 326.8);
    if (c.responsavelVinculo === "proprio") p2.mark(359, 326.8);
    p2.text(472, 327.5, c.responsavelNis, 88, 7.4);
    p2.text(84, 313.5, c.responsavelRgCin, 118, 7.8);
    p2.text(254, 313.5, c.responsavelCpf, 134, 7.8);
    const fResp = splitPhoneParts(c.responsavelTelefone);
    if (fResp.ddd) p2.text(458, 313.5, fResp.ddd, 16, 7.6, { align: "center" });
    p2.text(474, 313.5, fResp.numero, 92, 7.8);
    p2.text(92, 300.5, c.responsavelEmail, 464, 7.8);
    if (c.guardaUnilateral) p2.mark(32, 284.8);
    if (c.paiMaeAutorizado) p2.mark(32, 270.8);
    if (c.processoGuarda) p2.mark(32, 257.8);
    p2.text(136, 229.8, c.rua, 434, 8);
    p2.text(42, 216.5, c.numero, 56, 7.8);
    p2.text(174, 216.5, c.complemento, 82, 7.6);
    p2.text(294, 216.5, c.bairro, 118, 7.8);
    p2.text(450, 216.5, c.cep, 116, 7.8);
    p2.text(72, 202.5, c.municipio, 268, 8);
    p2.text(367, 202.5, c.uf, 36, 7.8);
    if (c.zona === "urbana") p2.mark(452.5, 201.8);
    if (c.zona === "rural") p2.mark(510, 201.8);
    if (m.localDiferenciado === "nao") {
      p2.mark(113.5, 158.8);
    } else if (m.localDiferenciado === "sim") {
      p2.mark(114, 188.8);
      if (m.localDiferenciadoTipo === "assentamento") p2.mark(212, 188.8);
      if (m.localDiferenciadoTipo === "terra_indigena") p2.mark(211.5, 173.6);
      if (m.localDiferenciadoTipo === "quilombo") p2.mark(211.5, 158.8);
    }
    if (m.paisResidencia === "brasil") p2.mark(355.5, 188.8);
    if (m.paisResidencia === "outro") {
      p2.mark(354.5, 168.8);
      p2.text(392, 169.5, m.paisResidenciaOutro, 54, 7.2);
    }
    if (m.tipoConstrucao === "alvenaria") p2.mark(456.5, 158.8);
    if (m.tipoConstrucao === "madeira") p2.mark(456.5, 145.1);
    if (m.tipoConstrucao === "mista") p2.mark(456.5, 131.8);
    if (m.tipoConstrucao === "outro") p2.mark(456.5, 115.8);
    if (m.tipoConstrucao === "nao_declarou") p2.mark(456, 101.8);
    if (m.geoTipo === "energia") p2.mark(46, 131.8);
    if (m.geoTipo === "agua") p2.mark(135, 131.8);
    if (m.geoTipo === "nao_possui") {
      p2.mark(181.5, 131.8);
    } else if (m.geoTipo) {
      p2.text(140, 116.5, m.geoConcessionariaNumero, 110, 7.4);
    }
    if (m.situacaoMoradia === "proprio") p2.mark(266, 131.8);
    if (m.situacaoMoradia === "cedido") p2.mark(355.5, 131.8);
    if (m.situacaoMoradia === "alugado") p2.mark(266, 115.8);
    if (m.situacaoMoradia === "casa_lar") p2.mark(354.5, 115.8);
    if (m.situacaoMoradia === "pensionato") p2.mark(266, 101.8);
    if (m.situacaoMoradia === "hotel_social") p2.mark(355.5, 101.8);
    if (m.situacaoMoradia === "nao_declarou") p2.mark(266, 87.8);
    if (m.situacaoMoradia === "outro") {
      p2.mark(356, 87.8);
      p2.text(398, 88.5, m.situacaoMoradiaOutro, 46, 7.2);
    }
    if (m.tipoMoradia === "casa") p2.mark(30.5, 87.8);
    if (m.tipoMoradia === "coletiva") p2.mark(111, 87.8);
    if (m.tipoMoradia === "apartamento") p2.mark(167.5, 87.8);
    if (m.tipoMoradia === "comodo") p2.mark(30.5, 74.5);
    if (m.tipoMoradia === "nao_declarou") p2.mark(119.5, 74.5);
    if (m.tipoMoradia === "outro") {
      p2.mark(30.5, 61.6);
      p2.text(74, 61.6, m.tipoMoradiaOutro, 120, 7.4);
    }
    if (!m.servicos.naoDeclarou) {
      if (m.servicos.aguaEncanada) p2.mark(349, 74.5);
      if (m.servicos.iluminacaoPublica) p2.mark(445, 74.5);
      if (m.servicos.energiaEletrica) p2.mark(310, 61.6);
      if (m.servicos.esgoto) p2.mark(401, 61.6);
      if (m.servicos.coletaLixo) p2.mark(453, 61.6);
    }
    const p3 = stamper.page(2);
    const tj = m.transporteJustificativas;
    if (tj.naoUtiliza) {
      p3.mark(162.5, 614.8);
    } else {
      if (tj.acessibilidade) p3.mark(162.5, 688.8);
      if (tj.deficienciaLocomocao) p3.mark(162.5, 672.8);
      if (tj.fatoresRisco) p3.mark(162.5, 656.8);
      if (tj.distancia2km) p3.mark(162.5, 642.6);
      if (tj.obstaculosFisicos) p3.mark(162.5, 628.8);
      const v = m.transporteVeiculo;
      if (v === "onibus") p3.mark(83.5, 601.8);
      if (v === "microonibus") p3.mark(82, 588.7);
      if (v === "van") p3.mark(83.5, 575.2);
      if (v === "bicicleta") p3.mark(83.5, 561.8);
      if (v === "tracao_animal") p3.mark(83, 547.8);
      if (v === "barco_05") p3.mark(162.5, 601.8);
      if (v === "barco_06_15") p3.mark(358.5, 601.8);
      if (v === "barco_16_35") p3.mark(163, 588.7);
      if (v === "barco_35_mais") p3.mark(358.5, 588.7);
    }
    if (m.transporteAdaptado === "sim") p3.mark(484.5, 575.2);
    if (m.transporteAdaptado === "nao") p3.mark(484, 561.8);
    p3.text(184, 547.8, m.transporteObs, 378, 7.4);
    if (m.transporteAbdica === "sim") p3.mark(42, 507.8);
    if (m.transporteAbdica === "nao") p3.mark(96, 507.8);
    if (x.autorizaIndicadores === "sim") p3.mark(356, 466.8);
    if (x.autorizaIndicadores === "nao") p3.mark(395, 466.8);
    if (x.moradoresNaoDeclarado) {
      p3.mark(460, 437.1);
    } else {
      const mor = x.moradores;
      if (mor.pais.trim()) {
        p3.mark(160.5, 452.8);
        p3.text(208, 453.5, mor.pais, 22, 7.4);
      }
      if (mor.maes.trim()) {
        p3.mark(164, 437.1);
        p3.text(213, 437.8, mor.maes, 18, 7.4);
      }
      if (mor.avos.trim()) {
        p3.mark(164, 422.8);
        p3.text(206, 423.5, mor.avos, 28, 7.4);
      }
      if (mor.tios.trim()) {
        p3.mark(255, 452.8);
        p3.text(297, 453.5, mor.tios, 28, 7.4);
      }
      if (mor.irmaos.trim()) {
        p3.mark(255, 437.1);
        p3.text(309, 437.8, mor.irmaos, 22, 7.4);
      }
      if (mor.filhos.trim()) {
        p3.mark(255, 422.8);
        p3.text(305, 423.5, mor.filhos, 22, 7.4);
      }
      if (mor.conjuge.trim()) {
        p3.mark(357.5, 452.8);
        p3.text(407, 453.5, mor.conjuge, 20, 7.4);
      }
      if (mor.tutor.trim()) {
        p3.mark(356.5, 437.1);
        p3.text(409, 437.8, mor.tutor, 18, 7.4);
      }
      if (mor.outro.trim()) {
        p3.mark(356, 422.8);
        p3.text(393, 423.5, mor.outro, 54, 7.2);
      }
    }
    if (x.itensNaoDeclarado) {
      p3.mark(463, 389.3);
    } else {
      const it = x.itens;
      if (it.banheiro.trim()) {
        p3.mark(121.5, 409.8);
        p3.text(177, 410.5, it.banheiro, 16, 7.4);
      }
      if (it.televisao.trim()) {
        p3.mark(121.5, 395.8);
        p3.text(181, 396.5, it.televisao, 16, 7.4);
      }
      if (it.radio.trim()) {
        p3.mark(121.5, 381.6);
        p3.text(163, 382.3, it.radio, 16, 7.4);
      }
      if (it.geladeira.trim()) {
        p3.mark(121.5, 368.8);
        p3.text(181, 369.5, it.geladeira, 16, 7.4);
      }
      if (it.freezer.trim()) {
        p3.mark(214, 409.8);
        p3.text(266, 410.5, it.freezer, 22, 7.4);
      }
      if (it.celular.trim()) {
        p3.mark(214.5, 395.8);
        p3.text(264, 396.5, it.celular, 24, 7.4);
      }
      if (it.tablet.trim()) {
        p3.mark(214.5, 381.6);
        p3.text(262, 382.3, it.tablet, 24, 7.4);
      }
      if (it.bicicleta.trim()) {
        p3.mark(214.5, 368.8);
        p3.text(271, 369.5, it.bicicleta, 18, 7.4);
      }
      if (it.maquinaLavar.trim()) {
        p3.mark(299.5, 409.8);
        p3.text(395, 410.5, it.maquinaLavar, 20, 7.4);
      }
      if (it.computador.trim()) {
        p3.mark(299.5, 395.8);
        p3.text(372, 396.5, it.computador, 26, 7.4);
      }
      if (it.motocicleta.trim()) {
        p3.mark(299, 381.6);
        p3.text(367, 382.3, it.motocicleta, 20, 7.4);
      }
      if (it.automovel.trim()) {
        p3.mark(299.5, 368.8);
        p3.text(366, 369.5, it.automovel, 20, 7.4);
      }
    }
    if (x.rendaFamiliar === "sem_renda") p3.mark(40.5, 340.8);
    if (x.rendaFamiliar === "ate_1") p3.mark(40, 327.8);
    if (x.rendaFamiliar === "1_a_3") p3.mark(122.5, 340.8);
    if (x.rendaFamiliar === "3_a_5") p3.mark(123, 327.8);
    if (x.rendaFamiliar === "acima_5") p3.mark(255, 340.8);
    if (x.rendaFamiliar === "nao_declarou") p3.mark(255, 327.8);
    p3.text(416, 340.8, x.rendaObs, 148, 7.4);
    if (x.acessoInternet === "fibra") p3.mark(42, 299.8);
    if (x.acessoInternet === "cabo") p3.mark(42, 285.8);
    if (x.acessoInternet === "satelite") p3.mark(121.5, 299.8);
    if (x.acessoInternet === "radio") p3.mark(121.5, 285.8);
    if (x.acessoInternet === "movel") p3.mark(215, 299.8);
    if (x.acessoInternet === "publica") p3.mark(214.5, 285.8);
    if (x.acessoInternet === "compartilhada") p3.mark(299.5, 299.8);
    if (x.acessoInternet === "nao_possui") p3.mark(299.5, 285.8);
    if (x.acessoInternet === "nao_declarou") p3.mark(441, 292.8);
    if (x.origemRede === "est_pr") p3.mark(83, 257.8);
    if (x.origemRede === "mun_pr") p3.mark(83, 243.8);
    if (x.origemRede === "part_pr") p3.mark(83.5, 229.8);
    if (x.origemRede === "est_outro") p3.mark(240.5, 257.8);
    if (x.origemRede === "mun_outro") p3.mark(237, 243.8);
    if (x.origemRede === "part_outro") p3.mark(246, 229.8);
    if (x.origemRede === "federal") p3.mark(436.5, 257.8);
    if (x.origemRede === "exames") p3.mark(435.5, 243.8);
    if (x.origemRede === "encceja") p3.mark(435.5, 229.8);
    if (x.origemModalidade === "especial") p3.mark(42, 202.1);
    if (x.origemModalidade === "regular") p3.mark(42, 188.8);
    if (x.origemModalidade === "eja") p3.mark(42, 174.1);
    if (x.origemModalidade === "creche") p3.mark(42, 159);
    if (x.origemModalidade === "ed_infantil") p3.mark(41.5, 144.8);
    if (x.origemEtapa === "fund_iniciais") p3.mark(121.5, 202.1);
    if (x.origemEtapa === "fund_finais") p3.mark(121.5, 188.8);
    if (x.origemEtapa === "medio_regular") {
      p3.mark(121.5, 174.1);
      p3.mark(121, 159);
    }
    if (x.origemEtapa === "medio_profissional") {
      p3.mark(121.5, 174.1);
      p3.mark(180, 159);
      p3.text(266, 159.7, x.origemProfissionalEm, 76, 7.2);
    }
    if (x.origemEtapa === "subsequente") {
      p3.mark(163.5, 144.8);
      p3.text(238, 145.5, x.origemSubsequenteEm, 104, 7.2);
    }
    if (x.origemEtapa === "eja_fase1") p3.mark(255, 202.1);
    if (x.origemEtapa === "eja_fase2") p3.mark(255, 188.8);
    if (x.origemEtapa === "eja_medio") p3.mark(255, 174.1);
    if (x.origemCertificador === "exames_eja") p3.mark(358.5, 188.8);
    if (x.origemCertificador === "encceja") p3.mark(358.5, 174.1);
    if (x.origemCertificador === "enem") p3.mark(358.5, 159);
    if (x.origemCertificador === "outro") {
      p3.mark(359.5, 144.8);
      p3.text(404, 145.5, x.origemCertificadorOutro, 114, 7.2);
    }
    if (m.situacaoAnterior === "aprovado") p3.mark(40.5, 115.8);
    if (m.situacaoAnterior === "reprovado") p3.mark(40.5, 103.3);
    if (m.situacaoAnterior === "rep_frequencia") p3.mark(40.5, 87.8);
    if (m.situacaoAnterior === "desistente") p3.mark(40.5, 74.8);
    if (m.situacaoAnterior === "reclassificado") p3.mark(40.5, 60.8);
    if (m.situacaoAnterior === "classificado") p3.mark(164, 74.8);
    if (m.situacaoAnterior === "progressao") {
      p3.mark(164.5, 103.3);
      p3.text(352, 104, m.progressaoEm, 210, 7.4);
    }
    if (m.situacaoAnterior === "nao_frequentou") {
      p3.mark(255, 74.8);
      p3.text(468, 75.5, m.naoFrequentouUltimoAno, 58, 7.4);
    }
    if (m.situacaoAnterior === "concluinte_exames") p3.mark(165.5, 60.8);
    if (m.situacaoAnterior === "outro") {
      p3.mark(301.5, 60.8);
      p3.text(346, 61.5, m.situacaoAnteriorOutro, 216, 7.4);
    }
    const p4 = stamper.page(3);
    if (m.matriculaModalidade === "especial") p4.mark(36, 672.8);
    if (m.matriculaModalidade === "regular") p4.mark(36, 657.4);
    if (m.matriculaModalidade === "eja") p4.mark(36, 643.1);
    if (m.matriculaModalidade === "creche") p4.mark(36, 629.2);
    if (m.matriculaEtapa === "ed_infantil") p4.mark(122, 672.8);
    if (m.matriculaEtapa === "fund_iniciais") p4.mark(122, 657.4);
    if (m.matriculaEtapa === "fund_finais") p4.mark(122, 643.1);
    if (m.matriculaEtapa === "medio_regular") p4.mark(122, 629.2);
    if (m.matriculaEtapa === "medio_tecnico") {
      p4.mark(257.5, 672.8);
      p4.text(360, 673.5, m.matriculaCursoEm, 160, 7.6);
    }
    if (m.matriculaEtapa === "subsequente") {
      p4.mark(257.5, 657.4);
      p4.text(356, 658.1, m.matriculaCursoEm, 160, 7.6);
    }
    if (m.matriculaEtapa === "qualificacao") {
      p4.mark(257.5, 643.1);
      p4.text(354, 643.8, m.matriculaCursoEm, 160, 7.6);
    }
    if (m.matriculaEtapa === "eja_fase1") p4.mark(257.5, 629.2);
    if (m.matriculaEtapa === "eja_fase2") p4.mark(346, 629.2);
    if (m.matriculaEtapa === "eja_medio") p4.mark(435.5, 629.2);
    if (x.formaIngresso === "inicial") p4.mark(35.5, 602.8);
    if (x.formaIngresso === "renovada") p4.mark(35.5, 589.8);
    if (x.formaIngresso === "reclassificacao") p4.mark(35.5, 575.1);
    if (x.formaIngresso === "classificacao") p4.mark(164, 602.8);
    if (x.formaIngresso === "transf_online") p4.mark(164, 589.8);
    if (x.formaIngresso === "transf_fisica") p4.mark(164.5, 575.1);
    if (x.formaIngresso === "certificador") p4.mark(391, 602.8);
    if (x.formaIngresso === "classificatorio") p4.mark(389, 575.1);
    if (m.matriculaEtapa === "ed_infantil") p4.mark(36, 547.8);
    if (m.matriculaEtapa === "fund_iniciais") p4.mark(163, 547.8);
    if (m.matriculaEtapa === "fund_finais") p4.mark(342.5, 547.8);
    if (m.matriculaEtapa === "medio_regular") p4.mark(34.5, 533.8);
    if (m.matriculaEtapa === "medio_tecnico") {
      p4.mark(122.5, 533.8);
      p4.text(255, 534.5, m.matriculaCursoEm, 76, 7.2);
    }
    if (m.matriculaEtapa === "subsequente") {
      p4.mark(344, 533.8);
      p4.text(440, 534.5, m.matriculaCursoEm, 76, 7.2);
    }
    if (m.matriculaEtapa === "eja_fase1") p4.mark(34.5, 520.1);
    if (m.matriculaEtapa === "eja_fase2") p4.mark(163.5, 520.1);
    if (m.matriculaEtapa === "eja_medio") p4.mark(341.5, 520.1);
    if (c.turno === "manha") p4.mark(197.5, 506.8);
    if (c.turno === "tarde") p4.mark(270, 506.8);
    if (c.turno === "noite") p4.mark(336.5, 506.8);
    if (c.turno === "integral") p4.mark(396.5, 506.8);
    p4.text(140, 493.5, c.serie, 56, 7.6);
    p4.text(234, 493.5, c.turma, 20, 7.6);
    p4.text(328, 493.5, m.codCurso, 60, 7.6);
    p4.text(424, 493.5, m.obsCurso, 144, 7.4);
    const movYs4 = [466.8, 452.8, 436.8, 422.8, 409.8, 395.8, 381.8, 368.8, 354.8, 340.8, 326.8];
    m.movimentacoes.slice(0, 11).forEach((mov, idx) => {
      const y = movYs4[idx];
      if (mov.tipo === "remanejado") {
        p4.mark(36, y);
        p4.text(171, y + 0.7, mov.turma, 22, 7.2);
        p4.text(216, y + 0.7, mov.data, 64, 7.2);
      } else if (mov.tipo === "transferido") {
        p4.mark(325.5, y);
        p4.text(476, y + 0.7, mov.data, 66, 7.2);
      }
    });
    if (m.excecaoNivel === "fundamental") p4.mark(207.5, 189.8);
    if (m.excecaoNivel === "medio") p4.mark(328.5, 189.8);
    if (m.excecaoNivel === "medio_profissional") {
      p4.mark(41, 174.8);
      p4.text(162, 175.5, m.excecaoNivelTexto, 118, 7.2);
    }
    if (m.excecaoNivel === "subsequente") {
      p4.mark(291, 174.8);
      p4.text(358, 175.5, m.excecaoNivelTexto, 100, 7.2);
    }
    if (m.excecaoNivel === "eja") {
      p4.mark(467.5, 174.8);
      p4.text(497, 175.5, m.excecaoNivelTexto, 68, 7.2);
    }
    const excYs4 = [158.8, 144.8, 131.8, 115.8, 101.8, 87.8, 74.8];
    m.excecoes.slice(0, 7).forEach((exc, idx) => {
      const y = excYs4[idx];
      p4.text(140, y + 0.7, exc.disciplina, 188, 7.4);
      p4.text(384, y + 0.7, exc.serie, 44, 7.4);
      p4.text(468, y + 0.7, exc.turno, 94, 7.4);
    });
    p4.text(58, 60.8, m.excecaoObs, 504, 7.4);
    const p5 = stamper.page(4);
    if (m.cientePendenciaDocs) {
      p5.mark(28, 688.8);
      if (m.docsPendentes.certidaoNascimento) p5.mark(26.5, 656.8);
      if (m.docsPendentes.certidaoCasamento) p5.mark(26.5, 642.8);
      if (m.docsPendentes.rgCin) p5.mark(26.5, 628.8);
      if (m.docsPendentes.comprovanteResidencia) p5.mark(173.5, 656.8);
      if (m.docsPendentes.comprovanteVacinacao) p5.mark(173.5, 642.8);
      if (m.docsPendentes.historicoFundamental) p5.mark(173.5, 628.8);
      if (m.docsPendentes.cpfResponsavel) p5.mark(358, 656.8);
      if (m.docsPendentes.cpfEstudante) p5.mark(358, 642.8);
      if (m.docsPendentes.historicoMedio) p5.mark(358, 628.8);
    }
    if (m.cienteTratamentoDados) p5.mark(27.5, 607.8);
    if (m.cienteEmailEscola) p5.mark(27, 519.8);
    if (m.cienteRegimento) p5.mark(28, 478.8);
    if (m.cienteRevogacao) p5.mark(28.5, 434.8);
    if (m.cienteTermoImagem) p5.mark(28, 377.8);
    if (m.consAtividadesComplementares === "sim") p5.mark(28.5, 292.8);
    if (m.consAtividadesComplementares === "nao") p5.mark(79, 292.8);
    if (m.consAee === "sim") p5.mark(28.5, 264.8);
    if (m.consAee === "nao") p5.mark(79, 264.8);
    if (m.consParceiroEscola === "sim") p5.mark(28.5, 237.8);
    if (m.consParceiroEscola === "nao") p5.mark(79, 237.8);
    if (m.consCarteirinha === "sim") p5.mark(28.5, 202.8);
    if (m.consCarteirinha === "nao") p5.mark(79, 202.8);
    p5.text(133, 114.5, formatLocalDataExtenso(c.localCidade, c.dataDocumento), 210, 8, {
      align: "center"
    });
    const p6 = stamper.page(5);
    const aee = x.aee;
    const aeeTiposMap = {
      altas_habilidades: [40.5, 672.8],
      def_fisica: [40.5, 656.8],
      surdocegueira: [40.5, 642.8],
      visao_monocular: [40.5, 628.8],
      transtornos_mentais: [226.5, 672.8],
      baixa_visao: [226.5, 656.8],
      cegueira: [226.5, 642.8],
      def_intelectual: [226.5, 628.8],
      disturbios_aprendizagem: [226.5, 614.8],
      surdez_libras: [352, 672.8],
      def_multiplas: [351.5, 656.8],
      tea: [351.5, 642.8],
      def_auditiva: [351.5, 628.8]
    };
    for (const [k, [mx, my]] of Object.entries(aeeTiposMap)) {
      if (aee.tipos[k]) p6.mark(mx, my);
    }
    const avRows = [
      ["audiometria", 561.8],
      ["ingresso", 547.8],
      ["psicologica", 533.8],
      ["psicopedagogica", 520.1],
      ["biopsicossocial", 506.8],
      ["estudo_caso", 493.5],
      ["outra", 479.8]
    ];
    for (const [k, y] of avRows) {
      const item = aee.avaliacoes[k];
      if (item?.checked) {
        p6.mark(39.5, y);
        if (k === "outra" && aee.avaliacaoOutraTexto.trim()) {
          p6.text(85, y + 0.5, aee.avaliacaoOutraTexto, 118, 7);
        }
        if (item.data.trim()) p6.text(218, y + 0.5, item.data, 76, 7.2);
      }
    }
    const laudoRows = [
      ["fisioterapico", 561.8],
      ["medico", 547.8],
      ["neurologico", 533.8],
      ["oftalmologico", 520.1],
      ["outro", 506.8]
    ];
    for (const [k, y] of laudoRows) {
      const item = aee.laudos[k];
      if (item?.checked) {
        p6.mark(k === "neurologico" ? 306 : 307.5, y);
        if (k === "outro" && aee.laudoOutroTexto.trim()) {
          p6.text(350, y + 0.5, aee.laudoOutroTexto, 70, 7);
        }
        if (item.data.trim()) p6.text(448, y + 0.5, item.data, 88, 7.2);
      }
    }
    p6.text(364, 493.5, aee.laudoObsGeral, 198, 7.2, { maxLines: 2, lineHeight: 11 });
    const diagLeft = [
      ["ceg_acidente", 409.8],
      ["ceg_catarata", 395.8],
      ["ceg_desconhecido", 381.8],
      ["ceg_glaucoma", 368.8],
      ["ceg_retinose", 354.8],
      ["fis_distrofia", 326.8],
      ["fis_medular", 312.8],
      ["fis_desconhecido", 298.8],
      ["fis_neurologica", 284.8],
      ["fis_neuromuscular", 270.8],
      ["fis_paralisia", 257.8],
      ["mon_retina", 229.8],
      ["mon_cornea", 215.8],
      ["mon_glaucoma", 201.8],
      ["mon_infeccoes", 188.8],
      ["mon_congenitos", 172.8],
      ["mon_traumatismo", 158.8],
      ["mon_tumores", 144.8],
      ["int_desconhecido", 115.8],
      ["int_microcefalia", 101.8],
      ["int_down", 87.8],
      ["int_xfragil", 74.8]
    ];
    for (const [k, y] of diagLeft) {
      const d = aee.diagnosticos[k];
      if (d?.checked) {
        p6.mark(40.5, y);
        if (d.atendimento === "sim") p6.mark(183.5, y);
        if (d.atendimento === "nao") p6.mark(226.5, y);
      }
    }
    const diagRight = [
      ["bv_80_150", 409.8],
      ["bv_200_400", 395.8],
      ["bv_500_1000", 381.8],
      ["aud_leve", 354.8],
      ["aud_moderada", 340.8],
      ["aud_mod_severa", 326.8],
      ["aud_severa", 312.8],
      ["aud_profunda", 298.8],
      ["sur_moderada", 270.8],
      ["sur_mod_severa", 257.8],
      ["sur_severa", 243.8],
      ["sur_profunda", 229.8],
      ["da_discalculia", 201.8],
      ["da_dislalia", 188.8],
      ["da_dislexia", 172.8],
      ["da_disortografia", 158.8],
      ["da_tdah", 144.8],
      ["sc_desconhecido", 115.8],
      ["sc_anomalias", 101.8],
      ["sc_prematuridade", 87.8],
      ["sc_usher", 74.8]
    ];
    for (const [k, y] of diagRight) {
      const d = aee.diagnosticos[k];
      if (d?.checked) {
        p6.mark(268.5, y);
        if (d.atendimento === "sim") p6.mark(433, y);
        if (d.atendimento === "nao") p6.mark(473.5, y);
      }
    }
    p6.text(58, 60.8, aee.diagObs, 504, 7.4);
    const p7 = stamper.page(6);
    const tmRows = [
      ["tm_tod", 672.8],
      ["tm_esquizofrenia", 656.8],
      ["tm_psicose", 643.5],
      ["tm_conduta", 628.8]
    ];
    for (const [k, y] of tmRows) {
      const d = aee.diagnosticos[k];
      if (d?.checked) {
        p7.mark(33.5, y);
        if (d.atendimento === "sim") p7.mark(206.5, y);
        if (d.atendimento === "nao") p7.mark(249.5, y);
      }
    }
    const teaRows = [
      ["tea_autismo", 672.8],
      ["tea_asperger", 656.8]
    ];
    for (const [k, y] of teaRows) {
      const d = aee.diagnosticos[k];
      if (d?.checked) {
        p7.mark(292, y);
        if (d.atendimento === "sim") p7.mark(413, y);
        if (d.atendimento === "nao") p7.mark(494, y);
      }
    }
    p7.text(350, 643.5, aee.teaObsGeral, 210, 7.2, { maxLines: 2, lineHeight: 11 });
    if (aee.locomocao.cadeiraRodas) p7.mark(33.5, 601.8);
    if (aee.locomocao.muletas) p7.mark(33.5, 588.8);
    if (aee.locomocao.outros) {
      p7.mark(34.5, 574.8);
      p7.text(112, 575.5, aee.locomocao.outrosQuais, 126, 7.2);
    }
    if (aee.adaptacao.livrosAmpliados) p7.mark(247.5, 601.8);
    if (aee.adaptacao.reglete) p7.mark(376.5, 601.8);
    if (aee.adaptacao.soroba) p7.mark(445.5, 601.8);
    if (aee.adaptacao.braile) p7.mark(247.5, 588.8);
    if (aee.adaptacao.cadeirasAdaptadas) p7.mark(376.5, 588.8);
    if (aee.adaptacao.comunicacaoAlternativa) p7.mark(248.5, 574.8);
    const recAvMap = {
      auxilio_ledor: [35, 547.8],
      auxilio_transcricao: [35, 533.8],
      guia_interprete: [35, 519.8],
      leitura_labial: [35, 506.8],
      prova_braile: [35, 492.8],
      prova_lp_segunda_lingua: [35, 479.8],
      video_libras: [163.5, 547.8],
      prova_fonte_18: [163.5, 533.8],
      prova_fonte_24: [163.5, 519.8],
      cd_audio: [163.5, 506.8],
      nenhum: [163.5, 492.8]
    };
    for (const [k, [rx, ry]] of Object.entries(recAvMap)) {
      if (aee.recursosAvaliacao[k]) p7.mark(rx, ry);
    }
    if (aee.recursosHumanos.tradutorLibras) p7.mark(35, 452.8);
    if (aee.recursosHumanos.professorApoio) p7.mark(35, 438.8);
    if (aee.recursosHumanos.atendente) p7.mark(35, 422.8);
    p7.text(350, 453.5, aee.recursosHumanos.protocolo, 162, 7.4);
    p7.text(230, 438.8, aee.recursosHumanos.obs, 330, 7.2);
    const stampHorario = (h, ySeg, yTer, yQua) => {
      if (h.seg.trim()) {
        p7.mark(35.5, ySeg);
        p7.text(154, ySeg + 0.6, h.seg, 80, 7.2);
      }
      if (h.ter.trim()) {
        p7.mark(35.5, yTer);
        p7.text(146, yTer + 0.6, h.ter, 88, 7.2);
      }
      if (h.qua.trim()) {
        p7.mark(36.5, yQua);
        p7.text(152, yQua + 0.6, h.qua, 82, 7.2);
      }
      if (h.qui.trim()) {
        p7.mark(294, ySeg);
        p7.text(412, ySeg + 0.6, h.qui, 114, 7.2);
      }
      if (h.sex.trim()) {
        p7.mark(294.5, yTer);
        p7.text(412, yTer + 0.6, h.sex, 114, 7.2);
      }
      p7.text(274, yQua + 0.6, h.obs, 290, 7.2);
    };
    stampHorario(aee.horarioAee, 396.3, 382.3, 368.8);
    const clinBlocks = [
      { qY: 340.8, sY: 327.8, tY: 313.8, cY: 298.8 },
      { qY: 284.8, sY: 271.8, tY: 258.3, cY: 243.8 },
      { qY: 229.8, sY: 216.8, tY: 202.8, cY: 188.8 }
    ];
    aee.atendimentosClinicos.forEach((cl, idx) => {
      const b = clinBlocks[idx];
      p7.text(242, b.qY + 0.5, cl.qual, 320, 7.6);
      stampHorario(cl.horario, b.sY, b.tY, b.cY);
    });
    if (aee.sareh.naoRecebe) p7.mark(35, 158.8);
    if (aee.sareh.domicilio) {
      p7.mark(35, 144.8);
      p7.text(286, 132.5, aee.sareh.periodoDomiciliar, 260, 7.4);
      p7.text(58, 115.8, aee.sareh.obsDomiciliar, 504, 7.4);
    }
    if (aee.sareh.hospitalMesmo) p7.mark(34, 101.8);
    if (aee.sareh.hospitalOutro) p7.mark(35, 87.8);
    if (aee.sareh.hospitalMesmo || aee.sareh.hospitalOutro) {
      p7.text(262, 75.5, aee.sareh.periodoHospitalar, 260, 7.4);
      p7.text(58, 60.8, aee.sareh.obsHospitalar, 504, 7.4);
    }
    const p8 = stamper.page(7);
    const tr = x.trabalhador;
    const vincMap = {
      clt: [74.5, 688.8],
      autonomo: [125.5, 688.8],
      familiar: [218, 688.8],
      estagio_remunerado: [297, 688.8],
      informal: [472, 688.8],
      estagio_curricular: [86.5, 672.8],
      jovem_aprendiz: [221, 672.8]
    };
    if (tr.vinculo && vincMap[tr.vinculo]) {
      p8.mark(vincMap[tr.vinculo][0], vincMap[tr.vinculo][1]);
    }
    p8.text(358, 672.8, tr.vinculoObs, 206, 7.4);
    const atvMap = {
      administrativo: [115.5, 657.7],
      operacoes: [115.5, 643.2],
      comercial: [115.5, 628.6],
      financeiro: [115.5, 614.8],
      marketing: [203, 657.7],
      compras: [203, 643.2],
      pedagogica: [203, 628.6],
      saude: [202.5, 614.8],
      atendimento: [290.5, 657.7],
      rh: [297.5, 643.2],
      ti: [289, 628.6],
      midia: [290.5, 614.8],
      outro: [430.5, 637.8]
    };
    if (tr.atividade && atvMap[tr.atividade]) {
      p8.mark(atvMap[tr.atividade][0], atvMap[tr.atividade][1]);
      if (tr.atividade === "outro") p8.text(492, 638.5, tr.atividadeOutro, 74, 7.2);
    }
    const agMap = {
      ciee: [114, 601.8],
      gerar: [115.5, 588.8],
      iel: [115.5, 574.8],
      ceinee: [203, 601.8],
      nueep: [203, 588.8],
      isbet: [203, 574.8],
      cetef: [290.5, 601.8],
      pro_estagios: [290.5, 588.8],
      mais_estagios: [290, 574.8],
      central_estagios: [377, 601.8],
      super_estagios: [378, 588.8],
      outros: [377.5, 574.8]
    };
    if (tr.agenteIntegrador && agMap[tr.agenteIntegrador]) {
      p8.mark(agMap[tr.agenteIntegrador][0], agMap[tr.agenteIntegrador][1]);
      if (tr.agenteIntegrador === "outros") p8.text(426, 575.5, tr.agenteOutro, 136, 7.2);
    }
    const entMap = {
      ciee: [115.5, 561.8],
      senai: [115.5, 548.3],
      senac: [115.5, 534.2],
      senat: [203, 561.8],
      senar: [203, 548.3],
      sescoop: [203, 534.2],
      gerar: [290.5, 561.8],
      proa: [290.5, 548.3],
      guarda_mirim: [289.5, 534.2],
      outro: [375.5, 554.8]
    };
    if (tr.entidadeAprendiz && entMap[tr.entidadeAprendiz]) {
      p8.mark(entMap[tr.entidadeAprendiz][0], entMap[tr.entidadeAprendiz][1]);
      if (tr.entidadeAprendiz === "outro") p8.text(434, 555.5, tr.entidadeOutro, 128, 7.2);
    }
    p8.text(100, 506.8, tr.nomeFantasia, 464, 8);
    p8.text(90, 492.8, tr.razaoSocial, 474, 8);
    p8.text(56, 479.8, tr.cnpj, 136, 7.8);
    p8.text(284, 479.8, tr.inscricaoEstadual, 144, 7.8);
    p8.text(454, 479.8, tr.uf, 36, 7.8);
    p8.text(48, 466.8, tr.rua, 516, 8);
    p8.text(42, 453.5, tr.numero, 60, 7.8);
    p8.text(142, 453.5, tr.bairro, 220, 7.8);
    p8.text(438, 453.5, tr.complemento, 126, 7.6);
    p8.text(48, 437.5, tr.cep, 54, 7.8);
    p8.text(154, 437.5, tr.municipio, 410, 7.8);
    p8.text(58, 422.8, tr.email, 506, 7.8);
    const fTrab = splitPhoneParts(tr.telefone);
    if (fTrab.ddd) p8.text(74.5, 409.8, fTrab.ddd, 16, 7.4, { align: "center" });
    p8.text(88, 409.8, fTrab.numero, 62, 7.6);
    p8.text(192, 409.8, tr.gestor, 372, 7.8);
    const vigBlocks = [
      { iniY: 395.8, fimY: 381.8, obsY: 368.8 },
      { iniY: 326.8, fimY: 312.8, obsY: 299.8 },
      { iniY: 257.8, fimY: 243.8, obsY: 230.8 },
      { iniY: 188.8, fimY: 172.8, obsY: 159.8 },
      { iniY: 115.8, fimY: 101.8, obsY: 87.8 }
    ];
    tr.vigencias.slice(0, 5).forEach((vg, idx) => {
      const b = vigBlocks[idx];
      p8.text(212, b.iniY + 0.6, vg.dataInicial, 62, 7.4);
      p8.text(206, b.fimY + 0.6, vg.dataFinal, 64, 7.4);
      if (vg.entradaH) p8.text(416, b.iniY + 0.6, vg.entradaH, 16, 7.4, { align: "center" });
      if (vg.entradaM) p8.text(444, b.iniY + 0.6, vg.entradaM, 16, 7.4, { align: "center" });
      if (vg.saidaH) p8.text(413, b.fimY + 0.6, vg.saidaH, 16, 7.4, { align: "center" });
      if (vg.saidaM) p8.text(444, b.fimY + 0.6, vg.saidaM, 16, 7.4, { align: "center" });
      p8.text(54, b.obsY, vg.obs, 508, 7.4);
    });
    const p9 = stamper.page(8);
    const a3 = x.anexo3;
    const stampCursoRow = (item, y) => {
      p9.text(74, y + 0.6, item.curso, 166, 7.4);
      p9.text(286, y + 0.6, item.codigo, 42, 7.4);
      p9.text(366, y + 0.6, item.turma, 40, 7.4);
      p9.text(442, y + 0.6, item.turno, 38, 7.2);
      p9.text(500, y + 0.6, item.numero, 56, 7.4);
    };
    const atvYs = [656.9, 642.9, 628.9, 614.9, 601.8, 588.8, 574.8, 561.8];
    a3.atividades.slice(0, 8).forEach((it, i) => stampCursoRow(it, atvYs[i]));
    const progYs = [533.8, 519.8, 506.8, 492.8, 479.8, 466.8, 452.8, 436.9];
    a3.programas.slice(0, 8).forEach((it, i) => stampCursoRow(it, progYs[i]));
    const srmYs = [
      [409.8, 395.8],
      [381.8, 368.8],
      [354.8, 340.8],
      [326.8, 312.8],
      [298.8, 284.8],
      [270.8, 257.8]
    ];
    a3.salaRecursos.slice(0, 6).forEach((it, i) => {
      stampCursoRow(it, srmYs[i][0]);
      if (it.obs) p9.text(64, srmYs[i][1] + 0.5, it.obs, 496, 7.2);
    });
    const cpYs = [229.8, 215.8, 201.9, 188.8, 172.9];
    a3.celemPresencial.slice(0, 5).forEach((it, i) => stampCursoRow(it, cpYs[i]));
    const coYs = [144.9, 131.8, 115.9, 101.8, 87.8];
    a3.celemOnline.slice(0, 5).forEach((it, i) => stampCursoRow(it, coYs[i]));
    return stamper.result();
  }

  // src/utils/stamps/renovacaoStamps.ts
  function buildRenovacaoStamps(cad) {
    const stamper = createPageStamper();
    const c = cad.comuns;
    const m = cad.matriculaComum;
    for (let pi = 0; pi < 3; pi++) {
      stamper.page(pi).text(148, 721.8, c.escolaNome, 420, 8.6);
    }
    const p1 = stamper.page(0);
    p1.text(20, 672, c.nomeCertidao, 550, 8.6);
    p1.text(135, 655.8, c.nomeSocial, 290, 8.2);
    p1.text(462, 656.5, c.cgm, 108, 8.2);
    p1.text(462, 643.5, c.codInep, 108, 8);
    const dn = splitDateParts(c.dataNascimento);
    if (dn.d) p1.text(162, 630, dn.d, 22, 8, { align: "center" });
    if (dn.m) p1.text(189, 630, dn.m, 24, 8, { align: "center" });
    if (dn.y) p1.text(221, 630, dn.y, 30, 8, { align: "center" });
    if (c.sexo === "feminino") p1.mark(296.5, 628.8);
    if (c.sexo === "masculino") p1.mark(296.5, 615);
    if (c.estadoCivil === "solteiro") p1.mark(438, 628.8);
    if (c.estadoCivil === "casado") p1.mark(496.5, 628.8);
    if (c.estadoCivil === "divorciado") p1.mark(438, 615);
    if (c.estadoCivil === "viuvo") p1.mark(507, 615);
    if (c.estadoCivil === "outro") {
      p1.mark(438, 601.8);
      p1.text(480, 601.8, c.estadoCivilOutro, 94, 7.6);
    }
    if (c.irmaoGemeo === "sim") p1.mark(150, 615);
    if (c.irmaoGemeo === "nao") p1.mark(204, 615);
    if (c.bolsaFamilia) p1.mark(27, 601.8);
    if (c.peDeMeia) p1.mark(220.5, 601.8);
    p1.text(54, 589.8, c.emailPessoal || c.emailInstitucional, 370, 8);
    const foneEst = splitPhoneParts(c.telefone);
    if (foneEst.ddd) p1.text(470, 589.8, foneEst.ddd, 16, 7.6, { align: "center" });
    p1.text(484, 589.8, foneEst.numero, 90, 7.8);
    if (m.autodeclaracaoOrientado) p1.mark(27, 561.8);
    if (m.corRaca === "amarelo") p1.mark(27, 535.8);
    if (m.corRaca === "branco") p1.mark(27, 521.8);
    if (m.corRaca === "pardo") p1.mark(97.5, 535.8);
    if (m.corRaca === "preto") p1.mark(97.5, 521.8);
    if (m.corRaca === "indigena") {
      p1.mark(218, 529.8);
      if (m.indigenaEtnia === "guarani") p1.mark(296.5, 535.8);
      if (m.indigenaEtnia === "kaingang") p1.mark(296.5, 521.8);
      if (m.indigenaEtnia === "xeta") p1.mark(394.5, 535.8);
      if (m.indigenaEtnia === "xokleng") p1.mark(395.5, 521.8);
      if (m.indigenaEtnia === "outro") {
        p1.mark(444, 535.8);
        p1.text(493, 536.5, m.indigenaOutro, 78, 7.4);
      }
    }
    if (m.corRaca === "quilombo") {
      p1.mark(36.5, 508.7);
      p1.text(36, 496.8, m.quilomboQual, 138, 7.4);
    }
    if (m.corRaca === "tradicional") {
      p1.mark(225.5, 508.7);
      p1.text(222, 496.8, m.tradicionalQual, 210, 7.4);
    }
    if (m.corRaca === "nao_declarar") p1.mark(496.5, 508.7);
    if (m.certidaoTipo === "nascimento") {
      p1.mark(106, 462.8);
      if (m.certidaoModelo === "antigo") {
        p1.mark(202.5, 469.8);
        p1.text(305, 470.5, m.certidaoNumero, 50, 7.2);
        p1.text(414, 470.5, m.certidaoFolha, 46, 7.2);
        p1.text(508, 470.5, m.certidaoLivro, 52, 7.2);
      } else if (m.certidaoModelo === "novo") {
        p1.mark(202.5, 455.8);
        p1.text(336, 455.8, m.certidaoMatricula, 232, 7.6);
      }
      p1.text(165, 441.5, m.cartorioNome, 340, 7.6);
      p1.text(184, 426.8, m.cartorioMunicipio, 315, 7.6);
      p1.text(525, 427.5, m.cartorioUf, 24, 7.6);
      p1.text(201, 414.5, m.nascimentoMunicipio, 295, 7.6);
      p1.text(525, 414.5, m.nascimentoUf, 24, 7.6);
      if (m.nacionalidade === "brasileira") p1.mark(158.5, 400.8);
      if (m.nacionalidade === "brasileira_exterior") p1.mark(225, 400.8);
      if (m.nacionalidade === "outra") {
        p1.mark(388, 400.8);
        p1.text(427, 401.5, m.nacionalidadeOutra, 92, 7.4);
      }
    } else if (m.certidaoTipo === "casamento") {
      p1.mark(107, 380.8);
      if (m.certidaoModelo === "antigo") {
        p1.mark(202.5, 386.8);
        p1.text(305, 387.5, m.certidaoNumero, 50, 7.2);
        p1.text(414, 387.5, m.certidaoFolha, 46, 7.2);
        p1.text(508, 387.5, m.certidaoLivro, 52, 7.2);
      } else if (m.certidaoModelo === "novo") {
        p1.mark(202.5, 373.8);
        p1.text(364, 374.5, m.certidaoMatricula, 195, 7.4);
      }
      p1.text(200, 361.5, m.cartorioNome, 342, 7.6);
      p1.text(182, 346.8, m.cartorioMunicipio, 315, 7.6);
      p1.text(520, 347.5, m.cartorioUf, 24, 7.6);
      p1.text(196, 334.5, m.nascimentoMunicipio, 300, 7.6);
      p1.text(520, 334.5, m.nascimentoUf, 24, 7.6);
      if (m.paisNascimento === "brasil") p1.mark(202.5, 319.8);
      if (m.paisNascimento === "outro") {
        p1.mark(326.5, 319.8);
        p1.text(365, 320.5, m.paisNascimentoOutro, 184, 7.4);
      }
      if (m.nacionalidade === "brasileira") p1.mark(158.5, 305.8);
      if (m.nacionalidade === "brasileira_exterior") p1.mark(225, 305.8);
      if (m.nacionalidade === "outra") {
        p1.mark(388, 305.8);
        p1.text(454, 306.5, m.nacionalidadeOutra, 96, 7.4);
      }
    }
    if (m.estrangeiroDocsBr === "nao") {
      p1.mark(266, 286.8);
    } else if (m.estrangeiroDocsBr === "sim") {
      p1.mark(305.5, 286.8);
      p1.text(394, 287.5, m.rneRnm, 64, 7.2);
      p1.text(501, 293.5, m.rneEmissor, 50, 7);
      p1.text(488, 279.5, m.rneData, 60, 7);
    }
    p1.text(72, 267, m.rgNumero, 116, 7.8);
    p1.text(214, 267, m.rgUf, 26, 7.6);
    p1.text(306, 267, m.rgEmissor, 68, 7.6);
    const rgD = splitDateParts(m.rgDataEmissao);
    if (rgD.d) p1.text(491, 267.5, rgD.d, 18, 7.2, { align: "center" });
    if (rgD.m) p1.text(517, 267.5, rgD.m, 18, 7.2, { align: "center" });
    if (rgD.y) p1.text(548, 267.5, rgD.y, 26, 7, { align: "center" });
    p1.text(72, 253.5, m.cinNumero, 116, 7.8);
    p1.text(214, 253.5, m.cinUf, 26, 7.6);
    p1.text(306, 253.5, m.cinEmissor, 68, 7.6);
    const cinD = splitDateParts(m.cinDataValidade);
    if (cinD.d) p1.text(495, 254, cinD.d, 18, 7.2, { align: "center" });
    if (cinD.m) p1.text(520, 254, cinD.m, 18, 7.2, { align: "center" });
    if (cinD.y) p1.text(550, 254, cinD.y, 26, 7, { align: "center" });
    p1.text(72, 239.5, m.cpfEstudante, 82, 7.6);
    p1.text(233, 239.5, m.tituloEleitor, 160, 7.6);
    p1.text(429, 239.5, m.tituloZona, 36, 7.6);
    p1.text(503, 239.5, m.tituloSecao, 66, 7.6);
    p1.text(127, 226.5, m.reservista, 82, 7.4);
    p1.text(266, 226.5, m.passaporte, 115, 7.4);
    p1.text(468, 226.5, m.cadunicoEstudante, 102, 7.4);
    p1.text(110, 212.5, m.ctpsNumero, 84, 7.4);
    p1.text(226, 212.5, m.ctpsSerie, 54, 7.4);
    p1.text(304, 212.5, m.ctpsUf, 24, 7.4);
    p1.text(435, 212.5, m.cartaoSus, 134, 7.4);
    if (m.vacinacaoComprovacao === "sim") p1.mark(378, 191.8);
    if (m.vacinacaoComprovacao === "nao") p1.mark(416, 191.8);
    if (m.vacinacaoComprovacao === "nao_se_aplica") p1.mark(454, 191.8);
    p1.text(128, 157.8, c.rua, 442, 8);
    p1.text(36, 144.5, c.numero, 44, 7.8);
    p1.text(154, 144.5, c.complemento, 115, 7.8);
    p1.text(308, 144.5, c.bairro, 122, 7.8);
    p1.text(463, 144.5, c.cep, 106, 7.8);
    p1.text(68, 129.5, c.municipio, 312, 8);
    p1.text(407, 129.5, c.uf, 26, 7.8);
    if (c.zona === "urbana") p1.mark(476, 128.8);
    if (c.zona === "rural") p1.mark(532, 128.8);
    if (m.localDiferenciado === "nao") {
      p1.mark(97, 88.6);
    } else if (m.localDiferenciado === "sim") {
      p1.mark(97.5, 113.7);
      if (m.localDiferenciadoTipo === "assentamento") p1.mark(202.5, 108.7);
      if (m.localDiferenciadoTipo === "terra_indigena") p1.mark(202.5, 102.1);
      if (m.localDiferenciadoTipo === "quilombo") {
        p1.mark(202.5, 88.6);
        p1.text(297, 88.6, m.localDiferenciadoQuilomboQual, 160, 7.2);
      }
    }
    if (m.paisResidencia === "brasil") p1.mark(321.5, 108.7);
    if (m.paisResidencia === "outro") {
      p1.mark(370, 108.7);
      p1.text(412, 109.5, m.paisResidenciaOutro, 46, 7.2);
    }
    if (m.tipoConstrucao === "alvenaria") p1.mark(471, 88.6);
    if (m.tipoConstrucao === "madeira") p1.mark(471, 74.8);
    if (m.tipoConstrucao === "mista") p1.mark(471, 61.8);
    if (m.tipoConstrucao === "outro") p1.mark(471, 48.8);
    if (m.tipoConstrucao === "nao_declarou") p1.mark(470, 36.8);
    if (m.tipoMoradia === "casa") p1.mark(25.5, 61.8);
    if (m.tipoMoradia === "coletiva") p1.mark(86, 61.8);
    if (m.tipoMoradia === "apartamento") p1.mark(147.5, 61.8);
    if (m.tipoMoradia === "comodo") p1.mark(25.5, 48.8);
    if (m.tipoMoradia === "nao_declarou") p1.mark(86.5, 48.8);
    if (m.tipoMoradia === "outro") {
      p1.mark(27, 36.8);
      p1.text(70, 36.8, m.tipoMoradiaOutro, 174, 7.4);
    }
    if (m.situacaoMoradia === "proprio") p1.mark(259, 61.8);
    if (m.situacaoMoradia === "cedido") p1.mark(324.5, 61.8);
    if (m.situacaoMoradia === "alugado") p1.mark(396, 61.8);
    if (m.situacaoMoradia === "pensionato") p1.mark(259, 48.8);
    if (m.situacaoMoradia === "hotel_social") p1.mark(337, 48.8);
    if (m.situacaoMoradia === "outro") p1.mark(420, 48.8);
    if (m.situacaoMoradia === "casa_lar") p1.mark(259, 36.8);
    if (m.situacaoMoradia === "nao_declarou") p1.mark(362, 36.8);
    const p2 = stamper.page(1);
    if (m.geoTipo === "energia") p2.mark(51.5, 688.4);
    if (m.geoTipo === "agua") p2.mark(138, 688.4);
    if (m.geoTipo === "nao_possui") {
      p2.mark(183.5, 688.4);
    } else if (m.geoTipo) {
      p2.text(142, 672.5, m.geoConcessionariaNumero, 108, 7.4);
    }
    if (m.servicos.naoDeclarou) {
      p2.mark(452.5, 671.8);
    } else {
      if (m.servicos.aguaEncanada) p2.mark(352.5, 702.5);
      if (m.servicos.energiaEletrica) p2.mark(352.5, 688.4);
      if (m.servicos.coletaLixo) p2.mark(352.5, 671.8);
      if (m.servicos.esgoto) p2.mark(452.5, 688.4);
    }
    if (m.situacaoAnterior === "aprovado") p2.mark(36.5, 642.8);
    if (m.situacaoAnterior === "reprovado") p2.mark(36.5, 628.8);
    if (m.situacaoAnterior === "rep_frequencia") p2.mark(36.5, 614.8);
    if (m.situacaoAnterior === "desistente") p2.mark(36.5, 601.8);
    if (m.situacaoAnterior === "reclassificado") p2.mark(36.5, 589.8);
    if (m.situacaoAnterior === "classificado") p2.mark(171.5, 642.8);
    if (m.situacaoAnterior === "nao_frequentou") {
      p2.mark(170.5, 628.8);
      p2.text(302, 629.5, m.naoFrequentouUltimoAno, 40, 7.6);
    }
    if (m.situacaoAnterior === "progressao") {
      p2.mark(365.5, 642.8);
      p2.text(358, 628.8, m.progressaoEm, 208, 7.4, { maxLines: 2, lineHeight: 13 });
    }
    if (m.situacaoAnterior === "concluinte_exames") {
      if (m.concluinteExameTipo === "enem") p2.mark(172, 601.8);
      if (m.concluinteExameTipo === "encceja") p2.mark(224, 601.8);
      if (m.concluinteExameTipo === "exames") p2.mark(293, 601.8);
    }
    if (m.situacaoAnterior === "outro") {
      p2.mark(170, 589.8);
      p2.text(215, 590.5, m.situacaoAnteriorOutro, 130, 7.4);
    }
    const tj = m.transporteJustificativas;
    if (tj.naoUtiliza) {
      p2.mark(170, 495.8);
    } else {
      if (tj.acessibilidade) p2.mark(170, 562.8);
      if (tj.deficienciaLocomocao) p2.mark(170, 548.8);
      if (tj.fatoresRisco) p2.mark(170, 535.8);
      if (tj.distancia2km) p2.mark(170, 522.2);
      if (tj.obstaculosFisicos) p2.mark(170, 508.8);
      const v = m.transporteVeiculo;
      if (v === "onibus") p2.mark(116, 482.8);
      if (v === "microonibus") p2.mark(115, 469.8);
      if (v === "van") p2.mark(116, 455.8);
      if (v === "bicicleta") p2.mark(116, 440.9);
      if (v === "tracao_animal") p2.mark(115, 427.6);
      if (v === "barco_05") p2.mark(212, 482.8);
      if (v === "barco_16_35") p2.mark(212, 469.8);
      if (v === "barco_06_15") p2.mark(212, 455.8);
      if (v === "barco_35_mais") p2.mark(212, 440.9);
    }
    if (m.transporteAdaptado === "sim") p2.mark(425, 440.9);
    if (m.transporteAdaptado === "nao") p2.mark(516, 440.9);
    p2.text(236, 427.6, m.transporteObs, 326, 7.4);
    if (m.transporteAbdica === "sim") p2.mark(260, 386.8);
    if (m.transporteAbdica === "nao") p2.mark(312.5, 386.8);
    if (m.matriculaModalidade === "especial") p2.mark(38, 360.8);
    if (m.matriculaModalidade === "regular") p2.mark(38, 347.1);
    if (m.matriculaModalidade === "eja") p2.mark(38, 333.8);
    if (m.matriculaModalidade === "creche") p2.mark(38, 319.8);
    if (m.matriculaEtapa === "ed_infantil") p2.mark(117.5, 360.8);
    if (m.matriculaEtapa === "fund_iniciais") p2.mark(117.5, 347.1);
    if (m.matriculaEtapa === "fund_finais") p2.mark(117.5, 333.8);
    if (m.matriculaEtapa === "medio_regular") p2.mark(117.5, 319.8);
    if (m.matriculaEtapa === "medio_tecnico") {
      p2.mark(267, 360.8);
      p2.text(367, 361.5, m.matriculaCursoEm, 195, 7.6);
    }
    if (m.matriculaEtapa === "subsequente") {
      p2.mark(267, 347.1);
      p2.text(364, 347.8, m.matriculaCursoEm, 198, 7.6);
    }
    if (m.matriculaEtapa === "qualificacao") {
      p2.mark(267, 333.8);
      p2.text(361, 334.5, m.matriculaCursoEm, 200, 7.6);
    }
    if (m.matriculaEtapa === "eja_fase1") p2.mark(267, 319.8);
    if (m.matriculaEtapa === "eja_fase2") p2.mark(354, 319.8);
    if (m.matriculaEtapa === "eja_medio") p2.mark(454, 319.8);
    if (c.turno === "manha") p2.mark(198.5, 292.8);
    if (c.turno === "tarde") p2.mark(269, 292.8);
    if (c.turno === "noite") p2.mark(334, 292.8);
    if (c.turno === "integral") p2.mark(393, 292.8);
    p2.text(142, 280.4, c.serie, 56, 7.6);
    p2.text(236, 280.4, c.turma, 26, 7.6);
    p2.text(335, 280.4, m.codCurso, 46, 7.6);
    p2.text(418, 280.4, m.obsCurso, 148, 7.4);
    const movYs = [252.8, 238.8, 225.8, 211.8, 197.8];
    m.movimentacoes.slice(0, 5).forEach((mov, idx) => {
      const y = movYs[idx];
      if (mov.tipo === "remanejado") {
        p2.mark(38, y);
        p2.text(161, y + 0.7, mov.turma, 22, 7.2);
        p2.text(200, y + 0.7, mov.data, 58, 7.2);
      } else if (mov.tipo === "transferido") {
        p2.mark(269, y);
        p2.text(415, y + 0.7, mov.data, 64, 7.2);
      }
      if (mov.obs) p2.text(514, y + 0.7, mov.obs, 52, 6.8);
    });
    const excYs = [88.8, 75.1, 61.8, 48.8, 36.5];
    m.excecoes.slice(0, 5).forEach((exc, idx) => {
      const y = excYs[idx];
      p2.text(65, y + 0.7, exc.curso, 90, 7.2);
      p2.text(266, y + 0.7, exc.disciplina, 122, 7.2);
      p2.text(446, y + 0.7, exc.serie, 34, 7.2);
      p2.text(518, y + 0.7, exc.turno, 46, 7.2);
    });
    const p3 = stamper.page(2);
    p3.text(126, 688.6, c.responsavelNome, 314, 8.2);
    p3.text(474, 688.6, c.responsavelCpf, 94, 8);
    if (c.responsavelVinculo === "pai") p3.mark(131.5, 672.8);
    if (c.responsavelVinculo === "mae") p3.mark(164, 672.8);
    if (c.responsavelVinculo === "tutor") p3.mark(201.5, 672.8);
    if (c.responsavelVinculo === "proprio") p3.mark(265.5, 672.8);
    p3.text(370, 673.5, c.responsavelNis, 60, 7.4);
    p3.text(474, 673.5, c.responsavelTelefone, 94, 7.8);
    if (c.guardaUnilateral) p3.mark(34.5, 655.8);
    if (c.paiMaeAutorizado) p3.mark(34.5, 642.8);
    if (c.processoGuarda) p3.mark(34.5, 628.8);
    if (m.cientePendenciaDocs) {
      p3.mark(35, 601.8);
      if (m.docsPendentes.certidaoNascimento) p3.mark(33, 575.8);
      if (m.docsPendentes.certidaoCasamento) p3.mark(33, 562.8);
      if (m.docsPendentes.rgCin) p3.mark(33, 548.8);
      if (m.docsPendentes.comprovanteVacinacao) p3.mark(176.5, 575.8);
      if (m.docsPendentes.historicoFundamental) p3.mark(176.5, 562.8);
      if (m.docsPendentes.comprovanteResidencia) p3.mark(176.5, 548.8);
      if (m.docsPendentes.cpfResponsavel) p3.mark(356.5, 575.8);
      if (m.docsPendentes.cpfEstudante) p3.mark(357, 562.8);
      if (m.docsPendentes.historicoMedio) p3.mark(356.5, 548.8);
    }
    if (m.cienteTratamentoDados) p3.mark(34, 534.8);
    if (m.cienteEmailEscola) p3.mark(36.5, 452.8);
    if (m.cienteRegimento) p3.mark(35.5, 412.8);
    if (m.cienteRevogacao) p3.mark(35, 371.8);
    if (m.cienteTermoImagem) p3.mark(35.5, 316.8);
    if (m.consAtividadesComplementares === "sim") p3.mark(34.5, 232.8);
    if (m.consAtividadesComplementares === "nao") p3.mark(84, 232.8);
    if (m.consAee === "sim") p3.mark(34.5, 205.8);
    if (m.consAee === "nao") p3.mark(84, 205.8);
    if (m.consParceiroEscola === "sim") p3.mark(34.5, 178.8);
    if (m.consParceiroEscola === "nao") p3.mark(84, 178.8);
    if (m.consCarteirinha === "sim") p3.mark(34.5, 143.8);
    if (m.consCarteirinha === "nao") p3.mark(84, 143.8);
    p3.text(136, 62.5, formatLocalDataExtenso(c.localCidade, c.dataDocumento), 210, 8, {
      align: "center"
    });
    return stamper.result();
  }

  // src/utils/stamps/termoImagemStamps.ts
  var TURNO_LABELS = {
    manha: "Manh\xE3",
    tarde: "Tarde",
    noite: "Noite",
    integral: "Integral"
  };
  function buildTermoImagemStamps(cad) {
    const stamper = createPageStamper();
    const c = cad.comuns;
    const t = cad.termoImagem;
    const p1 = stamper.page(0);
    p1.text(55, 427, c.escolaNome, 495, 8.8);
    p1.text(55, 408, c.escolaInep, 68, 8.4);
    p1.text(126, 408, c.escolaNre, 420, 8.4);
    p1.text(55, 389, c.escolaEndereco, 495, 8.6);
    p1.text(55, 370, c.escolaNumero, 52, 8.4);
    p1.text(112, 370, c.escolaBairro, 122, 8.4);
    p1.text(239, 370, c.escolaMunicipio, 310, 8.4);
    p1.text(55, 351, c.escolaTelefone, 54, 7.6);
    p1.text(112, 351, c.escolaEmail, 438, 8.4);
    p1.text(55, 311.5, c.nomeCertidao, 495, 8.8);
    p1.text(55, 290, c.cgm, 67, 8.2);
    p1.text(125, 290, c.dataNascimento, 47, 8);
    p1.text(175, 290, c.serie, 26, 7.6);
    p1.text(203, 290, c.turma, 22, 7.8);
    p1.text(227, 290, TURNO_LABELS[c.turno] || "", 24, 7);
    p1.text(253, 290, c.emailInstitucional || c.emailPessoal, 297, 8);
    p1.text(55, 268, c.rua, 495, 8.6);
    p1.text(55, 247, c.numero, 52, 8.4);
    p1.text(111, 247, c.bairro, 126, 8.4);
    p1.text(241, 247, c.municipio, 309, 8.4);
    p1.text(55, 216, c.responsavelNome, 232, 8.4);
    if (c.responsavelVinculo === "pai" || c.responsavelVinculo === "mae") {
      p1.mark(298, 216.5, 7.6);
    } else if (c.responsavelVinculo === "tutor") {
      p1.mark(340.5, 216.5, 7.6);
    } else if (c.responsavelVinculo === "avos") {
      p1.mark(390.5, 216.5, 7.6);
    } else if (c.responsavelVinculo === "outro" || c.responsavelVinculo === "proprio") {
      p1.mark(426.5, 216.5, 7.6);
      const outroTxt = c.responsavelVinculo === "proprio" ? "Pr\xF3prio aluno" : c.responsavelVinculoOutro;
      p1.text(456, 216.5, outroTxt, 96, 7.6);
    }
    p1.text(55, 195, c.responsavelCpf, 54, 7.6);
    p1.text(111, 195, c.responsavelRgCin, 54, 7.6);
    p1.text(168, 195, c.responsavelEmail, 382, 8.2);
    p1.text(55, 173, c.responsavelTelefone, 108, 8.2);
    p1.text(168, 173, c.responsavelRecado, 380, 8.2);
    const p2 = stamper.page(1);
    const canaisRows = [
      ["siteSeed", 619.5],
      ["instagramSeed", 607.5],
      ["facebookSeed", 595.5],
      ["youtubeSeed", 583.5],
      ["grupoFamilias", 565.5],
      ["impressoInterno", 547.5],
      ["materialInstitucional", 524.5],
      ["documentacaoPedagogica", 500.5],
      ["outros", 488.1]
    ];
    for (const [key, y] of canaisRows) {
      const val = t.canais[key];
      if (val === "sim") {
        p2.mark(390, y, 7.8);
      } else if (val === "nao") {
        p2.mark(487, y, 7.8);
      }
    }
    if (t.canais.outros === "sim" && t.canais.outrosTexto.trim()) {
      p2.text(184, 488.1, t.canais.outrosTexto, 178, 7.8);
    }
    const conteudosRows = [
      ["fotosSala", 414.5],
      ["fotosEventos", 396.5],
      ["videosAtividades", 379.5],
      ["videosInstitucionais", 367.5],
      ["trabalhosArtisticos", 355.5],
      ["visitasPasseios", 343.5],
      ["entrevistasDepoimentos", 331.5]
    ];
    for (const [key, y] of conteudosRows) {
      const val = t.conteudos[key];
      if (val === "sim") {
        p2.mark(386.5, y, 7.8);
      } else if (val === "nao") {
        p2.mark(483.5, y, 7.8);
      }
    }
    if (t.vigencia === "ano_2027") {
      p2.mark(77.5, 89.5, 8);
    } else if (t.vigencia === "enquanto_matriculado") {
      p2.mark(77.5, 75.5, 8);
    } else if (t.vigencia === "evento_especifico") {
      p2.mark(77.5, 60.5, 8);
      p2.text(255, 61.5, t.eventoEspecifico, 286, 8.2);
    }
    const p3 = stamper.page(2);
    p3.text(262, 345, c.localCidade, 174, 9);
    const dt = splitDateParts(c.dataDocumento);
    if (dt.d) p3.text(486, 345, dt.d, 22, 8.8, { align: "center" });
    if (dt.m) p3.text(513, 345, dt.m, 22, 8.8, { align: "center" });
    if (dt.y) p3.text(546, 345, dt.y, 32, 8.8, { align: "center" });
    const assinaturaLabel = [c.responsavelNome.trim(), c.responsavelCpf.trim() ? `CPF: ${c.responsavelCpf.trim()}` : ""].filter(Boolean).join(" \u2014 ");
    p3.text(306.5, 272, assinaturaLabel, 280, 8.2, { align: "center" });
    return stamper.result();
  }

  // src/utils/stamps/termoCivicoStamps.ts
  var MESES_EXTENSO = [
    "Janeiro",
    "Fevereiro",
    "Mar\xE7o",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
  ];
  function buildTermoCivicoStamps(cad) {
    const stamper = createPageStamper();
    const c = cad.comuns;
    const tc = cad.termoCivico || {};
    const p = stamper.page(0);
    p.text(278, 481.2, c.responsavelNome, 190, 9);
    p.text(169, 468.2, tc.nacionalidade, 142, 9);
    p.text(108, 455.2, c.responsavelRgCin, 79, 8.8);
    p.text(232, 455.2, c.responsavelCpf, 137, 9);
    p.text(182, 442.2, c.nomeCertidao, 220, 9);
    const turmaTexto = (tc.turma || [c.serie, c.turma].filter(Boolean).join(" ")).trim();
    p.text(95, 428.2, turmaTexto, 73, 9);
    const dt = splitDateParts(c.dataDocumento);
    if (dt.d) p.text(178.5, 314.2, dt.d, 48, 9.5, { align: "center" });
    const mesIdx = Number(dt.m) - 1;
    const mesNome = mesIdx >= 0 && mesIdx < 12 ? MESES_EXTENSO[mesIdx] : dt.m;
    if (mesNome) p.text(316.5, 314.2, mesNome, 174, 9.5, { align: "center" });
    if (dt.y) p.text(449.5, 314.2, dt.y, 39, 9.5, { align: "center" });
    return stamper.result();
  }

  // src/utils/stamps/index.ts
  function buildDocumentStamps(docType, cad) {
    switch (docType) {
      case "ficha_saude":
        return buildFichaSaudeStamps(cad);
      case "termo_imagem":
        return buildTermoImagemStamps(cad);
      case "termo_civico":
        return buildTermoCivicoStamps(cad);
      case "renovacao":
        return buildRenovacaoStamps(cad);
      case "matricula":
        return buildMatriculaStamps(cad);
    }
  }
  return __toCommonJS(index_exports);
})();
