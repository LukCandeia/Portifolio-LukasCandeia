# Formulário de contato

O formulário envia as mensagens para um endpoint próprio, `https://api.lukascandeia.me/contact`, um Cloudflare Worker mantido no repositório [portfolio-contact-api](https://github.com/LukCandeia/portfolio-contact-api). O Worker entrega a mensagem pela Resend em **contato@lukascandeia.me**, que o Email Routing da Cloudflare encaminha para a caixa pessoal.

## Comportamento

Nome, e-mail e mensagem são obrigatórios. Campos preenchidos apenas com espaços são recusados. A interface apresenta os erros no idioma escolhido e leva o foco ao primeiro campo inválido.

Antes do envio, o widget do Cloudflare Turnstile confirma que o visitante não é um robô. Um campo oculto (honeypot) também filtra envios automatizados. Cada token do Turnstile vale para um único envio e é renovado depois de cada tentativa.

Durante o envio, os campos ficam somente para leitura e o botão fica desabilitado. A mensagem é preservada em caso de erro. Os campos só são limpos quando o serviço responde com sucesso. Uma falha de rede ou um timeout de 20 segundos não confirma se houve entrega; o aviso comunica essa incerteza.

O envio usa POST com JSON. Há mensagens distintas para sucesso, falha na verificação anti-spam, rejeição do serviço, limite de envios e falha de rede.

## Segurança

O endereço do endpoint e a site key do Turnstile ficam em `src/config.js` e são públicos. A chave da Resend e a secret key do Turnstile ficam apenas nos secrets do Worker. O Worker aceita somente as origens do portfólio, valida os campos novamente e limita cinco envios por minuto por IP.

## Verificação

`npm test` usa respostas simuladas para conferir o envio sem mandar mensagens reais. Depois de publicar, envie uma mensagem de teste pelo site e confirme o recebimento em contato@lukascandeia.me.
