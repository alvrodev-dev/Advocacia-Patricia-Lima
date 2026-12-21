import fs from 'node:fs'
for(const name of ['cormorant-garamond','dm-sans','manrope','libre-baskerville']){
 const root='node_modules/@fontsource/'+name+'/'
 for(const style of name==='cormorant-garamond'?['500-normal','500-italic']:['400-normal'])
 fs.copyFileSync(root+'files/'+name+'-latin-'+style+'.woff2','assets/fonts/'+name+style+'.woff2')
 fs.copyFileSync(root+'LICENSE','documentacao/'+name+'.txt')
}
fs.copyFileSync('node_modules/lucide-static/LICENSE','documentacao/lucide.txt')
const paths=`<path fill-rule="evenodd" d="M6 9H46C88 9 85 54 45 54H29V75Q29 79 42 79V81H7V79Q20 79 20 75V15Q20 11 6 11ZM29 12V51H43C72 51 73 12 43 12Z"/><path d="M34 28H63V30Q52 30 52 35V48H44V35Q44 30 34 30ZM44 51H52V89H70Q88 89 92 67H94L91 92H34V90Q44 90 44 85Z"/>`
for(const file of ['logo-principal','logo-horizontal','logo-bordo','logo-champagne','logo-branco','monograma','favicon']){
 const stacked=file==='logo-principal',symbol=!file.startsWith('logo'),fav=file==='favicon'
 const color=file==='logo-branco'?'#FFFFFF':file==='logo-champagne'||fav?'#C7A77B':'#481D2B'
 fs.writeFileSync('branding/'+file+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${symbol?'100 100':stacked?'400 232':'460 100'}" fill="${color}"><title>Patrícia Lima Advocacia</title>${fav?'<rect width="100" height="100" fill="#481D2B"/>':''}<g transform="translate(${stacked?'150 12':'0 0'})">${paths}</g>${symbol?'':`<g transform="translate(${stacked?'200 115':'285 0'})" text-anchor="middle"><text font-family="Georgia,serif" y="50" font-size="39" letter-spacing="4">PATRÍCIA LIMA</text><text y="83" font-family="Arial,sans-serif" font-size="15" letter-spacing="9">ADVOCACIA</text></g>`}</svg>`)
}
