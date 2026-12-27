/* ===== CONFIGURAÇÃO ===== */
const CONFIG={
  nome:"Kakaio Lanches",
  logo:null,                              // URL da logo (ex.: "img/logo.png")
  avisoImagens:"Imagens meramente ilustrativas. Em breve, fotos reais dos nossos lanches.", // aparece acima do cardápio; deixe "" para esconder
  whatsapp:"5584982002076",
  firebase:{
    apiKey:"AIzaSyDSRJYFhQrZFnrFtMKEM5yn58xnxWa8rRY",
    authDomain:"kakaiolanches-2ae01.firebaseapp.com",
    projectId:"kakaiolanches-2ae01",
    appId:"1:663093551127:web:b2daf340e59a8c98a33c52"
  },  mesas:20,                               // quantidade de mesas (pedido na mesa)
  taxaEntrega:0,                          // entrega grátis (0 = sem taxa; para voltar a cobrar, coloque o valor aqui)
  endereco:"Rua Bartolomeu Justino, Bairro São José - Vizinho à quadra do Monte", // aparece no topo e na retirada
  horario:{0:["18:00","00:00"],1:["18:00","00:00"],2:["18:00","00:00"],3:["18:00","00:00"],4:["18:00","00:00"],5:["18:00","00:00"],6:["18:00","00:00"]} // 0=domingo, null=fechado; "00:00" = meia-noite
};
