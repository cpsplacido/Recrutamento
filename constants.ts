import { QuestionBlock, QuestionType } from './types';

export const TECHNICAL_QUESTIONS: QuestionBlock[] = [
  {
    title: "Bloco 1 – Perfil Geral",
    questions: [
      {
        id: "periodo_curso",
        text: "Em que período do curso você está?",
        type: QuestionType.RADIO,
        options: [
          { label: "3º ou 4º", value: "3-4" },
          { label: "5º ou 6º", value: "5-6" },
          { label: "7º ou 8º", value: "7-8" },
          { label: "9º ou 10º", value: "9-10" },
        ],
      },
      {
        id: "ja_estagiou",
        text: "Já estagiou em escritório de arquitetura?",
        type: QuestionType.RADIO,
        options: [
          { label: "Não", value: "nao" },
          { label: "Sim – até 6 meses", value: "sim_ate_6" },
          { label: "Sim – mais de 6 meses", value: "sim_mais_6" },
        ],
      },
      {
        id: "atividades_realizadas",
        text: "Marque as atividades realizadas:",
        type: QuestionType.CHECKBOX,
        conditionalOn: { questionId: "ja_estagiou", value: "sim" }, // Logic handled in component to match 'sim' prefix
        options: [
          { label: "Modelagem", value: "modelagem" },
          { label: "Desenhos técnicos", value: "desenhos_tecnicos" },
          { label: "Atendimento/apoio ao cliente", value: "atendimento" },
          { label: "Organização de arquivos", value: "organizacao" },
          { label: "Renderização", value: "renderizacao" },
          { label: "Obra", value: "obra" },
        ],
      },
      {
        id: "areas_interesse",
        text: "Quais áreas da arquitetura mais te interessam hoje? (até 3)",
        type: QuestionType.CHECKBOX,
        maxSelections: 3,
        options: [
          { label: "Criação / conceito", value: "criacao" },
          { label: "Representação / imagens", value: "representacao" },
          { label: "Projeto executivo", value: "executivo" },
          { label: "Organização e processos", value: "processos" },
          { label: "Atendimento ao cliente", value: "atendimento" },
        ],
      },
    ],
  },
  {
    title: "Bloco 2 – Competências Técnicas (Archicad)",
    questions: [
      {
        id: "nivel_archicad",
        text: "Seu nível em Archicad é:",
        type: QuestionType.RADIO,
        options: [
          { label: "Nenhum", value: "nenhum" },
          { label: "Básico", value: "basico" },
          { label: "Intermediário", value: "intermediario" },
          { label: "Avançado", value: "avancado" },
        ],
      },
      {
        id: "uso_archicad",
        text: "O que você já fez no Archicad?",
        type: QuestionType.CHECKBOX,
        options: [
          { label: "Modelagem 3D", value: "modelagem_3d" },
          { label: "Plantas, cortes e fachadas", value: "plantas_cortes" },
          { label: "Layouts e pranchas", value: "layouts" },
          { label: "Organização de layers/atributos", value: "organizacao_layers" },
          { label: "Nunca utilizei", value: "nunca" },
        ],
      },
      {
        id: "organizacao_archicad",
        text: "Sobre organização de arquivos no Archicad:",
        type: QuestionType.RADIO,
        options: [
          { label: "Nunca organizei", value: "nunca" },
          { label: "Sigo padrões básicos", value: "basico" },
          { label: "Já segui padrões definidos por escritório", value: "padrao_escritorio" },
          { label: "Sou bastante organizado(a) e cuidadoso(a)", value: "organizado" },
        ],
      },
    ],
  },
  {
    title: "Bloco 3 – Renderização por IA",
    questions: [
      {
        id: "uso_ia",
        text: "Você já utilizou renderização por IA?",
        type: QuestionType.RADIO,
        options: [
          { label: "Não", value: "nao" },
          { label: "Sim – ocasionalmente", value: "sim_ocasionalmente" },
          { label: "Sim – com frequência", value: "sim_frequencia" },
        ],
      },
      {
        id: "ferramentas_ia",
        text: "Quais ferramentas?",
        type: QuestionType.CHECKBOX,
        conditionalOn: { questionId: "uso_ia", value: "sim" },
        options: [
          { label: "Midjourney", value: "midjourney" },
          { label: "DALL·E", value: "dalle" },
          { label: "Stable Diffusion", value: "stable_diffusion" },
          { label: "Outra", value: "outra" },
          { label: "Não utilizei", value: "nao_utilizei" },
        ],
      },
      {
        id: "prompt_ia",
        text: "Para você, um bom prompt de IA depende mais de:",
        type: QuestionType.RADIO,
        options: [
          { label: "Descrição estética clara", value: "descricao" },
          { label: "Materiais e iluminação", value: "materiais" },
          { label: "Referências visuais", value: "referencias" },
          { label: "Testes e ajustes sucessivos", value: "testes" },
          { label: "Não sei avaliar ainda", value: "nao_sei" },
        ],
      },
      {
        id: "ajuste_render",
        text: "Se um render não representa bem o conceito definido, você tende a:",
        type: QuestionType.RADIO,
        options: [
          { label: "Ajustar o prompt", value: "ajustar_prompt" },
          { label: "Buscar referências", value: "buscar_referencias" },
          { label: "Pedir orientação ao arquiteto", value: "pedir_orientacao" },
          { label: "Testar variações", value: "testar_variacoes" },
          { label: "Todas as opções acima", value: "todas" },
        ],
      },
    ],
  },
  {
    title: "Bloco 4 – Organização e Processos",
    questions: [
      {
        id: "nivel_organizacao",
        text: "Seu nível de organização com arquivos e versões:",
        type: QuestionType.RADIO,
        options: [
          { label: "Baixo", value: "baixo" },
          { label: "Médio", value: "medio" },
          { label: "Bom", value: "bom" },
          { label: "Excelente", value: "excelente" },
        ],
      },
      {
        id: "checklists",
        text: "Já trabalhou seguindo processos ou checklists?",
        type: QuestionType.RADIO,
        options: [
          { label: "Nunca", value: "nunca" },
          { label: "Poucas vezes", value: "poucas" },
          { label: "Frequentemente", value: "frequentemente" },
          { label: "Sempre", value: "sempre" },
        ],
      },
      {
        id: "importancia_organizacao",
        text: "Organização é importante principalmente para (até 2):",
        type: QuestionType.CHECKBOX,
        maxSelections: 2,
        options: [
          { label: "Evitar retrabalho", value: "evitar_retrabalho" },
          { label: "Cumprir prazos", value: "cumprir_prazos" },
          { label: "Clareza com clientes", value: "clareza" },
          { label: "Trabalho em equipe", value: "equipe" },
          { label: "Controle de qualidade", value: "qualidade" },
        ],
      },
    ],
  },
  {
    title: "Bloco 5 – Comunicação & Relacionamento",
    questions: [
      {
        id: "participacao_reunioes",
        text: "Já participou de reuniões?",
        type: QuestionType.RADIO,
        options: [
          { label: "Não", value: "nao" },
          { label: "Como ouvinte", value: "ouvinte" },
          { label: "Apoiando com anotações", value: "anotacoes" },
          { label: "Ativamente", value: "ativamente" },
        ],
      },
      {
        id: "conforto_mensagens",
        text: "Escala de conforto (1 a 5): Escrever mensagens profissionais",
        type: QuestionType.SCALE,
        options: [], // Handled by scale component
      },
      {
        id: "conforto_reunioes",
        text: "Escala de conforto (1 a 5): Registrar reuniões",
        type: QuestionType.SCALE,
        options: [],
      },
      {
        id: "conforto_feedbacks",
        text: "Escala de conforto (1 a 5): Organizar feedbacks de clientes",
        type: QuestionType.SCALE,
        options: [],
      },
      {
        id: "demandas_soltas",
        text: "Quando recebe várias demandas soltas:",
        type: QuestionType.RADIO,
        options: [
          { label: "Anota tudo e organiza depois", value: "anota_organiza" },
          { label: "Organiza por prioridade", value: "prioridade" },
          { label: "Pede confirmação", value: "pede_confirmacao" },
          { label: "Fica inseguro(a) e pede ajuda", value: "inseguro" },
        ],
      },
    ],
  },
  {
    title: "Bloco 6 – Cenários Práticos",
    questions: [
      {
        id: "cenario_orientacao",
        text: "Se não entende uma orientação:",
        type: QuestionType.RADIO,
        options: [
          { label: "Resolve sozinho", value: "sozinho" },
          { label: "Pesquisa", value: "pesquisa" },
          { label: "Pergunta", value: "pergunta" },
          { label: "Pesquisa + confirma", value: "pesquisa_confirma" },
        ],
      },
      {
        id: "cenario_inconsistencia",
        text: "Se percebe inconsistência antes da entrega:",
        type: QuestionType.RADIO,
        options: [
          { label: "Ignora", value: "ignora" },
          { label: "Corrige", value: "corrige" },
          { label: "Comunica", value: "comunica" },
          { label: "Comunica e sugere solução", value: "comunica_solucao" },
        ],
      },
      {
        id: "cenario_urgencias",
        text: "Com duas demandas urgentes:",
        type: QuestionType.RADIO,
        options: [
          { label: "Faz a mais fácil", value: "mais_facil" },
          { label: "Faz a que vence primeiro", value: "vence_primeiro" },
          { label: "Pergunta prioridade", value: "pergunta_prioridade" },
          { label: "Organiza e comunica prazos", value: "organiza_comunica" },
        ],
      },
    ],
  },
  {
    title: "Bloco 7 – Perfil Comportamental",
    questions: [
      {
        id: "reacao_feedback",
        text: "Como reage a feedbacks?",
        type: QuestionType.RADIO,
        options: [
          { label: "Desconfortável", value: "desconfortavel" },
          { label: "Aceita com dificuldade", value: "dificuldade" },
          { label: "Encaro como aprendizado", value: "aprendizado" },
          { label: "Gosto de receber", value: "gosto" },
        ],
      },
      {
        id: "expectativa_aprendizado",
        text: "O que espera aprender neste estágio? (até 2 linhas)",
        type: QuestionType.TEXT,
      },
    ],
  },
  {
    title: "Bloco 8 – Encerramento",
    questions: [
      {
        id: "motivo_estagio",
        text: "Por que quer estagiar neste escritório? (até 3 linhas)",
        type: QuestionType.TEXT,
      },
      {
        id: "disponibilidade",
        text: "Disponibilidade de horário:",
        type: QuestionType.RADIO,
        options: [
          { label: "Manhã", value: "manha" },
          { label: "Tarde", value: "tarde" },
          { label: "Manhã e tarde", value: "integral" },
          { label: "Flexível", value: "flexivel" },
        ],
      },
    ],
  },
];

export const DISC_QUESTIONS: QuestionBlock[] = [
  {
    title: "Bloco 1 – Tomada de ação e postura diante de tarefas",
    questions: [
      {
        id: "disc_1",
        text: "1. Quando recebo uma nova demanda no escritório, eu costumo:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Resolver rapidamente e depois ajustar se necessário", value: "A" },
          { label: "B) Conversar com as pessoas envolvidas antes de agir", value: "B" },
          { label: "C) Ler tudo com calma para entender exatamente o que precisa ser feito", value: "C" },
          { label: "D) Organizar as etapas antes de começar", value: "D" },
        ]
      },
      {
        id: "disc_2",
        text: "2. Em situações de pressão por prazo, eu tendo a:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Assumir o controle e acelerar o ritmo", value: "A" },
          { label: "B) Motivar o grupo e manter o clima leve", value: "B" },
          { label: "C) Manter a calma e seguir o combinado", value: "C" },
          { label: "D) Focar em cumprir o planejamento com precisão", value: "D" },
        ]
      }
    ]
  },
  {
    title: "Bloco 2 – Comunicação e interação com pessoas",
    questions: [
      {
        id: "disc_3",
        text: "3. Em reuniões, normalmente eu:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Vou direto ao ponto", value: "A" },
          { label: "B) Gosto de falar e trocar ideias", value: "B" },
          { label: "C) Prefiro ouvir antes de me posicionar", value: "C" },
          { label: "D) Anoto tudo com atenção", value: "D" },
        ]
      },
      {
        id: "disc_4",
        text: "4. Quando preciso repassar informações para outra pessoa:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Explico de forma objetiva", value: "A" },
          { label: "B) Tento ser claro e envolvente", value: "B" },
          { label: "C) Me preocupo se a pessoa entendeu bem", value: "C" },
          { label: "D) Organizo tudo por escrito", value: "D" },
        ]
      },
      {
        id: "disc_5",
        text: "5. Se um cliente envia várias mensagens confusas, minha reação natural é:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Responder logo resolvendo o principal", value: "A" },
          { label: "B) Tentar acalmar e organizar a conversa", value: "B" },
          { label: "C) Ler com atenção e confirmar o entendimento", value: "C" },
          { label: "D) Agrupar os pedidos e organizar em tópicos", value: "D" },
        ]
      }
    ]
  },
  {
    title: "Bloco 3 – Organização, processos e rotina",
    questions: [
      {
        id: "disc_6",
        text: "6. Sobre organização de arquivos e tarefas:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Organizo o mínimo necessário para funcionar", value: "A" },
          { label: "B) Organizo quando alguém pede", value: "B" },
          { label: "C) Gosto de tudo claro, mas sem rigidez", value: "C" },
          { label: "D) Gosto de padrões, pastas e controle de versões", value: "D" },
        ]
      },
      {
        id: "disc_7",
        text: "7. Quando preciso seguir um processo definido pelo escritório:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Sigo se fizer sentido prático", value: "A" },
          { label: "B) Sigo, mas adapto quando necessário", value: "B" },
          { label: "C) Sigo com cuidado para não errar", value: "C" },
          { label: "D) Sigo exatamente como foi definido", value: "D" },
        ]
      },
      {
        id: "disc_8",
        text: "8. Se percebo uma inconsistência em um material antes de uma entrega:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Ajusto rapidamente", value: "A" },
          { label: "B) Aviso e vejo como resolver juntos", value: "B" },
          { label: "C) Confiro antes de qualquer ação", value: "C" },
          { label: "D) Paro e reviso tudo com atenção", value: "D" },
        ]
      }
    ]
  },
  {
    title: "Bloco 4 – Criatividade e suporte à criação",
    questions: [
      {
        id: "disc_9",
        text: "9. Ao apoiar um arquiteto na fase criativa, eu prefiro:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Propor soluções práticas", value: "A" },
          { label: "B) Trocar ideias livremente", value: "B" },
          { label: "C) Entender bem o conceito antes de ajudar", value: "C" },
          { label: "D) Traduzir o conceito em algo organizado e claro", value: "D" },
        ]
      },
      {
        id: "disc_10",
        text: "10. Quando trabalho com imagens e renders:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Quero impacto visual rápido", value: "A" },
          { label: "B) Quero que o cliente se encante", value: "B" },
          { label: "C) Quero que a imagem represente bem a ideia", value: "C" },
          { label: "D) Quero coerência com o conceito e briefing", value: "D" },
        ]
      }
    ]
  },
  {
    title: "Bloco 5 – Feedback, aprendizado e postura profissional",
    questions: [
      {
        id: "disc_11",
        text: "11. Quando recebo uma correção no meu trabalho:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Ajusto e sigo em frente", value: "A" },
          { label: "B) Converso para entender melhor", value: "B" },
          { label: "C) Levo como aprendizado", value: "C" },
          { label: "D) Registro para não repetir o erro", value: "D" },
        ]
      },
      {
        id: "disc_12",
        text: "12. No ambiente de trabalho, eu me sinto mais confortável quando:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Tenho autonomia para agir", value: "A" },
          { label: "B) Posso interagir bastante", value: "B" },
          { label: "C) O clima é tranquilo e respeitoso", value: "C" },
          { label: "D) As regras e expectativas são claras", value: "D" },
        ]
      },
      {
        id: "disc_13",
        text: "13. O que mais me incomoda em um trabalho:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Lentidão", value: "A" },
          { label: "B) Clima pesado", value: "B" },
          { label: "C) Conflitos constantes", value: "C" },
          { label: "D) Desorganização", value: "D" },
        ]
      }
    ]
  },
  {
    title: "Bloco 6 – Autoavaliação final (importante)",
    questions: [
      {
        id: "disc_14",
        text: "14. Qual dessas frases mais combina com você?",
        type: QuestionType.RADIO,
        options: [
          { label: "A) “Gosto de resolver.”", value: "A" },
          { label: "B) “Gosto de comunicar.”", value: "B" },
          { label: "C) “Gosto de colaborar.”", value: "C" },
          { label: "D) “Gosto de organizar.”", value: "D" },
        ]
      },
      {
        id: "disc_15",
        text: "15. Em um escritório de arquitetura, acredito que meu maior valor seja:",
        type: QuestionType.RADIO,
        options: [
          { label: "A) Agilidade", value: "A" },
          { label: "B) Comunicação", value: "B" },
          { label: "C) Confiabilidade", value: "C" },
          { label: "D) Organização", value: "D" },
        ]
      }
    ]
  }
];