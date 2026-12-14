f=require('fs'),[n]=f.readdirSync('/input/'),t=f.readFileSync('/input/'+n)+''
f.writeFileSync('/output/'+n.replace(/in$/,'out'),t.replace(/(.)\1*/g,m=>m.length+m[0]).replace(/.*\n/,''))