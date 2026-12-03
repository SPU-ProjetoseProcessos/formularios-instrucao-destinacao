/* Gerado por gerar_dados.py a partir de 'Formulario_Cessao_de_Uso (1) 2.docx'. Não editar à mão. */
window.FORMULARIOS = window.FORMULARIOS || {};
window.FORMULARIOS['cessao-uso-onerosa-especiais'] = {
 "id": "cessao-uso-onerosa-especiais",
 "nome": "Cessão de Uso Onerosa e em Condições Especiais",
 "modalidades": [
  {
   "valor": "onerosa",
   "rotulo": "Cessão de uso onerosa",
   "regime": "02.02.02.02"
  },
  {
   "valor": "especiais",
   "rotulo": "Cessão de uso em condições especiais",
   "regime": "02.02.02.03"
  }
 ],
 "pergunta_modalidade": "Qual é a modalidade da cessão de uso?",
 "fluxos": [
  "F08.006"
 ],
 "carimbo": "Protótipo em validação",
 "titulo": "Formulário padronizado de análise de cessão de uso (onerosa e em condições especiais)",
 "origem": {
  "documento_sei": null,
  "arquivo": "Formulario_Cessao_de_Uso (1) 2.docx",
  "versao": "minuta",
  "unidade": "DEDES / CGDIN / Coordenação de Desenvolvimento Local"
 },
 "legislacao": [
  {
   "t": "Lei nº 9.636/1998",
   "url": "https://www.planalto.gov.br/ccivil_03/leis/l9636compilado.htm"
  },
  {
   "t": "Decreto-Lei nº 9.760/1946",
   "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del9760.htm"
  },
  {
   "t": "Decreto nº 3.725/2001",
   "url": "https://www.planalto.gov.br/ccivil_03/decreto/2001/d3725.htm"
  },
  {
   "t": "Lei nº 14.133/2021",
   "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm"
  },
  {
   "t": "Portaria nº 144/2001",
   "url": "https://www.gov.br/economia/pt-br/assuntos/patrimonio-da-uniao/arquivos-anteriores-privados/portarias-da-spu/arquivos/2016/portaria-144-2001-cessao-gratuita.pdf"
  },
  {
   "t": "Portaria SPU/ME nº 5.629/2022",
   "url": "https://in.gov.br/en/web/dou/-/portaria-spu/me-n-5.629-de-23-de-junho-de-2022-410036606"
  },
  {
   "t": "Portaria SPU nº 7.145/2018, alterada pela nº 8.797/2021",
   "url": "https://colaborativo-spu.gestao.gov.br/sites/default/files/public/2024-01/PORTARIA%20N%C2%BA%207.145%2C%20DE%2013%20DE%20JULHO%20DE%202018.pdf"
  },
  {
   "t": "IN SPU/MGI nº 304/2026",
   "url": "https://www.gov.br/gestao/pt-br/assuntos/patrimonio-da-uniao/fiscalizacao/instrucoes-normativas"
  },
  {
   "t": "Parecer nº 01067/2024/CONJUR-MGI/CGU/AGU",
   "url": "https://memoria-spu.gestao.gov.br/wp-content/uploads/tainacan-items/54778/216398/Parecer-01067-SZ-2024-CGPAT-CONJUR-MGI-CGU-AGU.pdf"
  },
  {
   "t": "Normas específicas e governança (AGU)",
   "url": "https://www.gov.br/agu/pt-br/composicao/cgu/cgu/scgp/patrimonio-1/civil"
  }
 ],
 "links": [],
 "secoes": [
  {
   "n": "1",
   "titulo": "Dados do processo e do requerente",
   "itens": [
    {
     "n": "1.1",
     "titulo": "NUP e processos relacionados",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "nup",
       "r": "NUP",
       "fmt": "nup"
      },
      {
       "k": "rel",
       "r": "Processos relacionados"
      }
     ]
    },
    {
     "n": "1.2",
     "titulo": "Identificação do beneficiário",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "nome",
       "r": "Nome ou razão social"
      },
      {
       "k": "doc",
       "r": "CPF ou CNPJ"
      }
     ]
    },
    {
     "n": "1.3",
     "titulo": "Natureza do interessado",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Estado, Distrito Federal ou Município"
      },
      {
       "t": "Administração indireta"
      },
      {
       "t": "Entidade privada sem fins lucrativos"
      },
      {
       "t": "Pessoa física"
      },
      {
       "t": "Pessoa jurídica privada"
      },
      {
       "t": "Outro",
       "campos": [
        {
         "k": "qual",
         "r": "Qual"
        }
       ]
      }
     ]
    },
    {
     "n": "1.4",
     "titulo": "Prioridade legal e comprovação",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Pessoa idosa"
      },
      {
       "t": "Pessoa com deficiência"
      },
      {
       "t": "Doença grave"
      },
      {
       "t": "Outra",
       "campos": [
        {
         "k": "qual",
         "r": "Qual"
        }
       ]
      }
     ]
    },
    {
     "n": "1.5",
     "titulo": "Forma e data do requerimento",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "forma",
       "r": "Forma",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "SPUnet"
        ],
        [
         "1",
         "SEI"
        ],
        [
         "2",
         "Outro"
        ]
       ]
      },
      {
       "k": "outro",
       "r": "Se outro, qual"
      },
      {
       "k": "numero",
       "r": "Número"
      },
      {
       "k": "data",
       "r": "Data",
       "fmt": "data"
      }
     ]
    },
    {
     "n": "1.6",
     "titulo": "Representante legal e poderes",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "nome",
       "r": "Nome e CPF"
      },
      {
       "k": "ato",
       "r": "Ato de investidura ou procuração"
      }
     ]
    },
    {
     "n": "1.7",
     "titulo": "Documentos do interessado e regularidade exigível",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Conferir os documentos e as dispensas efetivamente aplicáveis.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "1.8",
     "titulo": "Contato e responsável pelo acompanhamento",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "contato",
       "r": "E-mail ou telefone"
      },
      {
       "k": "resp",
       "r": "Responsável"
      }
     ]
    }
   ]
  },
  {
   "n": "2",
   "titulo": "Dados do imóvel",
   "itens": [
    {
     "n": "2.1",
     "titulo": "Endereço e localização",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "cep",
       "r": "CEP",
       "fmt": "cep"
      },
      {
       "k": "estado",
       "r": "Estado",
       "fmt": "uf"
      },
      {
       "k": "municipio",
       "r": "Município",
       "fmt": "municipio"
      },
      {
       "k": "logradouro",
       "r": "Logradouro"
      },
      {
       "k": "coord",
       "r": "Coordenadas"
      }
     ]
    },
    {
     "n": "2.2",
     "titulo": "Tipo e situação territorial",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "tipo",
       "r": "Tipo",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Terreno"
        ],
        [
         "1",
         "Edificação"
        ],
        [
         "2",
         "Gleba"
        ],
        [
         "3",
         "Espaço em águas públicas"
        ],
        [
         "4",
         "Outro"
        ]
       ]
      },
      {
       "k": "situacao",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Urbano"
        ],
        [
         "1",
         "Rural"
        ]
       ]
      }
     ]
    },
    {
     "n": "2.3",
     "titulo": "RIP e identificação cadastral",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "rip",
       "r": "RIP imóvel",
       "fmt": "rip"
      },
      {
       "k": "ripu",
       "r": "RIP utilização",
       "fmt": "rip"
      },
      {
       "k": "sistema",
       "r": "Sistema"
      }
     ]
    },
    {
     "n": "2.4",
     "titulo": "Conceituação e domínio da União",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Indicar fundamento e manifestação conclusiva da caracterização.",
     "opcoes": [
      {
       "t": "Terreno de marinha ou acrescido"
      },
      {
       "t": "Terreno marginal ou acrescido"
      },
      {
       "t": "Nacional interior"
      },
      {
       "t": "Ilha"
      },
      {
       "t": "Praia"
      },
      {
       "t": "Águas públicas"
      },
      {
       "t": "Outro",
       "campos": [
        {
         "k": "qual",
         "r": "Qual"
        }
       ]
      }
     ]
    },
    {
     "n": "2.5",
     "titulo": "Demarcação e identificação da área",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Indicar situação da LPM/LMEO quando pertinente e efeito sobre a destinação.",
     "campos": [
      {
       "k": "dem",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Homologada"
        ],
        [
         "1",
         "Presumida"
        ],
        [
         "2",
         "Identificação direta"
        ],
        [
         "3",
         "Não se aplica"
        ]
       ]
      },
      {
       "k": "manif",
       "r": "Manifestação técnica",
       "longo": true
      }
     ]
    },
    {
     "n": "2.6",
     "titulo": "Área e perímetro do objeto",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "total",
       "r": "Área total (m²)",
       "fmt": "area",
       "motor": "area"
      },
      {
       "k": "perimetro",
       "r": "Perímetro (m)",
       "fmt": "area"
      },
      {
       "k": "terra",
       "r": "Área em terra (m²)",
       "fmt": "area"
      },
      {
       "k": "agua",
       "r": "Área em água (m²)",
       "fmt": "area"
      },
      {
       "k": "construida",
       "r": "Área construída (m²)",
       "fmt": "area"
      }
     ]
    },
    {
     "n": "2.7",
     "titulo": "Descrição e benfeitorias",
     "tipo": "longo",
     "sei": true,
     "ajuda": "Identificar titularidade, estado de conservação e tratamento contratual."
    },
    {
     "n": "2.8",
     "titulo": "Situação de ocupação e destinação anterior",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "ocup",
       "r": "Ocupação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Desocupado"
        ],
        [
         "1",
         "Ocupado pelo requerente"
        ],
        [
         "2",
         "Ocupado por terceiros"
        ]
       ]
      },
      {
       "k": "regime",
       "r": "Regime ou ato anterior"
      },
      {
       "k": "ext",
       "r": "Extinção ou compatibilidade"
      }
     ]
    },
    {
     "n": "2.9",
     "titulo": "Situação no registro de imóveis",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "reg",
       "r": "Registro",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Em nome da União"
        ],
        [
         "1",
         "Em nome de terceiros"
        ],
        [
         "2",
         "Não registrado"
        ],
        [
         "3",
         "Bem insuscetível de registro"
        ]
       ]
      },
      {
       "k": "mat",
       "r": "Matrícula e cartório"
      }
     ]
    },
    {
     "n": "2.10",
     "titulo": "Valor do imóvel e avaliação",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "valor",
       "r": "Valor do imóvel (R$)",
       "fmt": "moeda",
       "motor": "valor"
      },
      {
       "k": "data",
       "r": "Data da avaliação",
       "fmt": "data"
      },
      {
       "k": "tipo",
       "r": "Tipo",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "RVR"
        ],
        [
         "1",
         "Laudo"
        ],
        [
         "2",
         "Outro admitido"
        ]
       ]
      },
      {
       "k": "validade",
       "r": "Validade e fundamento"
      }
     ]
    },
    {
     "n": "2.11",
     "titulo": "Planta e memorial do objeto",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Conferir georreferenciamento, poligonal, assinaturas e responsabilidade técnica exigível.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "2.12",
     "titulo": "Domínio e cadastro coerentes com os autos",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Verificar sobreposições e duplicidade cadastral.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "2.13",
     "titulo": "PAI e outros interesses públicos incidentes",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Há",
       "campos": [
        {
         "k": "quais",
         "r": "Quais"
        },
        {
         "k": "compat",
         "r": "Compatibilidade",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "2.14",
     "titulo": "Imagem de satélite",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "data",
       "r": "Data da imagem",
       "fmt": "data"
      },
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Juntada"
        ],
        [
         "1",
         "Providenciar"
        ]
       ]
      }
     ]
    },
    {
     "n": "2.15",
     "titulo": "Fotografias",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "data",
       "r": "Data das fotografias",
       "fmt": "data"
      },
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Juntadas"
        ],
        [
         "1",
         "Providenciar"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3.1",
   "titulo": "Requisitos legais — enquadramento e finalidade",
   "itens": [
    {
     "n": "3.1.1",
     "titulo": "Modalidade proposta",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "just",
       "r": "Justificativa",
       "longo": true
      }
     ],
     "modalidade": true
    },
    {
     "n": "3.1.2",
     "titulo": "Fundamento legal e enquadramento do beneficiário",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Lei nº 9.636/1998, art. 18. Detalhamento nos itens 3.6 a 3.11.",
     "campos": [
      {
       "k": "fund",
       "r": "Fundamento",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Art. 18, I"
        ],
        [
         "1",
         "Art. 18, II"
        ],
        [
         "2",
         "Regra específica"
        ]
       ]
      },
      {
       "k": "regra",
       "r": "Se regra específica, qual"
      },
      {
       "k": "req",
       "r": "Requisitos comprovados",
       "longo": true
      }
     ]
    },
    {
     "n": "3.1.3",
     "titulo": "Finalidade e uso específico",
     "tipo": "longo",
     "sei": true,
     "ajuda": "Demonstrar interesse público/social ou aproveitamento econômico de interesse nacional."
    },
    {
     "n": "3.1.4",
     "titulo": "Motivação da gratuidade",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Comprovar o enquadramento; ausência de lucro, isoladamente, não basta.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "3.1.5",
     "titulo": "Exploração econômica, receitas ou acesso restrito",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Descrever atividade, operador, cobrança ao usuário e áreas utilizadas.",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "desc",
         "r": "Descrição",
         "longo": true
        },
        {
         "k": "area",
         "r": "Área econômica (m²)",
         "fmt": "area"
        }
       ]
      },
      {
       "t": "Não"
      }
     ]
    },
    {
     "n": "3.1.6",
     "titulo": "Uso misto e condições especiais",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Delimitar as parcelas de uso público e econômico e justificar a solução contratual.",
     "campos": [
      {
       "k": "tipo",
       "r": "Situação",
       "fmt": "checks",
       "valores": [
        [
         "0",
         "Uso misto"
        ],
        [
         "1",
         "Contrapartida"
        ],
        [
         "2",
         "Outra condição"
        ],
        [
         "3",
         "Não se aplica"
        ]
       ]
      },
      {
       "k": "areas",
       "r": "Poligonais ou áreas"
      }
     ]
    },
    {
     "n": "3.1.7",
     "titulo": "Licitação ou contratação direta",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Lei nº 9.636/1998, art. 18, § 5º, e Lei nº 14.133/2021, conforme o caso.",
     "campos": [
      {
       "k": "forma",
       "r": "Forma",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Licitação"
        ],
        [
         "1",
         "Dispensa"
        ],
        [
         "2",
         "Inexigibilidade"
        ]
       ]
      },
      {
       "k": "art",
       "r": "Artigo/inciso e pressupostos"
      },
      {
       "k": "preco",
       "r": "Escolha e justificativa do preço",
       "longo": true
      }
     ]
    },
    {
     "n": "3.1.8",
     "titulo": "Compatibilidade ambiental e urbanística",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Lei nº 9.636/1998, art. 42, e legislação específica.",
     "campos": [
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Compatível"
        ],
        [
         "1",
         "Pendente"
        ],
        [
         "2",
         "Impeditiva"
        ]
       ],
       "alertas": {
        "2": "Item 3.1.8: incompatibilidade ambiental ou urbanística impeditiva."
       }
      },
      {
       "k": "licenca",
       "r": "Licença, manifestação ou dispensa"
      },
      {
       "k": "orgao",
       "r": "Órgão competente"
      }
     ]
    },
    {
     "n": "3.1.9",
     "titulo": "Uso comum do povo e acesso público",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Identificar praias, vias, praças e demais bens afetados e preservar sua função pública.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "3.1.10",
     "titulo": "Outras afetações e restrições",
     "tipo": "uma",
     "sei": true,
     "ajuda": "UC, comunidades tradicionais, patrimônio cultural, faixa de fronteira, segurança nacional e direitos de terceiros.",
     "opcoes": [
      {
       "t": "Não há",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa de não incidência",
         "longo": true
        }
       ]
      },
      {
       "t": "Há",
       "campos": [
        {
         "k": "orgaos",
         "r": "Órgãos ouvidos e medidas",
         "longo": true
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3.2",
   "titulo": "Requisitos legais — prazo, retribuição e encargos",
   "intro": [
    {
     "p": "Os requisitos e as restrições à cessão de uso devem ser examinados conforme a modalidade, a finalidade, o objeto e a legislação aplicável, com indicação do fundamento e dos documentos comprobatórios."
    }
   ],
   "itens": [
    {
     "n": "3.2.1",
     "titulo": "Vigência e eventual prorrogação",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Justificar segundo a modalidade e a norma específica, sem aplicar automaticamente limites de arrendamento.",
     "campos": [
      {
       "k": "prazo",
       "r": "Prazo"
      },
      {
       "k": "fund",
       "r": "Fundamento"
      },
      {
       "k": "prorrog",
       "r": "Prorrogação"
      }
     ]
    },
    {
     "n": "3.2.2",
     "titulo": "Prazo para implantação e cumprimento da finalidade",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Lei nº 9.636/1998, art. 18, § 3º.",
     "campos": [
      {
       "k": "inicio",
       "r": "Início",
       "fmt": "data"
      },
      {
       "k": "termino",
       "r": "Término",
       "fmt": "data"
      },
      {
       "k": "impl",
       "r": "Situação",
       "fmt": "checks",
       "valores": [
        [
         "0",
         "Finalidade já implantada"
        ]
       ]
      },
      {
       "k": "crono",
       "r": "Cronograma e recursos",
       "longo": true
      }
     ]
    },
    {
     "n": "3.2.3",
     "titulo": "Retribuição pelo uso futuro",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Indicar metodologia aplicável, base de cálculo e memória de cálculo.",
     "campos": [
      {
       "k": "valor",
       "r": "Valor (R$)",
       "fmt": "moeda"
      },
      {
       "k": "period",
       "r": "Periodicidade"
      },
      {
       "k": "venc",
       "r": "Vencimento e reajuste"
      }
     ]
    },
    {
     "n": "3.2.4",
     "titulo": "Contrapartida não financeira",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Se houver, descrever, valorar e justificar sua aceitação.",
     "campos": [
      {
       "k": "objeto",
       "r": "Objeto"
      },
      {
       "k": "valor",
       "r": "Valor ou critério"
      },
      {
       "k": "comprov",
       "r": "Comprovação e prazo"
      }
     ]
    },
    {
     "n": "3.2.5",
     "titulo": "Carência, desconto ou benefício",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Somente mediante previsão normativa expressa e comprovação dos requisitos.",
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Há",
       "campos": [
        {
         "k": "fund",
         "r": "Fundamento e prazo"
        },
        {
         "k": "impacto",
         "r": "Impacto financeiro"
        }
       ]
      }
     ]
    },
    {
     "n": "3.2.6",
     "titulo": "Obrigações contratuais",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Manutenção, conservação, tributos e encargos exigíveis, seguros quando cabíveis e acesso à fiscalização.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "3.2.7",
     "titulo": "Descumprimento e extinção",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Prever consequências, aplicação diversa, eventual restituição e tratamento das benfeitorias.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "3.2.8",
     "titulo": "Acompanhamento dos encargos",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Registrar responsável, periodicidade, indicadores e documentos de comprovação.",
     "campos": [
      {
       "k": "unid",
       "r": "Unidade responsável"
      },
      {
       "k": "ind",
       "r": "Indicadores"
      },
      {
       "k": "period",
       "r": "Periodicidade"
      }
     ]
    },
    {
     "n": "3.2.9",
     "titulo": "Avaliação e documentos válidos na assinatura",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Rever avaliação, representação, certidões, licenças e autorizações efetivamente exigíveis.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3.3",
   "titulo": "Requisitos legais — ocupação pretérita e cobrança retroativa",
   "intro": [
    {
     "p": "Preencher em todas as modalidades. A gratuidade da cessão futura não dispensa o exame do período anterior. Quando não houver cobrança, registrar o fundamento e a autoridade responsável pela conclusão."
    },
    {
     "p": "Referências: Lei nº 9.636/1998, arts. 10 e 47; IN SPU/MGI nº 304/2026, conforme o enquadramento; normas próprias da modalidade. O Parecer nº 01067/2024/CONJUR-MGI/CGU/AGU examina ocupação pretérita em contexto específico e deve ser confrontado com os fatos e a disciplina vigente."
    }
   ],
   "itens": [
    {
     "n": "3.3.1",
     "titulo": "Houve uso anterior ao título válido?",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "uso",
         "r": "Uso ou atividade"
        }
       ]
      },
      {
       "t": "Não"
      },
      {
       "t": "A apurar",
       "campos": [
        {
         "k": "uso",
         "r": "Uso ou atividade"
        }
       ]
      }
     ]
    },
    {
     "n": "3.3.2",
     "titulo": "Responsável pelo uso pretérito",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Distinguir requerente, antigos ocupantes e terceiros exploradores.",
     "campos": [
      {
       "k": "nome",
       "r": "Nome e CPF/CNPJ"
      },
      {
       "k": "periodo",
       "r": "Período individual"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.3",
     "titulo": "Histórico do uso e dos títulos anteriores",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "inicio",
       "r": "Início comprovado",
       "fmt": "data"
      },
      {
       "k": "termino",
       "r": "Término ou continuidade"
      },
      {
       "k": "titulo",
       "r": "Título, vigência ou irregularidade"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.4",
     "titulo": "Conhecimento pela União",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Identificar o fato e o documento que fixam o marco legal aplicável, sem presumir que seja a data do requerimento.",
     "campos": [
      {
       "k": "data",
       "r": "Data",
       "fmt": "data"
      },
      {
       "k": "como",
       "r": "Como",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Fiscalização"
        ],
        [
         "1",
         "Requerimento"
        ],
        [
         "2",
         "Outro"
        ]
       ]
      },
      {
       "k": "outro",
       "r": "Se outro, qual"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.5",
     "titulo": "Natureza e fundamento da cobrança",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Distinguir retribuição retroativa, indenização por ocupação ilícita e multa.",
     "campos": [
      {
       "k": "nat",
       "r": "Natureza",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Retribuição pelo uso pretérito"
        ],
        [
         "1",
         "Indenização"
        ],
        [
         "2",
         "Multa"
        ],
        [
         "3",
         "Não devida"
        ],
        [
         "4",
         "Necessária diligência"
        ]
       ]
      },
      {
       "k": "norma",
       "r": "Norma/artigo e justificativa",
       "longo": true
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.6",
     "titulo": "Marcos e limites temporais",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Examinar art. 47 da Lei nº 9.636/1998 e disciplina específica aplicável.",
     "campos": [
      {
       "k": "periodo",
       "r": "Período cobrável"
      },
      {
       "k": "decad",
       "r": "Decadência ou prescrição"
      },
      {
       "k": "susp",
       "r": "Suspensão ou interrupção"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.7",
     "titulo": "Base e memória de cálculo",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Individualizar áreas, usos, responsáveis e períodos; discriminar principal e acréscimos.",
     "campos": [
      {
       "k": "base",
       "r": "Base ou critério"
      },
      {
       "k": "principal",
       "r": "Principal (R$)",
       "fmt": "moeda"
      },
      {
       "k": "acresc",
       "r": "Acréscimos (R$)",
       "fmt": "moeda"
      },
      {
       "k": "total",
       "r": "Total e data-base"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.8",
     "titulo": "Autuações e créditos já constituídos",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Examinar eventual substituição legal e impedir duplicidade de cobrança do mesmo fato.",
     "campos": [
      {
       "k": "autos",
       "r": "Autos ou créditos"
      },
      {
       "k": "pag",
       "r": "Pagamentos ou abatimentos"
      },
      {
       "k": "subst",
       "r": "Substituição e fundamento"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.9",
     "titulo": "Ciência e defesa do responsável",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "notif",
       "r": "Notificação e data"
      },
      {
       "k": "manif",
       "r": "Manifestação ou decisão"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.10",
     "titulo": "Providências de cobrança e controle",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "acao",
       "r": "Providência",
       "fmt": "checks",
       "valores": [
        [
         "0",
         "Constituir"
        ],
        [
         "1",
         "Notificar"
        ],
        [
         "2",
         "Encaminhar"
        ]
       ]
      },
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Quitado"
        ],
        [
         "1",
         "Parcelado"
        ],
        [
         "2",
         "Pendente"
        ]
       ]
      },
      {
       "k": "unid",
       "r": "Unidade, processo e prazo"
      }
     ],
     "se": {
      "item": "3.3.1",
      "op": [
       0,
       2
      ]
     }
    },
    {
     "n": "3.3.11",
     "titulo": "Conclusão sobre o período anterior",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Indicar reflexos sobre decisão, assinatura e cláusulas contratuais.",
     "opcoes": [
      {
       "t": "Cobrança devida",
       "campos": [
        {
         "k": "fund",
         "r": "Fundamentação",
         "longo": true
        }
       ]
      },
      {
       "t": "Não devida",
       "campos": [
        {
         "k": "fund",
         "r": "Fundamentação",
         "longo": true
        }
       ]
      },
      {
       "t": "Diligência necessária",
       "campos": [
        {
         "k": "fund",
         "r": "Fundamentação",
         "longo": true
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3.4",
   "titulo": "Requisitos legais — requisitos específicos do objeto",
   "intro": [
    {
     "p": "Responder ao bloco pertinente e justificar a não aplicação dos demais. Anexar análise complementar quando o empreendimento exigir rito próprio."
    }
   ],
   "itens": [
    {
     "n": "3.4.1",
     "titulo": "Espaço físico em águas públicas",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Demonstrar domínio federal, delimitar áreas e verificar a adequação da cessão de uso.",
     "opcoes": [
      {
       "t": "Aplica-se",
       "campos": [
        {
         "k": "terra",
         "r": "Área terrestre contígua e RIP"
        },
        {
         "k": "polig",
         "r": "Poligonais e finalidade"
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.2",
     "titulo": "Navegação e outras interferências",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Juntar manifestações exigíveis da autoridade marítima e dos órgãos setoriais.",
     "opcoes": [
      {
       "t": "Atendido",
       "campos": [
        {
         "k": "orgao",
         "r": "Órgão, ato e vigência"
        }
       ]
      },
      {
       "t": "Pendente",
       "campos": [
        {
         "k": "orgao",
         "r": "Órgão, ato e vigência"
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.3",
     "titulo": "Instalações náuticas",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Verificar a Portaria SPU/ME nº 5.629/2022 e alterações aplicáveis ao caso.",
     "opcoes": [
      {
       "t": "Comunitário/social",
       "campos": [
        {
         "k": "estr",
         "r": "Estrutura e área"
        },
        {
         "k": "coer",
         "r": "Coerência com a modalidade"
        }
       ]
      },
      {
       "t": "Restrito",
       "campos": [
        {
         "k": "estr",
         "r": "Estrutura e área"
        },
        {
         "k": "coer",
         "r": "Coerência com a modalidade"
        }
       ]
      },
      {
       "t": "Misto",
       "campos": [
        {
         "k": "estr",
         "r": "Estrutura e área"
        },
        {
         "k": "coer",
         "r": "Coerência com a modalidade"
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.4",
     "titulo": "Porto organizado",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Verificar poligonal, autoridade portuária, delegação, concessão ou arrendamento e regra patrimonial específica.",
     "opcoes": [
      {
       "t": "Atendido",
       "campos": [
        {
         "k": "inst",
         "r": "Instrumento e prazo"
        },
        {
         "k": "compat",
         "r": "Compatibilidade com a cessão"
        }
       ]
      },
      {
       "t": "Pendente",
       "campos": [
        {
         "k": "inst",
         "r": "Instrumento e prazo"
        },
        {
         "k": "compat",
         "r": "Compatibilidade com a cessão"
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.5",
     "titulo": "TUP e instalações portuárias autorizadas",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Conferir autorização, contrato de adesão, áreas e prazo setorial.",
     "opcoes": [
      {
       "t": "Atendido",
       "campos": [
        {
         "k": "ato",
         "r": "Ato, contrato e vigência"
        },
        {
         "k": "manif",
         "r": "Manifestação setorial"
        }
       ]
      },
      {
       "t": "Pendente",
       "campos": [
        {
         "k": "ato",
         "r": "Ato, contrato e vigência"
        },
        {
         "k": "manif",
         "r": "Manifestação setorial"
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.6",
     "titulo": "Inviabilidade de competição",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Quando alegada contiguidade ou prévio ajuste setorial, demonstrar concretamente os pressupostos e juntar análise jurídica.",
     "opcoes": [
      {
       "t": "Demonstrada",
       "campos": [
        {
         "k": "elem",
         "r": "Elementos técnicos e jurídicos",
         "longo": true
        }
       ]
      },
      {
       "t": "Não demonstrada",
       "campos": [
        {
         "k": "elem",
         "r": "Elementos técnicos e jurídicos",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica"
      }
     ]
    },
    {
     "n": "3.4.7",
     "titulo": "Obras, ampliações, aterros e dragagem",
     "tipo": "uma",
     "sei": true,
     "ajuda": "A cessão não substitui licenças e autorizações próprias.",
     "opcoes": [
      {
       "t": "Há",
       "campos": [
        {
         "k": "aut",
         "r": "Autorizações e incorporação"
        }
       ]
      },
      {
       "t": "Não há"
      }
     ]
    },
    {
     "n": "3.4.8",
     "titulo": "Outros regimes específicos",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Ex.: aquicultura e projetos com legislação própria.",
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Há",
       "campos": [
        {
         "k": "rito",
         "r": "Rito ou instrumento adequado"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3.5",
   "titulo": "Requisitos legais — comprovação e justificativa fundamentada",
   "itens": [
    {
     "n": "3.5",
     "titulo": "Justificativa fundamentada",
     "tipo": "longo",
     "sei": true,
     "ajuda": "Sintetizar por que o beneficiário, o objeto e a modalidade atendem aos requisitos da cessão. Demonstrar o interesse público e indicar os documentos de prova."
    }
   ]
  },
  {
   "n": "3.6",
   "titulo": "Hipóteses gerais e destinações gratuitas",
   "intro": [
    {
     "p": "Assinalar cumulativamente beneficiário, finalidade, modalidade e fundamento específico. As diretrizes da Portaria GM/MP nº 144/2001 abrangem cessão gratuita e em condições especiais; a finalidade, isoladamente, não assegura gratuidade nem dispensa licitação."
    },
    {
     "p": "Nos itens 3.6.12 a 3.6.16, verificar a manifestação setorial prévia prevista no art. 2º, § 3º, da Portaria nº 144/2001. No saneamento, tubulação subterrânea ou subaquática compatível com outro uso concomitante segue autorização de passagem — art. 18, § 9º; justificar o instrumento adequado."
    }
   ],
   "itens": [
    {
     "n": "3.6",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.6.1",
       "t": "Estados, Distrito Federal e Municípios; entidades sem fins lucrativos de educação, cultura, assistência social ou saúde. — Lei nº 9.636/1998, art. 18, I.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.1"
        }
       ]
      },
      {
       "n": "3.6.2",
       "t": "Pessoas físicas ou jurídicas, mediante interesse público ou social ou aproveitamento econômico de interesse nacional demonstrado. — Lei nº 9.636/1998, art. 18, II.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.2"
        }
       ]
      },
      {
       "n": "3.6.3",
       "t": "Fundações e autarquias federais, para serviço público. — Portaria GM/MP nº 144/2001, art. 2º, I, a.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.3"
        }
       ]
      },
      {
       "n": "3.6.4",
       "t": "Empresas públicas e sociedades de economia mista controladas majoritariamente pela União, para fins institucionais. — Portaria nº 144/2001, art. 2º, I, b.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.4"
        }
       ]
      },
      {
       "n": "3.6.5",
       "t": "Serviço público estadual ou municipal, inclusive entidades vinculadas e empresas estatais. — Portaria nº 144/2001, art. 2º, II, a.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.5"
        }
       ]
      },
      {
       "n": "3.6.6",
       "t": "Ruas, avenidas, praças e outros usos comuns urbanos. — Portaria nº 144/2001, art. 2º, II, b.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.6"
        }
       ]
      },
      {
       "n": "3.6.7",
       "t": "Desenvolvimento econômico ou industrial. Demonstrar relevância e geração de emprego e renda. — Portaria nº 144/2001, art. 2º, II, c, e § 1º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.7"
        }
       ]
      },
      {
       "n": "3.6.8",
       "t": "Conservação ou recuperação ambiental, com manifestação de viabilidade do órgão competente. — Portaria nº 144/2001, art. 2º, II, d, e § 2º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.8"
        }
       ]
      },
      {
       "n": "3.6.9",
       "t": "Habitação ou assentamento para famílias de baixa renda. — Portaria nº 144/2001, art. 2º, II, e.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.9"
        }
       ]
      },
      {
       "n": "3.6.10",
       "t": "Regularização de adquirentes que supunham os imóveis alodiais por ausência de demarcação. — Portaria nº 144/2001, art. 2º, II, f.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.10"
        }
       ]
      },
      {
       "n": "3.6.11",
       "t": "Atividade cultural diretamente executada pelo Poder Público. — Portaria nº 144/2001, art. 2º, II, g.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.11"
        }
       ]
      },
      {
       "n": "3.6.12",
       "t": "Entidade sem fins lucrativos: ensino gratuito à comunidade local. — Portaria nº 144/2001, art. 2º, III, a.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.12"
        }
       ]
      },
      {
       "n": "3.6.13",
       "t": "Entidade sem fins lucrativos: ensino especial ou atendimento especializado previsto na norma. — Portaria nº 144/2001, art. 2º, III, b.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.13"
        }
       ]
      },
      {
       "n": "3.6.14",
       "t": "Entidade sem fins lucrativos: atividade cultural. — Portaria nº 144/2001, art. 2º, III, c.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.14"
        }
       ]
      },
      {
       "n": "3.6.15",
       "t": "Entidade sem fins lucrativos: assistência social gratuita a pessoas carentes e idosas. — Portaria nº 144/2001, art. 2º, III, d.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.15"
        }
       ]
      },
      {
       "n": "3.6.16",
       "t": "Centro de saúde ou hospital: atendimento preponderante a carentes e integração ao SUS ou serviço sucessor. — Portaria nº 144/2001, art. 2º, III, e.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.16"
        }
       ]
      },
      {
       "n": "3.6.17",
       "t": "Saneamento: concessionários ou delegatários públicos ou privados de água potável, esgoto e destinação final de resíduos sólidos. Gratuidade e dispensa admitidas pelo art. 18, § 8º, da Lei nº 9.636/1998.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.6.17"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "3.7",
   "titulo": "Cessão onerosa e em condições especiais",
   "intro": [
    {
     "p": "As condições especiais não afastam automaticamente o dever de licitar. Registrar separadamente modalidade, seleção do beneficiário e forma de retribuição."
    }
   ],
   "itens": [
    {
     "n": "3.7",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.7.1",
       "t": "Empreendimento com fim lucrativo: cessão onerosa e licitação se houver competição. — Lei nº 9.636/1998, art. 18, § 5º. Demonstrar também o enquadramento no caput.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.1"
        }
       ]
      },
      {
       "n": "3.7.2",
       "t": "Uso misto: parcela pública ou gratuita e parcela econômica ou privativa. Delimitar áreas e justificar cobrança da parcela econômica sob condições especiais; observar norma específica, inclusive a portuária.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.2"
        }
       ]
      },
      {
       "n": "3.7.3",
       "t": "Contrapartida de construir, reformar ou prestar serviços de engenharia nos bens indicados na lei, inclusive em imóvel da União diverso do cedido. — Lei nº 9.636/1998, art. 18, §§ 10 a 12. Fixar valor, objeto, prazo, fiscalização e condição resolutiva.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.3"
        }
       ]
      },
      {
       "n": "3.7.4",
       "t": "Cooperação e encargos de interesse público nas destinações da Portaria nº 144/2001, art. 2º. Explicitar a condição especial e seu benefício; obrigações ordinárias de conservação, isoladamente, não fundamentam abatimento de preço.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.4"
        }
       ]
      },
      {
       "n": "3.7.5",
       "t": "Entidades desportivas: uso anterior a 5/10/1988 e prazo máximo de 30 anos, prorrogável por iguais períodos, com dispensa. — Lei nº 9.636/1998, art. 18-B, I e II.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.5"
        }
       ]
      },
      {
       "n": "3.7.6",
       "t": "Carência motivada por viabilização econômica, incentivo a atividade pouco desenvolvida ou implantação por microempresas, cooperativas e associações de pequenos produtores e trabalhadores. — Lei nº 9.636/1998, art. 19, V, a a c. Não equivale a gratuidade definitiva.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.6"
        }
       ]
      },
      {
       "n": "3.7.7",
       "t": "Condições acessórias de financiamento e exploração de partes: verificar autorizações do art. 19, I a IV e VI, da Lei nº 9.636/1998 e compatibilidade com o regime adotado. Não autorizar disposição dominial sobre águas públicas.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.7.7"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "3.8",
   "titulo": "Águas públicas e estruturas náuticas",
   "intro": [
    {
     "p": "A Portaria SPU/ME nº 5.629/2022 trata de estruturas náuticas e exclui portos e instalações portuárias de seu âmbito — art. 1º, parágrafo único. Registrar implantação, ampliação, regularização ou funcionamento e a classificação do uso."
    }
   ],
   "itens": [
    {
     "n": "3.8",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.8.1",
       "t": "Espaço físico em águas públicas, álveos, vazantes e outros bens federais insuscetíveis de transferência de direitos reais: cessão de uso. — Lei nº 9.636/1998, art. 18, § 2º. Comprovar domínio federal.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.1"
        }
       ]
      },
      {
       "n": "3.8.2",
       "t": "Contiguidade nas hipóteses do art. 18, § 7º, da Lei nº 9.636/1998. Identificar o título da área terrestre, poligonais e limites; eventual contratação direta exige fundamentação própria.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.2"
        }
       ]
      },
      {
       "n": "3.8.3",
       "t": "Estrutura de uso comunitário ou social: cessão gratuita, conforme classificação e requisitos. — Portaria nº 5.629/2022, arts. 3º, I, e 4º, § 1º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.3"
        }
       ]
      },
      {
       "n": "3.8.4",
       "t": "Estrutura de uso restrito: cessão onerosa, ainda que destinada a lazer particular sem cobrança de usuários. — Portaria nº 5.629/2022, arts. 3º, II, e 4º, § 2º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.4"
        }
       ]
      },
      {
       "n": "3.8.5",
       "t": "Estrutura de uso misto: identificar parcelas e motivar condições especiais e preço aplicável. — Portaria nº 5.629/2022, arts. 3º, III, 6º, 7º e 9º, conforme o caso.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.5"
        }
       ]
      },
      {
       "n": "3.8.6",
       "t": "Interesse público/social ou aproveitamento econômico nacional para particular. Demonstrar a finalidade e o equilíbrio ambiental. — Portaria nº 5.629/2022, art. 5º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.6"
        }
       ]
      },
      {
       "n": "3.8.7",
       "t": "Retribuição: aplicar critério pertinente ao uso, inclusive a receita bruta quando prevista; juntar ficha e memória. — Portaria nº 5.629/2022, arts. 6º e 7º. Não transportar automaticamente o cálculo às instalações portuárias.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.7"
        }
       ]
      },
      {
       "n": "3.8.8",
       "t": "Documentação e licenças: plantas, responsabilidade técnica, manifestação municipal, autoridade marítima e órgão ambiental. — Portaria nº 5.629/2022, art. 10. Preservar acesso às praias.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.8.8"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "3.9",
   "titulo": "Portos e instalações portuárias",
   "intro": [
    {
     "p": "Aplicar a Portaria SPU nº 7.145/2018 com a alteração da Portaria SPU/ME nº 8.797/2021. A autorização para exploração portuária não substitui a destinação patrimonial."
    },
    {
     "p": "Conferir prazo setorial e cobrança pelos arts. 53 a 58. Nos portos do item 3.9.1, examinar aplicação das receitas no porto de origem — art. 3º, § 2º."
    }
   ],
   "itens": [
    {
     "n": "3.9",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.9.1",
       "t": "Porto organizado administrado por empresa pública federal ou delegado: cessão em condições especiais ao administrador portuário. Art. 3º, § 1º, I, na redação de 2021.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.1"
        }
       ]
      },
      {
       "n": "3.9.2",
       "t": "Porto concedido ou em processo de concessão: entrega ao ministério competente, conforme art. 3º, § 1º, II. Identificar o sucessor institucional do órgão referido na norma.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.2"
        }
       ]
      },
      {
       "n": "3.9.3",
       "t": "Área externa ao porto organizado para atender a autoridade portuária: justificar necessidade e planejamento. Art. 5º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.3"
        }
       ]
      },
      {
       "n": "3.9.4",
       "t": "Instalação privada autorizada antes da Lei nº 12.815/2013 dentro do porto: examinar a exceção e manifestações exigidas. Art. 7º, parágrafo único.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.4"
        }
       ]
      },
      {
       "n": "3.9.5",
       "t": "Demais instalações concedidas ou delegadas não classificadas como porto organizado: enquadrar pelo art. 8º, harmonizado com a disciplina atual do empreendimento.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.5"
        }
       ]
      },
      {
       "n": "3.9.6",
       "t": "TUP, ETC, IP4 e instalação portuária de turismo fora do porto: arts. 9º a 11, combinados com a Lei nº 12.815/2013. Identificar espécie e título setorial.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.6"
        }
       ]
      },
      {
       "n": "3.9.7",
       "t": "Empreendimento lucrativo fora do porto: onerosa; instalação pública ou mista: condições especiais, excluindo do preço a área pública. Art. 10, §§ 2º e 3º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.7"
        }
       ]
      },
      {
       "n": "3.9.8",
       "t": "Instalações públicas do DNIT ou de conveniado/delegatário: condições especiais. Arts. 12 a 14.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.8"
        }
       ]
      },
      {
       "n": "3.9.9",
       "t": "Instalações sujeitas a registro na ANTAQ: identificar a regra setorial vigente e examinar arts. 9º, 10 e 64; não presumir que registro equivale a contrato de adesão.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.9.9"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "3.10",
   "titulo": "Hipóteses especiais e seleção do beneficiário",
   "intro": [
    {
     "p": "Os itens seguintes complementam o enquadramento. Dispensa ou inexigibilidade não definem, por si, gratuidade, onerosidade ou condições especiais."
    },
    {
     "p": "Benefícios sobre uso pretérito devem ser examinados no item 3.3. Para estruturas náuticas e entidades desportivas, verificar os arts. 18-A e 18-B da Lei nº 9.636/1998, inclusive marcos legais, alterações e requisitos; não conceder desconto apenas pela modalidade escolhida."
    }
   ],
   "itens": [
    {
     "n": "3.10",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.10.1",
       "t": "Habitação/regularização fundiária de interesse social: dispensa na hipótese residencial legal. — Lei nº 9.636/1998, art. 18, § 6º, I.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.1"
        }
       ]
      },
      {
       "n": "3.10.2",
       "t": "Comércio local até 250 m² em programa público de regularização social, consolidado até 27/04/2006: dispensa. Art. 18, § 6º, II.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.2"
        }
       ]
      },
      {
       "n": "3.10.3",
       "t": "Aquicultura: dispensa no âmbito da regularização aquícola e aprovação do projeto, conforme art. 18, § 6º, III, e § 6º-A, e Decreto nº 10.576/2020. Seguir o rito setorial.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.3"
        }
       ]
      },
      {
       "n": "3.10.4",
       "t": "Autorizatária ferroviária: dispensa na hipótese do art. 18, § 13, da Lei nº 9.636/1998.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.4"
        }
       ]
      },
      {
       "n": "3.10.5",
       "t": "Associação ou cooperativa: verificar se a proposta envolve concessão de direito real de uso e os pressupostos do art. 18, § 1º. A dispensa ali prevista não é automaticamente extensível a toda cessão de uso.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.5"
        }
       ]
      },
      {
       "n": "3.10.6",
       "t": "Inviabilidade de competição, inclusive alegação de contiguidade ou ajuste setorial: demonstrar pressupostos, exclusividade da solução e fundamento legal concreto, com análise jurídica. — Lei nº 14.133/2021, art. 74.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.6"
        }
       ]
      },
      {
       "n": "3.10.7",
       "t": "Outras contratações diretas: identificar hipótese legal aplicável ao instrumento e beneficiário, inclusive art. 76, § 3º, I, da Lei nº 14.133/2021 quando pertinente; instruir e motivar.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.7"
        }
       ]
      },
      {
       "n": "3.10.8",
       "t": "Energia offshore: regime específico da Lei nº 15.097/2025 e regulamentação aplicável; encaminhar ao rito competente, sem enquadrar como simples estrutura náutica.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.10.8"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "3.11",
   "titulo": "Outras hipóteses do regime patrimonial",
   "intro": [
    {
     "p": "Verificar o rito próprio e a competência, mesmo quando a finalidade já esteja prevista nos blocos anteriores."
    },
    {
     "p": "Controle de enquadramento: registrar a norma específica que efetivamente autoriza o objeto, o beneficiário, a modalidade e eventual contratação direta. Destinações com fundamento setorial autônomo devem ser instruídas segundo esse regime. Os exemplos de estruturas ou atividades não constituem autorização automática de cessão."
    }
   ],
   "itens": [
    {
     "n": "3.11",
     "titulo": "Hipóteses que se aplicam",
     "tipo": "varias",
     "sei": false,
     "opcoes": [
      {
       "n": "3.11.1",
       "t": "Atividades de apoio em imóvel entregue a órgão federal: posto bancário, correios, restaurante/lanchonete, atendimento à saúde, creche e similares autorizadas. Gratuita ou onerosa, observados finalidade, seleção, encargos e competência. — Decreto nº 3.725/2001, arts. 12 e 13.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.11.1"
        }
       ]
      },
      {
       "n": "3.11.2",
       "t": "Uso da administração federal indireta: cessão; urgência para proteção ou manutenção permite caráter provisório fundamentado. — Decreto nº 3.725/2001, art. 11, §§ 2º e 3º. Não confundir com entrega à administração direta.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.11.2"
        }
       ]
      },
      {
       "n": "3.11.3",
       "t": "Empreendimentos de interesse nacional em áreas originariamente de uso comum: gestão e compensação ambiental, turismo, pesca, aquicultura, petróleo e gás, recursos hídricos/minerais, energia hidráulica e complexos náuticos. — Decreto nº 3.725/2001, art. 18, especialmente III, e Lei nº 9.636/1998, art. 42, § 1º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.11.3"
        }
       ]
      },
      {
       "n": "3.11.4",
       "t": "Gestão de permissões de uso em áreas específicas por Estados e Municípios: cessão da área antecede o repasse da competência. — Lei nº 9.636/1998, art. 22, § 2º.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.11.4"
        }
       ]
      },
      {
       "n": "3.11.5",
       "t": "Espaço aéreo sobre bens públicos e plataforma continental, além de águas e álveos: art. 18, § 2º, da Lei nº 9.636/1998. Examinar limitações e legislação setorial, sem transferência de direito real.",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Hipótese 3.11.5"
        }
       ]
      },
      {
       "t": "Nenhuma hipótese deste bloco se aplica"
      }
     ]
    }
   ]
  },
  {
   "n": "4",
   "titulo": "Especificidades do processo",
   "itens": [
    {
     "n": "4.1",
     "titulo": "Problemas jurídicos, ambientais ou administrativos",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Ações judiciais, determinações de controle, Ministério Público, embargos, autuações e conflitos de uso.",
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Há",
       "campos": [
        {
         "k": "efeito",
         "r": "Processo, objeto e efeito",
         "longo": true
        },
        {
         "k": "prov",
         "r": "Providência adotada",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "4.2",
     "titulo": "Aspectos do contexto, imóvel ou beneficiário que precisem ser destacados",
     "tipo": "longo",
     "sei": true
    },
    {
     "n": "4.3",
     "titulo": "Manifestações e consultas exigíveis",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Município, gestor de UC, patrimônio cultural, órgãos de defesa e comunidades afetadas, conforme a hipótese.",
     "campos": [
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Atendidas"
        ],
        [
         "1",
         "Pendentes"
        ],
        [
         "2",
         "Não se aplica, justificadamente"
        ]
       ]
      },
      {
       "k": "orgao",
       "r": "Órgão e resultado",
       "longo": true
      }
     ]
    },
    {
     "n": "4.4",
     "titulo": "Parecer jurídico e recomendações",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Identificar parecer individual ou referencial, pressupostos de aplicação e atestado de conformidade quando cabível.",
     "campos": [
      {
       "k": "parecer",
       "r": "Parecer"
      },
      {
       "k": "res",
       "r": "Resultado",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Favorável"
        ],
        [
         "1",
         "Condicionado"
        ],
        [
         "2",
         "Desfavorável"
        ],
        [
         "3",
         "Pendente"
        ]
       ]
      },
      {
       "k": "atend",
       "r": "Atendimento",
       "longo": true
      }
     ]
    }
   ]
  },
  {
   "n": "5",
   "titulo": "Conveniência e oportunidade administrativa",
   "itens": [
    {
     "n": "5.1",
     "titulo": "Foram avaliados outros instrumentos de destinação?",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Justificar a opção pela cessão, modalidade, beneficiário, área e prazo.",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não se aplica",
       "campos": [
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "5.2",
     "titulo": "Há exigência de manifestação prévia da CDE?",
     "tipo": "uma",
     "sei": true,
     "ajuda": "Registrar a hipótese normativa vigente e eventual dispensa específica.",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "norma",
         "r": "Norma, artigo e inciso"
        },
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "norma",
         "r": "Norma, artigo e inciso"
        },
        {
         "k": "just",
         "r": "Justificativa",
         "longo": true
        }
       ]
      }
     ],
     "governanca": [
      "cde"
     ]
    },
    {
     "n": "5.3",
     "titulo": "Catálogo de imóveis e proposta de destinação",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Conferir os registros e relatórios exigidos para o procedimento.",
     "campos": [
      {
       "k": "sit",
       "r": "Situação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Cadastrado"
        ],
        [
         "1",
         "Pendente"
        ],
        [
         "2",
         "Não exigível"
        ]
       ]
      },
      {
       "k": "fund",
       "r": "Fundamento, se não exigível"
      },
      {
       "k": "ident",
       "r": "Identificação ou relatório"
      }
     ]
    },
    {
     "n": "5.4",
     "titulo": "Manifestação da CDE e atendimento",
     "tipo": "campos",
     "sei": true,
     "ajuda": "A manifestação não substitui a decisão da autoridade competente.",
     "campos": [
      {
       "k": "res",
       "r": "Manifestação",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Favorável"
        ],
        [
         "1",
         "Com recomendações"
        ],
        [
         "2",
         "Desfavorável"
        ],
        [
         "3",
         "Pendente"
        ]
       ],
       "alertas": {
        "2": "Item 5.4: a CDE se manifestou de forma desfavorável."
       }
      },
      {
       "k": "ata",
       "r": "Ata, data e providências"
      }
     ],
     "se": {
      "item": "5.2",
      "op": [
       0
      ]
     }
    },
    {
     "n": "5.5",
     "titulo": "Autoridade competente",
     "tipo": "campos",
     "sei": true,
     "ajuda": "Confirmar delegação vigente, limites e regras específicas da modalidade e do objeto.",
     "campos": [
      {
       "k": "aut",
       "r": "Autoridade"
      },
      {
       "k": "norma",
       "r": "Norma e dispositivo"
      },
      {
       "k": "base",
       "r": "Valor e área considerados"
      }
     ]
    }
   ]
  },
  {
   "n": "6",
   "titulo": "Conclusão da análise",
   "itens": [
    {
     "n": "6",
     "titulo": "Proposta",
     "tipo": "uma",
     "conclusao": true,
     "opcoes": [
      {
       "n": "6.1",
       "t": "Arquivamento sem análise de mérito.",
       "fecho": "nega",
       "campos": [
        {
         "k": "fund",
         "r": "Fundamento e notificação",
         "longo": true
        }
       ]
      },
      {
       "n": "6.2",
       "t": "Indeferimento.",
       "fecho": "nega",
       "campos": [
        {
         "k": "imped",
         "r": "Impedimento e item correspondente",
         "longo": true
        }
       ]
      },
      {
       "n": "6.3",
       "t": "Manifestação técnica favorável, sem ressalvas.",
       "fecho": "favoravel",
       "campos": [
        {
         "k": "obj",
         "r": "Modalidade, objeto e prazo",
         "longo": true
        }
       ]
      },
      {
       "n": "6.3",
       "t": "Manifestação técnica favorável, com ressalvas.",
       "fecho": "favoravel",
       "campos": [
        {
         "k": "obj",
         "r": "Modalidade, objeto e prazo",
         "longo": true
        },
        {
         "k": "ressalvas",
         "r": "Ressalvas",
         "longo": true
        }
       ]
      }
     ]
    },
    {
     "n": "6.4",
     "titulo": "Diligências e pendências impeditivas",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "prov",
       "r": "Item e providência"
      },
      {
       "k": "resp",
       "r": "Responsável e prazo"
      },
      {
       "k": "quando",
       "r": "Momento",
       "fmt": "checks",
       "valores": [
        [
         "0",
         "Antes da CDE"
        ],
        [
         "1",
         "Antes da decisão"
        ],
        [
         "2",
         "Antes da assinatura"
        ]
       ]
      }
     ],
     "opcional": true
    },
    {
     "n": "6.5",
     "titulo": "Encaminhamento e cobrança pretérita",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "destino",
       "r": "Destino"
      },
      {
       "k": "cobr",
       "r": "Cobrança pelo uso pretérito",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Resolvida"
        ],
        [
         "1",
         "A providenciar"
        ],
        [
         "2",
         "Não devida, conforme item 3.3.11"
        ]
       ]
      }
     ]
    },
    {
     "n": "6.6",
     "titulo": "Decisão da autoridade competente (preenchida pela autoridade, depois da análise)",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "dec",
       "r": "Decisão",
       "fmt": "radio",
       "valores": [
        [
         "0",
         "Deferir"
        ],
        [
         "1",
         "Indeferir"
        ],
        [
         "2",
         "Arquivar"
        ],
        [
         "3",
         "Determinar diligência"
        ]
       ]
      },
      {
       "k": "fund",
       "r": "Fundamentação e condições",
       "longo": true
      }
     ],
     "opcional": true
    },
    {
     "n": "6.7",
     "titulo": "Formalização e providências posteriores (depois da decisão)",
     "tipo": "campos",
     "sei": true,
     "campos": [
      {
       "k": "prov",
       "r": "Providências",
       "fmt": "checks",
       "valores": [
        [
         "0",
         "Ato autorizativo"
        ],
        [
         "1",
         "Contrato"
        ],
        [
         "2",
         "Publicação ou divulgação exigíveis"
        ],
        [
         "3",
         "Atualização cadastral"
        ],
        [
         "4",
         "Cobrança"
        ],
        [
         "5",
         "Monitoramento dos encargos"
        ]
       ]
      },
      {
       "k": "unid",
       "r": "Unidades e prazos"
      }
     ],
     "opcional": true
    }
   ]
  }
 ],
 "encaminhamento": [],
 "fecho": {},
 "duvidas": {
  "geral": [
   "Este formulário é minuta, sem número SEI. Pode ficar em validação aqui, como formulário da cessão de uso onerosa e em condições especiais?",
   "O lembrete “Verificar a documentação comprobatória e registrar o fundamento aplicável”, repetido em 39 itens, pode sair, como aqui?",
   "O quadro “Atenção — verificação prévia” do início pode sair, já que o enquadramento, no alto da página, diz se há manifestação prévia da CDE?",
   "“2.14 Imagem de satélite e 2.15 fotografias” estavam numa linha só. Podem ser dois itens, 2.14 e 2.15, como aqui?"
  ],
  "enquadramento": [
   "Pergunta aberta: vocês indicaram que o texto a rever é o do resultado do enquadramento (“Manifestação prévia: CDE”, “GE-DESUP” ou “Sem manifestação prévia”). Qual texto propõem?",
   "A modalidade (onerosa ou em condições especiais) é a primeira pergunta e escolhe a regra da Governança da Destinação. A cessão gratuita terá formulário próprio?"
  ],
  "3.1.4": [
   "“Motivação da gratuidade” continua num formulário de cessão onerosa e em condições especiais?"
  ],
  "3.6": [
   "O bloco 3.6 (hipóteses gerais e destinações gratuitas) continua neste formulário?",
   "Em dez hipóteses o texto estava cortado entre colunas (3.6.17, 3.7.4, 3.7.7, 3.8.2, 3.9.4, 3.10.3, 3.10.4, 3.10.7, 3.10.8 e 3.11.5), e as duas partes foram juntadas aqui. Está certo?",
   "As hipóteses de cada bloco viraram uma lista para marcar as que se aplicam, com justificativa só nas marcadas. Pode ficar assim?"
  ],
  "3.11": [
   "A cessão provisória (Decreto nº 3.725/2001, art. 11, §§ 2º e 3º, hipótese 3.11.2) fica fora deste formulário?"
  ],
  "5.2": [
   "O 5.2 (manifestação prévia da CDE) e o 5.5 (autoridade competente) podem vir preenchidos pelo enquadramento, em vez de perguntados?"
  ],
  "6.6": [
   "A decisão da autoridade (6.6) e a formalização (6.7) devem ficar no formulário de análise, que é do técnico? Aqui elas não contam como pendência."
  ]
 }
};
