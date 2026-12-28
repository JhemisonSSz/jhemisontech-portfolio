// planos.js — "Como funciona" (etapas, contratação e o que fica combinado) e perguntas frequentes.
// Os serviços ficam em servicos.js. Para mudar um texto, edite aqui e rode "npm run gerar".

// As etapas são uma sequência de verdade, por isso aparecem numeradas
export const PASSOS = [
  { titulo: "A gente conversa", texto: "Pelo WhatsApp ou pessoalmente, você explica como funciona o seu negócio, quais são suas dificuldades e o que precisa melhorar." },
  { titulo: "Você vê uma prévia", texto: "Em poucos dias, você recebe um link ou uma demonstração para visualizar como a solução pode funcionar." },
  { titulo: "Ajustamos juntos", texto: "Alteramos fotos, textos, preços, horários, cores e informações para deixar tudo de acordo com o seu negócio." },
  { titulo: "Seu negócio fica no ar", texto: "Depois da aprovação, a solução é publicada. Você recebe o endereço e continua contando com suporte direto quando precisar." },
];

// Modelo de contratação: implantação paga uma vez + mensalidade
export const CONTRATACAO = {
  titulo: "Implantação uma vez, manutenção todos os meses",
  blocos: [
    { titulo: "Implantação", texto: "Paga uma vez. Cobre a configuração, a personalização, os testes, a publicação e a orientação básica de uso." },
    { titulo: "Mensalidade", texto: "Conforme a proposta, cobre manutenção básica, atualizações, suporte direto pelo WhatsApp e até duas pequenas alterações por mês." },
    { titulo: "À parte", texto: "Novas páginas, módulos, integrações e mudanças grandes de layout são orçados separadamente, sempre antes da execução." },
  ],
};

// Confiança e transparência: o que fica combinado antes de começar
export const CONFIANCA = {
  titulo: "Antes de começar, fica combinado",
  itens: [
    "O que será entregue e o prazo estimado",
    "Os valores da implantação e da mensalidade",
    "O que está incluído e os custos de plataformas externas",
    "As regras de cancelamento e o acesso aos seus dados",
  ],
};

export const PASSOS_CTA = {
  texto: "Conversar sobre um projeto",
  mensagem: "Olá, Jhemison! Vim pelo site da NovJ Digital e quero conversar sobre o meu projeto.",
};

export const PERGUNTAS = [
  { pergunta: "Quanto tempo leva para ficar pronto?",
    resposta: "O prazo varia conforme o tipo de projeto (um site institucional é mais rápido que um sistema completo ou agente de IA) e a agilidade no envio das informações e aprovações. Antes de começarmos, eu passo a previsão de entrega na nossa conversa." },
  { pergunta: "O que a mensalidade inclui?",
    resposta: "Conforme o plano contratado, a mensalidade cobre a manutenção básica, atualizações, suporte direto comigo pelo WhatsApp e até duas pequenas alterações por mês, como trocar preços, fotos, horários ou textos. Páginas novas, módulos e integrações extras são orçados à parte." },
  { pergunta: "Posso usar um domínio que já tenho?",
    resposta: "Sim, desde que você tenha os dados de acesso da conta onde ele foi registrado. Se ainda não tiver um, o domínio pode ser registrado no seu nome, e as condições ficam definidas na proposta." },
  { pergunta: "O atendimento é online ou presencial?",
    resposta: "Todo o processo funciona online, pelo WhatsApp, para negócios de qualquer lugar do Brasil. O atendimento presencial é possível conforme a localização e a disponibilidade de agenda." },
  { pergunta: "Posso cancelar quando quiser?",
    resposta: "Sim. As regras de cancelamento, os prazos de aviso prévio e a entrega dos acessos e dados do seu negócio ficam registrados no contrato desde o início." },
];
