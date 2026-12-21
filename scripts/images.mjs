import sharp from 'sharp'
for(const [i,id] of [6636291,6585601,7534804,4050315,4467735].entries()){
const source=sharp('scripts/originais/hd'+id+'.jpg')
if(!i)source.resize(1150,1380,{position:'west'})
else source.resize(i===1?1300:850)
await source.webp({quality:87}).toFile('assets/images/'+['sala','arquitetura','leitura0','leitura1','leitura2'][i]+'.webp')
}
