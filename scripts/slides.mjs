import Pptx from 'pptxgenjs'
import sharp from 'sharp'
import {dados as d} from '../config.js'
const bord='481D2B',ivory='F9F6F1',gold='C7A77B',sand='EDE3D8'
const media={}
for(let file of ['01-home-desktop','02-home-mobile','03-institucional','04-areas-atuacao','05-atendimento','06-artigos','07-contato','mobile-atuacao','mobile-contato']){
 const {data,info}=await sharp('screenshots/'+file+'.png').jpeg({quality:94}).toBuffer({resolveWithObject:true})
 media[file.split('-')[0]==='mobile'?file:file.slice(0,2)]=['data:image/jpeg;base64,'+data.toString('base64'),info.height/info.width]
}
for(let name of ['logo-bordo','logo-champagne','monograma']){
 const {data,info}=await sharp('branding/'+name+'.svg',{density:400}).png().toBuffer({resolveWithObject:true})
 media[name]=['data:image/png;base64,'+data.toString('base64'),info.height/info.width]
}
for(const commercial of [false,true]){
const ppt=new Pptx()
ppt.layout='LAYOUT_WIDE';ppt.author=d.autor;ppt.title=d.nome
let s,color,n=0
function rect(x,y,w,h,fill,round=false){
 s.addShape(round?'roundRect':'rect',{x,y,w,h,rectRadius:.12,line:{transparency:100},fill:{color:fill}})}
function txt(text,x,y,w,h,fontSize=16,opts={}){
 s.addText(text,{x,y,w,h,fontSize,fontFace:'Arial',color,margin:0,paraSpaceAfter:0,paraSpaceBefore:0,valign:'middle',lang:'pt-BR',...opts})}
function title(t,x,y,w,h,size=36){txt(t,x,y,w,h,size,{fontFace:'Georgia'})}
function pic(key,x,y,w){const [data,r]=media[key];s.addImage({data,x,y,w,h:w*r})}
function laptop(x,y,w){
 const h=w*media['01'][1]
 rect(x-.115,y-.14,w+.23,h+.29,'302A2B',true);pic('01',x,y,w)
 rect(x-.39,y+h+.13,w+.78,.105,'B8AFA8',true)
 rect(x+w*.4,y+h+.13,w*.2,.05,'776F6A',true)}
function phone(key,x,y,w){
 rect(x-.085,y-.14,w+.17,w*media[key][1]+.28,'292526',true)
 pic(key,x,y,w);rect(x+.37*w,y-.09,.26*w,.03,'948888',true)}
function page(label,inverse=false){
 s=ppt.addSlide();n++;s.background={color:inverse?bord:ivory};color=inverse?ivory:bord
 rect(.59,.52,.55,.018,gold)
 txt(label.toUpperCase(),1.34,.34,8,.36,10,{charSpacing:2})
 txt('PL    /    '+String(n).padStart(2,'0'),10.55,.34,2.12,.36,11,{align:'right',charSpacing:1})
 rect(.59,6.81,12.08,.012,gold)
 txt('PATRÍCIA LIMA ADVOCACIA',.59,6.93,6,.27,9,{charSpacing:2})
 txt('ESTUDO DE PRESENÇA DIGITAL     ·     ÁLVARO JOSÉ',6.33,6.93,6.34,.27,9,{align:'right',charSpacing:1})}
function rows(lines,x,y,w,step=.73,size=15){
 lines.forEach((line,i)=>{rect(x,y+i*step,w,.009,gold);txt(String(i+1).padStart(2,'0'),x,y+i*step,.47,step,11,{fontFace:'Georgia',italic:true});txt(line,x+.58,y+i*step,w-.6,step,size)})}
page('Conceito institucional')
pic('logo-bordo',.65,1.48,3.89)
title('Proposta de\npresença digital',.64,2.85,5.36,1.63,34)
txt('Uma prévia exclusiva para Patrícia Lima,\nem Cachoeira Paulista.',.68,4.9,4.87,.91,15)
rect(6.28,1.35,6.35,4.83,sand);laptop(6.12,1.98,6.22)
page('Oportunidade')
title('Um endereço próprio para o escritório',.6,1.12,12,.94,34)
pic('03',.6,2.54,6.98)
txt('Antes da primeira conversa, quem procura orientação pode conhecer a profissional, localizar o escritório e escolher como entrar em contato.',8.02,2.38,4.48,2.14,18)
txt('Uma página institucional reúne essas informações em um endereço que pode ser compartilhado junto ao cartão profissional.',8.02,4.78,4.4,1.45,15)
page('Identidade visual',true)
rect(.65,1.28,4.36,4.93,ivory);pic('monograma',1.61,1.96,2.43);pic('logo-bordo',1.14,4.8,3.36)
title('A assinatura PL',5.62,1.26,6.76,.85)
txt('As iniciais entrelaçadas identificam o escritório no cabeçalho, na aba do navegador e na marca-d’água.',5.65,2.45,6.62,1.14)
;['632B3D',gold,ivory,sand,'292526'].forEach((v,i)=>{rect(5.67+i*1.39,3.99,1.26,.56,v);txt('#'+v,5.67+i*1.39,4.64,1.29,.28,10)})
txt('Cormorant Garamond e Libre Baskerville nos destaques.\nDM Sans e Manrope para leitura e navegação.',5.68,5.35,6.9,.88,15)
page('Experiência no computador')
laptop(1,1.41,8.13)
title('O primeiro\nolhar',9.83,1.9,2.91,1.49,30)
txt('A fotografia emoldurada acompanha a mensagem de acolhimento. O menu fixo mantém o contato acessível durante a leitura.',9.86,3.65,2.78,2.37,15)
page('Experiência no celular',true)
;['02','mobile-atuacao','mobile-contato'].forEach((key,i)=>{let x=1.56+4.02*i;phone(key,x,1.12,2.23);txt(['Página inicial','Áreas de atuação','Contato'][i],x-.4,6.17,3.03,.4,14,{align:'center'})})
page('Funcionalidades')
title('Do perfil à conversa',.6,1.08,12,.94)
rows(['Apresentação profissional','Áreas de atuação expansíveis','WhatsApp após aprovação','Localização no Google Maps','Conteúdo informativo','Navegação responsiva'],.63,2.46,4.83,.64)
pic('04',5.94,2.37,6.72)
page('Benefícios')
title('Informação disponível, mesmo fora do expediente',.61,1.18,12.08,.86,30)
pic('06',.61,2.56,6.65)
rows(['Informações organizadas por assunto','Contato fácil de encontrar','Identidade própria em todas as telas','Consulta aos conteúdos a qualquer hora','Comunicação profissional consistente'],7.76,2.43,4.9,.75,14)
if(commercial){
 page('Investimento',true)
 title('Site institucional personalizado',.6,1.14,12,.93,34)
 title('R$ 800,00',.61,2.65,5.2,1.03,46)
 txt('50% na contratação e 50% na entrega.',.65,3.94,5.03,.57,16)
 txt('Manutenção opcional de R$ 80,00 mensais.',.65,4.68,5.21,.57,15)
 rows(['Desenvolvimento front-end e identidade visual conceitual','Layout responsivo','Integração com WhatsApp e localização','SEO técnico inicial e publicação','Duas rodadas de alterações'],5.99,2.36,6.68,.61,14)
 txt('Domínio e hospedagem cobrados separadamente. Backend, painel administrativo e funcionalidades dinâmicas mediante orçamento complementar.',.65,5.77,11.84,.76,14,{color:'EDE3D8'})
}
page('Cronograma')
title('Sete dias úteis',.65,1.49,5.03,1.06,39)
txt('Prazo estimado a partir do recebimento dos materiais necessários.',.68,2.98,4.19,1.12,18)
txt('Para começar, precisamos validar os dados profissionais, as áreas de atuação, os textos e as imagens autorizadas.',.68,4.72,4.52,1.35,14)
;[['Dia 1','Validação dos materiais'],['Dia 2','Personalização da identidade'],['Dias 3 e 4','Desenvolvimento das páginas'],['Dias 5 e 6','Revisão, ajustes e testes'],['Dia 7','Aprovação e publicação autorizada']].forEach(([when,t],i)=>{let y=1.6+i*.91;rect(5.75,y,6.89,.012,gold);txt(when,5.75,y,1.65,.91,14,{italic:true});txt(t,7.46,y,5.14,.91,16)})
page('Encerramento',true)
pic('logo-champagne',.69,1.49,3.57)
title('Uma presença digital que traduz sua identidade profissional.',.65,2.65,7.59,2.27,32)
txt(d.autor+'   /   '+d.cargo+'\n'+d.regiao,.69,5.44,6.93,.84,15)
phone('02',9.15,1.26,2.32)
await ppt.writeFile({fileName:'apresentacao/'+(commercial?'Proposta_Comercial':'Apresentacao')+'_Patricia_Lima.pptx'})
}
