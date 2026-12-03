/* Gerado por gerar_dados.py a partir de 'SEI_62843274_Formulario.pdf'. Não editar à mão. */
window.FORMULARIOS = window.FORMULARIOS || {};
window.FORMULARIOS['recurso-administrativo-cgdin'] = {
 "id": "recurso-administrativo-cgdin",
 "nome": "Recurso Administrativo (CGDIN)",
 "fluxos": [],
 "carimbo": "Protótipo em validação",
 "titulo": "Formulário de Análise de Recurso Administrativo",
 "subtitulo": "(exclusivo para casos em que há pedido de regularização do imóvel)",
 "origem": {
  "documento_sei": "62843274",
  "processo": "19739.017900/2024-75",
  "nome_no_sei": "Formulário de Análise de Recurso Administrativo",
  "unidade": "DEDES / CGDIN / Coordenação de Desenvolvimento Local"
 },
 "legislacao": [
  {
   "t": "Lei nº 9.784/1999",
   "url": "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
  },
  {
   "t": "Instrução Normativa SPU nº 23/2020",
   "url": "https://www.in.gov.br/en/web/dou/-/instrucao-normativa-n-23-de-18-de-marco-de-2020-249245516"
  },
  {
   "t": "Regimento Interno da SPU (Anexo XVIII da Portaria MGI nº 7.660/2024)",
   "url": "https://www.in.gov.br/en/web/dou/-/portaria-mgi-n-7.660-de-24-de-outubro-de-2024-592458838"
  },
  {
   "t": "Consultoria Jurídica da União - e-CJU",
   "url": "https://www.gov.br/agu/pt-br/composicao/cgu/cgu/ecju/patrimonio"
  },
  {
   "t": "SPU Normas - Atos Normativos",
   "url": "https://colaborativo-spu.economia.gov.br/normas-atos-lista/1"
  },
  {
   "t": "Governança da Destinação (competência e manifestação prévia)",
   "url": "https://spu-projetoseprocessos.github.io/simulador-competencia-spu/"
  }
 ],
 "links": [
  {
   "texto": "Lei 9.784/99",
   "url": "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm"
  },
  {
   "texto": "Portaria MGI nº 7.660/2024",
   "url": "https://www.in.gov.br/en/web/dou/-/portaria-mgi-n-7.660-de-24-de-outubro-de-2024-592458838"
  }
 ],
 "secoes": [
  {
   "n": "P",
   "titulo": "Pressupostos de análise",
   "intro": [
    {
     "p": "Exame prévio para verificar o cabimento de preenchimento do Formulário."
    }
   ],
   "itens": [
    {
     "n": "P1",
     "titulo": "Competência",
     "tipo": "uma",
     "sei": true,
     "ajuda": "No processo há pedido de regularização do imóvel que verse sobre a aplicação de um instrumento de destinação?",
     "opcoes": [
      {
       "t": "Sim, com competência de análise desta Coordenação-Geral."
      },
      {
       "t": "Sim, com competência de análise de outra área da Diretoria de Destinação.",
       "alerta": "Item P1: a análise é de outra área da Diretoria de Destinação; este formulário não se aplica."
      },
      {
       "t": "Não.",
       "alerta": "Item P1: não há pedido de regularização do imóvel; este formulário não se aplica."
      }
     ]
    },
    {
     "n": "P2",
     "titulo": "Instrumento patrimonial",
     "tipo": "uma",
     "ajuda": "Qual instrumento patrimonial é objeto do indeferimento?",
     "opcoes": [
      {
       "t": "Inscrição de ocupação"
      },
      {
       "t": "Cessão"
      },
      {
       "t": "Aforamento"
      },
      {
       "t": "Outro",
       "campos": [
        {
         "k": "qual",
         "r": "Especificar"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "1",
   "titulo": "Dados do interessado (requerente/recorrente)",
   "intro": [
    {
     "p": "Pessoa física ou jurídica que interpôs o recurso administrativo."
    }
   ],
   "itens": [
    {
     "n": "1.1",
     "titulo": "Nome/Razão Social",
     "tipo": "texto"
    },
    {
     "n": "1.2",
     "titulo": "Representação por terceiro (procurador)",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não"
      }
     ]
    },
    {
     "n": "1.3",
     "titulo": "Defensor técnico (advogado)",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não"
      }
     ]
    },
    {
     "n": "1.4",
     "titulo": "Legitimidade",
     "tipo": "uma",
     "ajuda": "O recorrente é parte legítima no processo enquanto:",
     "opcoes": [
      {
       "t": "pessoa titular de direitos e interesses que é parte no processo."
      },
      {
       "t": "pessoa cujos direitos ou interesses são indiretamente afetados pela decisão recorrida."
      },
      {
       "t": "organização e associação representativa, no tocante a direitos e interesses coletivos."
      },
      {
       "t": "cidadãos ou associações, quanto a direitos ou interesses difusos."
      },
      {
       "t": "nenhuma das alternativas anteriores",
       "alerta": "Item 1.4: o recorrente não se enquadra em nenhuma das hipóteses de legitimidade."
      }
     ]
    },
    {
     "n": "1.5",
     "titulo": "Prioridade legal (pessoa física)",
     "tipo": "uma",
     "ajuda": "O recorrente enquadra-se como:",
     "opcoes": [
      {
       "t": "pessoa com idade igual ou superior a 60 (sessenta) anos",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "pessoa com idade superior a 80 (oitenta) anos (prioridade especial - Lei 13.466/2017)",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "pessoa com deficiência",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "pessoa com doença grave",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "nenhuma das alternativas anteriores."
      }
     ]
    }
   ]
  },
  {
   "n": "2",
   "titulo": "Dados do imóvel",
   "intro": [
    {
     "p": "Informações sobre o imóvel que é objeto do recurso administrativo."
    }
   ],
   "itens": [
    {
     "n": "2.1",
     "titulo": "Município/UF",
     "tipo": "campos",
     "campos": [
      {
       "k": "estado",
       "r": "Estado",
       "fmt": "uf"
      },
      {
       "k": "municipio",
       "r": "Município",
       "fmt": "municipio"
      }
     ]
    },
    {
     "n": "2.2",
     "titulo": "Endereço",
     "tipo": "texto"
    },
    {
     "n": "2.3",
     "titulo": "Tipo de localização",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "área urbana.",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "área rural."
      },
      {
       "t": "Não informado nos autos"
      }
     ]
    },
    {
     "n": "2.4",
     "titulo": "Classe",
     "tipo": "uma",
     "ajuda": "O imóvel está localizado em área da União classificada como:",
     "opcoes": [
      {
       "t": "bem de uso comum"
      },
      {
       "t": "bem de uso especial"
      },
      {
       "t": "bem dominial.",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não esclarecido devidamente nos autos."
      }
     ]
    },
    {
     "n": "2.5",
     "titulo": "Espécie",
     "tipo": "uma",
     "ajuda": "O imóvel constitui bem da União por ser:",
     "opcoes": [
      {
       "t": "terreno de marinha e/ou acrescido de marinha.",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "terreno marginal e/ou acrescido marginal"
      },
      {
       "t": "praia marítima"
      },
      {
       "t": "praia fluvial"
      },
      {
       "t": "oriundo de órgãos/entidades extintas"
      },
      {
       "t": "nacional interior de ilha costeira que não contém sede de município"
      },
      {
       "t": "espaço físico em águas públicas"
      },
      {
       "t": "outro",
       "campos": [
        {
         "k": "qual",
         "r": "Especificar"
        }
       ]
      }
     ]
    },
    {
     "n": "2.6",
     "titulo": "Área do Imóvel",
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
       "r": "Área do terreno da União (m²)",
       "fmt": "area",
       "sei": true
      },
      {
       "k": "construida",
       "r": "Área construída, se houver (m²)",
       "fmt": "area"
      }
     ]
    },
    {
     "n": "2.7",
     "titulo": "Valor de avaliação",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "valor",
         "r": "Valor (R$)",
         "fmt": "moeda"
        },
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não informado nos autos"
      }
     ]
    },
    {
     "n": "2.8",
     "titulo": "Memorial descritivo",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não informado nos autos"
      }
     ]
    },
    {
     "n": "2.9",
     "titulo": "Croqui ou Planta",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não informado nos autos"
      }
     ]
    },
    {
     "n": "2.10",
     "titulo": "Imagem",
     "tipo": "campos",
     "imagem": true,
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Imagem"
      }
     ]
    }
   ]
  },
  {
   "n": "3",
   "titulo": "Análise do requerimento pela SPU/UF",
   "intro": [
    {
     "p": "Análise realizada pela Unidade Descentralizada competente, que resultou na decisão que é objeto do recurso administrativo (INÍCIO DA FASE DECISÓRIA DE 1ª INSTÂNCIA)."
    }
   ],
   "itens": [
    {
     "n": "3.1",
     "titulo": "Ato que indeferiu o pedido",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Ato de indeferimento"
      }
     ]
    },
    {
     "n": "3.2",
     "titulo": "Data do indeferimento",
     "tipo": "texto",
     "fmt": "data"
    },
    {
     "n": "3.3",
     "titulo": "Intimação/notificação do interessado",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não informado nos autos."
      }
     ]
    },
    {
     "n": "3.4",
     "titulo": "Análise técnica do pedido",
     "tipo": "longo"
    },
    {
     "n": "3.5",
     "titulo": "Manifestação jurídica",
     "tipo": "uma",
     "ajuda": "Houve análise de órgão de assessoramento jurídico (CJU ou CONJUR) acerca do pedido?",
     "opcoes": [
      {
       "t": "Não"
      },
      {
       "t": "Sim",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "n": "4",
   "titulo": "Dados do recurso",
   "intro": [
    {
     "p": "Petição contra a decisão da SPU/UF."
    }
   ],
   "itens": [
    {
     "n": "4.1",
     "titulo": "Petição/requerimento do recurso",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Petição de Recurso Administrativo — Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Petição de Recurso Administrativo"
      }
     ]
    },
    {
     "n": "4.2",
     "titulo": "Data de interposição do recurso",
     "tipo": "texto",
     "fmt": "data"
    },
    {
     "n": "4.3",
     "titulo": "Tempestividade do recurso",
     "tipo": "uma",
     "ajuda": "O recurso foi apresentado dentro do prazo previsto no art. 59 da Lei 9.784/99?",
     "opcoes": [
      {
       "t": "Sim."
      },
      {
       "t": "Não. Recurso intempestivo.",
       "alerta": "Item 4.3: recurso intempestivo (art. 59 da Lei nº 9.784/1999)."
      }
     ]
    },
    {
     "n": "4.4",
     "titulo": "Fundamentos do recurso",
     "tipo": "longo"
    }
   ]
  },
  {
   "n": "5",
   "titulo": "Análise de reconsideração",
   "intro": [
    {
     "p": "Reanálise feita pela SPU/UF diante da apresentação do recurso (FIM DA FASE DECISÓRIA DE 1ª INSTÂNCIA)."
    }
   ],
   "itens": [
    {
     "n": "5.1",
     "titulo": "Despacho/documento de análise",
     "tipo": "campos",
     "campos": [
      {
       "k": "sei",
       "r": "Doc. SEI nº",
       "fmt": "docsei",
       "doc": "Despacho de reconsideração"
      }
     ]
    },
    {
     "n": "5.2",
     "titulo": "Conclusão da análise",
     "tipo": "uma",
     "ajuda": "A decisão de 1ª instância foi reconsiderada?",
     "opcoes": [
      {
       "t": "Sim, parcialmente."
      },
      {
       "t": "Sim, integralmente."
      },
      {
       "t": "Não."
      }
     ]
    },
    {
     "n": "5.3",
     "titulo": "Intimação/notificação do interessado",
     "tipo": "uma",
     "opcoes": [
      {
       "t": "Sim.",
       "campos": [
        {
         "k": "sei",
         "r": "Doc. SEI nº",
         "fmt": "docsei",
         "doc": "Doc. SEI nº"
        }
       ]
      },
      {
       "t": "Não informado nos autos."
      }
     ]
    }
   ]
  },
  {
   "n": "6",
   "titulo": "Análise em 2ª instância",
   "intro": [
    {
     "p": "Análise realizada pela unidade central da SPU, diante da apresentação do recurso e da não reconsideração pela SPU/UF."
    }
   ],
   "itens": [
    {
     "n": "6.1",
     "titulo": "Resumo dos fatos",
     "tipo": "longo"
    },
    {
     "n": "6.2",
     "titulo": "Fundamentos da análise em 2ª instância (motivação)",
     "tipo": "longo"
    },
    {
     "n": "6.3",
     "titulo": "Manifestação jurídica",
     "tipo": "uma",
     "ajuda": "Recomenda-se a remessa do recurso à análise do órgão de assessoramento jurídico?",
     "opcoes": [
      {
       "t": "Sim, em face de haver controvérsia eminentemente jurídica."
      },
      {
       "t": "Sim, em vista da possibilidade de anulação total do processo."
      },
      {
       "t": "Não."
      }
     ]
    },
    {
     "n": "6.4",
     "titulo": "Conclusão técnica",
     "tipo": "uma",
     "ajuda": "Há necessidade de novas diligências?",
     "opcoes": [
      {
       "t": "Sim"
      },
      {
       "t": "Não",
       "campos": [
        {
         "k": "decisao",
         "r": "A decisão de 1ª instância deve ser",
         "fmt": "radio",
         "valores": [
          [
           "mantida",
           "Confirmada/mantida"
          ],
          [
           "modificada",
           "Modificada"
          ],
          [
           "anulada",
           "Anulada"
          ],
          [
           "revogada",
           "Revogada"
          ]
         ]
        }
       ]
      }
     ]
    },
    {
     "n": "6.5",
     "titulo": "Recomendação",
     "tipo": "uma",
     "conclusao": true,
     "ajuda": "Considerando os itens analisados, dentro da competência atribuída pelo art. 90, X c/c com o art. 57, do Anexo XVIII, Regimento Interno da SPU (aprovado pela Portaria MGI nº 7.660/2024), o processo:",
     "abertura": "Considerando os itens analisados, dentro da competência atribuída pelo art. 90, X c/c com o art. 57, do Anexo XVIII, Regimento Interno da SPU (aprovado pela Portaria MGI nº 7.660/2024), o processo:",
     "opcoes": [
      {
       "n": "6.5",
       "t": "Reúne condições para seguir ao Gabinete da Secretaria do Patrimônio da União, para que se profira o Despacho Decisório de competência.",
       "fecho": "favoravel"
      },
      {
       "n": "6.5",
       "t": "Não reúne condições para a análise decisória, propondo-se a remessa dos autos ao órgão de assessoramento jurídico - CONJUR.",
       "fecho": "nega"
      },
      {
       "n": "6.5",
       "t": "Não reúne condições para a análise decisória, propondo-se a restituição do processo à Superintendência do Patrimônio da União (SPU/UF).",
       "fecho": "nega"
      },
      {
       "n": "6.5",
       "t": "Não reúne condições para a análise decisória, propondo-se outro encaminhamento.",
       "fecho": "nega",
       "campos": [
        {
         "k": "qual",
         "r": "Encaminhamento",
         "longo": true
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
   "As notas 1 e 2 do PDF (“regularização do imóvel ¹”, “IN SPU nº 23/2020 ²”) não têm texto no documento. Elas existem?",
   "O link “Regime de Governança (competência/manifestação prévia)” abre um aplicativo Power Apps. Pode apontar para a Governança da Destinação, como aqui?",
   "“ADIM”, “Glossário SPU - versão PC” e “Resoluções e-SPU” abrem Power Apps ou SharePoint, que pedem login. Devem continuar na legislação de regência?"
  ],
  "P1": [
   "Com P1 em “Não”, o analista preenche só a seção 1 (dados do interessado) e a seção 2 (dados do imóvel)?",
   "Com P1 em “Sim, com competência de análise de outra área da Diretoria de Destinação”, o processo vai para essa área sem que este formulário seja preenchido?"
  ],
  "6.4": [
   "A pergunta sobre a decisão de 1ª instância (mantida, modificada, anulada ou revogada) só vale quando não há novas diligências, como aqui?"
  ],
  "6.5": [
   "As três propostas de “Não reúne condições” (CONJUR, SPU/UF ou outro encaminhamento) são alternativas entre si, uma só?"
  ]
 }
};
