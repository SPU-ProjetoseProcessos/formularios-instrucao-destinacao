/* Gerado por gerar_dados.py a partir de 'SEI_61474288_Formulario.pdf'. Não editar à mão. */
window.FORMULARIOS = window.FORMULARIOS || {};
window.FORMULARIOS['autorizacao-passagem'] = {
 "id": "autorizacao-passagem",
 "nome": "Autorização de Passagem",
 "regime": "02.04.02.01",
 "fluxos": [
  "F08.039"
 ],
 "carimbo": "Protótipo em validação",
 "titulo": "Formulário de Análise do Requerimento “Autorização de Passagem em Imóveis da União”",
 "origem": {
  "documento_sei": "61474288",
  "processo": "19739.027256/2026-13",
  "versao": "assinado em 07/07/2026 e 08/07/2026",
  "nome_no_sei": "Formulário de Análise de Autorização de Passagem",
  "unidade": "DEDES / CGDIN / Coordenação de Infraestrutura"
 },
 "legislacao": [
  {
   "t": "Lei nº 9.636/1998",
   "url": "https://www.planalto.gov.br/ccivil_03/leis/l9636.htm"
  },
  {
   "t": "Decreto-Lei nº 9.760/1946",
   "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del9760.htm"
  },
  {
   "t": "Decreto-Lei nº 2.398/1987",
   "url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/1965-1988/del2398compilado.htm"
  },
  {
   "t": "Lei nº 13.139/2015",
   "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13139.htm"
  },
  {
   "t": "Decreto nº 84.398/1980",
   "url": "https://www.planalto.gov.br/ccivil_03/decreto/1980-1989/d84398.htm"
  },
  {
   "t": "Portaria SPU/MGI nº 3.068/2026",
   "url": "https://memoria-spu.gestao.gov.br/normas-e-documentos/portaria-spu-mgi-no-3-068-de-8-de-abril-de-2026/"
  },
  {
   "t": "Consultoria Jurídica da União - e-CJU",
   "url": "https://www.gov.br/agu/pt-br/composicao/cgu/cgu/ecju/patrimonio"
  },
  {
   "t": "SPU Normas - Atos Normativos",
   "url": "https://colaborativo-spu.economia.gov.br/normas-atos-lista/1"
  }
 ],
 "links": [
  {
   "texto": "Autorização de Passagem em Imóveis da União",
   "url": "https://sistema.patrimoniodetodos.gov.br/requerimento/210"
  },
  {
   "texto": "Portaria SPU/MGI Nº 3.068, de 8 de Abril de 2026",
   "url": "https://memoria-spu.gestao.gov.br/normas-e-documentos/portaria-spu-mgi-no-3-068-de-8-de-abril-de-2026/"
  }
 ],
 "secoes": [
  {
   "n": "1",
   "titulo": "Dados do processo e do interessado",
   "itens": [
    {
     "n": "1.1",
     "titulo": "NUP",
     "tipo": "texto",
     "fmt": "nup",
     "sei": true
    },
    {
     "n": "1.2",
     "titulo": "Especificação da(s) pessoa(s) física(s) ou jurídica(s) beneficiada(s) pelo ato",
     "tipo": "texto",
     "sei": true
    },
    {
     "n": "1.3",
     "titulo": "Natureza do interessado/beneficiário",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Pessoa Física",
       "campos": [
        {
         "k": "doc",
         "r": "CPF nº",
         "fmt": "cpf"
        }
       ]
      },
      {
       "t": "Pessoa Física estrangeira",
       "campos": [
        {
         "k": "doc",
         "r": "CPF nº",
         "fmt": "cpf"
        }
       ]
      },
      {
       "t": "Pessoa Jurídica de direito privado",
       "campos": [
        {
         "k": "doc",
         "r": "CNPJ nº",
         "fmt": "cnpj"
        }
       ]
      },
      {
       "t": "Pessoa Jurídica de direito privado, com sócio majoritário estrangeiro",
       "campos": [
        {
         "k": "doc",
         "r": "CNPJ nº",
         "fmt": "cnpj"
        }
       ]
      },
      {
       "t": "Pessoa Jurídica de direito privado, sem fins lucrativos",
       "campos": [
        {
         "k": "doc",
         "r": "CNPJ nº",
         "fmt": "cnpj"
        }
       ]
      },
      {
       "t": "Pessoa Jurídica de direito privado, sem fins lucrativos e com sócio majoritário estrangeiro",
       "campos": [
        {
         "k": "doc",
         "r": "CNPJ nº",
         "fmt": "cnpj"
        }
       ]
      },
      {
       "t": "Pessoa Jurídica de direito público",
       "campos": [
        {
         "k": "doc",
         "r": "CNPJ nº",
         "fmt": "cnpj"
        }
       ]
      }
     ],
     "lembrete": [
      {
       "p": "Cabe ressaltar que na totalidade dos casos a titular do contrato de concessão será pessoa jurídica, todavia há possibilidade de haver entrada do processo por representante legal, por exemplo.",
       "se": {
        "item": "1.3",
        "op": [
         0,
         1
        ]
       }
      }
     ]
    },
    {
     "n": "1.4",
     "titulo": "Forma e data do requerimento",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "A pedido do interessado no SPUNet",
       "campos": [
        {
         "k": "req",
         "r": "Requerimento nº"
        },
        {
         "k": "data",
         "r": "Data",
         "fmt": "data"
        }
       ]
      },
      {
       "t": "A pedido do interessado - Protocolo físico/digital no SEI",
       "campos": [
        {
         "k": "data",
         "r": "Data",
         "fmt": "data"
        }
       ]
      },
      {
       "t": "Abertura de ofício pela SPU/UF",
       "campos": [
        {
         "k": "data",
         "r": "Data",
         "fmt": "data"
        }
       ]
      },
      {
       "t": "Por determinação judicial",
       "campos": [
        {
         "k": "data",
         "r": "Data",
         "fmt": "data"
        },
        {
         "k": "proc",
         "r": "Processo SEI de acompanhamento da ação judicial",
         "fmt": "nup"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "2",
   "titulo": "Identificação, caracterização e situação do imóvel",
   "itens": [
    {
     "n": "2.1",
     "titulo": "Endereço",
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
       "k": "complemento",
       "r": "Complemento"
      }
     ],
     "lembrete": [
      {
       "p": "É comum que haja a passagem das instalações por uma série de imóveis sendo, portanto, os itens 2.1, 2.2 e 2.3 cabíveis caso haja possibilidade de preenchimento, que podem ser identificados em documento a parte ao formulário."
      }
     ]
    },
    {
     "n": "2.2",
     "titulo": "Tipo de imóvel",
     "tipo": "uma",
     "sei": true,
     "opcoes": [
      {
       "t": "Urbano"
      },
      {
       "t": "Rural",
       "campos": [
        {
         "k": "ccir",
         "r": "Código do imóvel rural (CCIR)"
        },
        {
         "k": "car",
         "r": "Nº de registro no CAR"
        }
       ]
      }
     ]
    },
    {
     "n": "2.3",
     "titulo": "Descrição sumarizada do imóvel, indicando benfeitorias, se for o caso",
     "tipo": "longo",
     "sei": true,
     "ajuda": "Descrever as benfeitorias existentes no terreno e citar o documento em que se encontram as informações."
    },
    {
     "n": "2.4",
     "titulo": "Área da União (poligonal)",
     "tipo": "campos",
     "campos": [
      {
       "k": "total",
       "r": "Área total do imóvel (m²)",
       "fmt": "area",
       "sei": true
      },
      {
       "k": "uniao",
       "r": "Área da União (m²)",
       "fmt": "area",
       "sei": true,
       "motor": "area"
      },
      {
       "k": "fracao",
       "r": "Fração ideal, se houver",
       "sei": true
      },
      {
       "k": "construida",
       "r": "Área construída (m²), se houver",
       "fmt": "area",
       "sei": true
      }
     ]
    },
    {
     "n": "2.5",
     "titulo": "Classificação do imóvel",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Terreno de Marinha e acrescido"
      },
      {
       "t": "Terreno Marginal e acrescido"
      },
      {
       "t": "Ilha"
      },
      {
       "t": "Mangue"
      },
      {
       "t": "Nacional interior"
      }
     ]
    },
    {
     "n": "2.6",
     "titulo": "Situação da demarcação, em casos de terrenos de marinha, terrenos marginais e acrescidos",
     "tipo": "uma",
     "se": {
      "item": "2.5",
      "op": [
       0,
       1
      ]
     },
     "opcoes": [
      {
       "t": "Posicionada e homologada"
      },
      {
       "t": "Posicionada e não homologada"
      },
      {
       "t": "Não posicionada"
      }
     ]
    },
    {
     "n": "2.7",
     "titulo": "Situação ocupacional do imóvel - Existem usos concomitantes que incidam sobre o bem público?",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim, e foi apresentado um plano que detalhe os procedimentos de acesso, manutenção e emergência na área garantindo que a Linha de Transmissão não comprometa a destinação ou a segurança primária do bem público",
       "campos": [
        {
         "k": "plano",
         "r": "Doc. SEI nº do plano",
         "fmt": "docsei",
         "doc": "Plano de acesso, manutenção e emergência"
        }
       ]
      },
      {
       "t": "Não"
      }
     ]
    },
    {
     "n": "2.8",
     "titulo": "Planta de situação (sistema geodésico padrão)",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Planta de situação"
      }
     ]
    },
    {
     "n": "2.9",
     "titulo": "Arquivos vetoriais utilizados na confecção da planta de situação (formato SHP)",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Apresentados",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Arquivos vetoriais"
        }
       ]
      },
      {
       "t": "Não informado"
      }
     ]
    },
    {
     "n": "2.10",
     "titulo": "Contrato de concessão ou instrumento congênere, comprovando a legalidade e a necessidade do empreendimento",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Contrato de concessão"
      }
     ]
    },
    {
     "n": "2.11",
     "titulo": "Portaria ou instrumento congênere que declara a utilidade pública do empreendimento, com a descrição exata da faixa de servidão que incidirá sobre o imóvel da União",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Declaração de utilidade pública"
      }
     ]
    },
    {
     "n": "2.12",
     "titulo": "Memorial descritivo (sistema geodésico padrão)",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Memorial descritivo"
      }
     ],
     "lembrete": [
      {
       "p": "O memorial descritivo deve conter o detalhamento do imóvel, incluindo conforme Art. 4, IV:"
      },
      {
       "lista": [
        "a) memorial descritivo da poligonal envolvendo a área objeto do requerimento;",
        "b) Planta georreferenciada;",
        "c) Arquivo vetorial em formato shapefile;",
        "d) área do imóvel; e",
        "e) descrição sumarizada do imóvel, indicando benfeitorias e ocupações existentes, se for o caso."
       ]
      }
     ]
    },
    {
     "n": "2.13",
     "titulo": "Comprovante de regularidade ambiental compatível à fase do empreendimento",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Comprovante de regularidade ambiental"
      }
     ]
    },
    {
     "n": "2.14",
     "titulo": "Qual a situação ocupacional do imóvel junto à SPU?",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Destinada para outros interessados - Indeferimento automático do requerimento",
       "campos": [
        {
         "k": "inst",
         "r": "Instrumento jurídico — Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Instrumento jurídico"
        }
       ],
       "alerta": "Item 2.14: área destinada para outros interessados — indeferimento automático do requerimento."
      },
      {
       "t": "Parcialmente destinada",
       "campos": [
        {
         "k": "inst",
         "r": "Instrumento jurídico — Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Instrumento jurídico"
        }
       ]
      },
      {
       "t": "Em processo de regularização a terceiros na SPU/UF",
       "campos": [
        {
         "k": "proc",
         "r": "Processo nº",
         "fmt": "nup"
        }
       ]
      },
      {
       "t": "Ausência de destinação e interesse formal na área no âmbito da SPU/UF"
      },
      {
       "t": "Área declarada de interesse do serviço público",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Declaração de interesse do serviço público"
        }
       ]
      }
     ],
     "lembrete": [
      {
       "p": "A superintendência deverá efetuar pesquisa no cadastro, no Módulo de gerenciamento de contratos, Requerimentos SPUNET e processos em curso na SPU/UF."
      }
     ]
    },
    {
     "n": "2.15",
     "titulo": "Eventuais problemas jurídicos, ambientais ou administrativos",
     "tipo": "uma",
     "ajuda": "Há demandas judiciais ou do Ministério Público envolvidas no presente processo ou nos processos relacionados? Eventuais problemas jurídicos, ambientais ou administrativos a serem destacados? Se sim, qual o conteúdo e eventuais implicações para a disponibilidade e futura destinação? Em que documento ou processo SEI estão relacionados?",
     "opcoes": [
      {
       "t": "Não há"
      },
      {
       "t": "Desconhecido"
      },
      {
       "t": "Sim",
       "campos": [
        {
         "k": "quais",
         "r": "Especifique",
         "longo": true
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "3",
   "titulo": "Justificativa fundamentada para o ato",
   "itens": [
    {
     "n": "3.1",
     "titulo": "Fundamento da autorização",
     "tipo": "fixo",
     "texto": [
      "Trata-se do Termo de Autorização de Uso para Linhas de Transmissão em áreas públicas de domínio da União, conforme art. 20 da Constituição Federal, regulamentada pela Portaria SPU/MGI Nº 3.068, de 8 de Abril de 2026, em conformidade com autorização do poder concedente."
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
     "titulo": "Eventuais informações adicionais sobre imóvel ou sobre área que precisem ser destacados ou informados",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Há informações a destacar",
       "campos": [
        {
         "k": "quais",
         "r": "Especifique",
         "longo": true
        }
       ]
      },
      {
       "t": "Não há"
      }
     ]
    }
   ]
  },
  {
   "n": "5",
   "titulo": "Competência legal — autoridade",
   "itens": [
    {
     "n": "5.1",
     "titulo": "Autoridade competente",
     "tipo": "fixo",
     "confere": {
      "comp": "secretario"
     },
     "texto": [
      "Secretária do Patrimônio da União (art. 2, da Portaria SPU/MGI Nº 3.068, de 8 de Abril de 2026)."
     ]
    }
   ]
  },
  {
   "n": "6",
   "titulo": "Conclusão da análise",
   "intro": [
    {
     "p": "Considerando a análise técnica efetuada, por meio deste formulário, com fundamento na legislação de regência e especialmente na Portaria SPU/MGI Nº 3.068, de 8 de Abril de 2026, propõem-se:"
    }
   ],
   "itens": [
    {
     "n": "6",
     "titulo": "Proposta",
     "tipo": "uma",
     "conclusao": true,
     "antes_fecho": [
      {
       "p": "Ressalta-se que, a teor do disposto no art. 1° da Portaria SPU/MGI Nº 3.068, de 8 de Abril de 2026, o Termo de Autorização de Uso é um ato administrativo precário que não implica transferência de posse ou domínio, revogável a qualquer tempo, e que possuirá prazo indeterminado e sem ônus ao autorizatário enquanto forem cumpridos os requisitos legais e regulamentares referentes ao projeto."
      }
     ],
     "opcoes": [
      {
       "n": "6.1",
       "t": "A NOTIFICAÇÃO DO INTERESSADO, para a complementação de informação, esclarecimento, manifestação ou documentação.",
       "fecho": "notifica",
       "campos": [
        {
         "k": "razoes",
         "r": "Documentos e/ou esclarecimentos a serem apresentados pelo requerente à SPU-UF",
         "longo": true
        }
       ]
      },
      {
       "n": "6.2",
       "t": "A EMISSÃO DO TERMO DE AUTORIZAÇÃO DE USO conforme a minuta constante do Arquivo.",
       "fecho": "favoravel",
       "campos": [
        {
         "k": "minuta",
         "r": "Minuta — Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Minuta do Termo de Autorização de Uso"
        }
       ]
      },
      {
       "n": "6.3",
       "t": "O INDEFERIMENTO DO PEDIDO, com notificação ao interessado e ao poder concedente.",
       "fecho": "nega",
       "campos": [
        {
         "k": "razoes",
         "r": "Justificativa do indeferimento",
         "longo": true
        },
        {
         "k": "oficio",
         "r": "Ofício ao interessado e ao poder concedente — Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Ofício"
        }
       ]
      }
     ]
    }
   ]
  }
 ],
 "encaminhamento": [],
 "fecho": {},
 "duvidas": {
  "geral": [
   "O formulário trata só de linhas de transmissão?",
   "Podemos corrigir: “Terrano Marginal” (2.5), a vírgula no fim da legislação de regência, “envio dos autos a Secretaria” (à Secretaria) e as letras espaçadas de “relacionados” (2.15)?",
   "“Assistente de Destinação de Imóveis - ADIM” e “Glossário SPU - versão PC”, na legislação de regência, abrem aplicativos Power Apps que pedem login. Devem continuar na lista?"
  ],
  "2.6": [
   "A situação da demarcação só se aplica a terreno de marinha e terreno marginal, como aqui (o item só aparece com uma dessas opções no 2.5)?"
  ],
  "2.7": [
   "Este item pode se chamar “Usos concomitantes sobre o bem público”, para não repetir “situação ocupacional”, que é o 2.14?"
  ],
  "2.9": [
   "A opção sem rótulo no PDF (“(SEI nº)”) pode se chamar “Apresentados”, como aqui?"
  ],
  "2.12": [
   "O “Art. 4, IV” do lembrete é da Portaria SPU/MGI nº 3.068/2026?"
  ],
  "2.14": [
   "A opção “Em processo de regularização a terceiros na SPU/UF” está numa caixa solta no PDF. Ela pertence a este item, como aqui?"
  ],
  "3.1": [
   "O título fala em “Autorização de Passagem” e a justificativa, a conclusão e o fecho em “Termo de Autorização de Uso para Linhas de Transmissão”. Pode ficar um nome só, “Autorização de Passagem”?"
  ],
  "4.1": [
   "A primeira opção, sem rótulo no PDF (“Especifique:”), pode se chamar “Há informações a destacar”, como aqui?"
  ],
  "5.1": [
   "Pode citar também a Lei nº 9.636/1998, art. 18, § 9º, que é o fundamento usado pela Governança da Destinação, ao lado da Portaria SPU/MGI nº 3.068/2026?"
  ],
  "enquadramento": [
   "Pergunta aberta: vocês indicaram que o texto a rever é o do resultado do enquadramento (“Manifestação prévia: CDE”, “GE-DESUP” ou “Sem manifestação prévia”). Qual texto propõem?"
  ]
 }
};
