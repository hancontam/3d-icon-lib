import fs from 'node:fs'; const root=new URL('../',import.meta.url);
const at=(s)=>new URL(s,root);
const vi=['Bình nước','Ly nước','Cốc cà phê','Sách mở','Bút chì','Chậu cây','Tai nghe','Điện thoại','Đồng hồ báo thức','Ba lô','Trái tim','Ngôi sao','Chuối','Kem','Bánh donut','Máy tính xách tay','Máy ảnh','Tay cầm chơi game','Bóng đèn','Mũ tốt nghiệp','Ngôi nhà','Chìa khóa','Ô','Đèn bàn','Lịch','Mặt trời','Đám mây','Mặt trăng','Bông hoa','Chuông','Ấm trà','Bánh cupcake','Pizza','Táo','Cam','Bánh sừng bò','Kéo','Máy bay giấy','Nốt nhạc','Quà','Phong bì','Mèo','Tên lửa','Cầu vồng','Bông tuyết','Tia chớp','Ghế sofa','Vương miện','Pin','Tin nhắn','Hoàn thành','Giọt nước','Ngọn lửa','Thư mục','Chiếc lá','Ổ khóa','Tìm kiếm','Cài đặt','Túi mua sắm','Đồng hồ bấm giờ'];
const ids='water-bottle water-glass coffee-mug open-book pencil potted-plant headphones smartphone alarm-clock backpack heart star banana ice-cream donut laptop camera game-controller light-bulb graduation-cap house key umbrella desk-lamp calendar sun cloud moon flower bell teapot cupcake pizza apple orange croissant scissors paper-plane music-note gift envelope cat rocket rainbow snowflake lightning sofa crown battery chat check droplet flame folder leaf lock search settings shopping-bag timer'.split(' ');
const map=new Map(ids.map((x,i)=>[x,vi[i]]));
const names=(p,ext)=>new Set(fs.readdirSync(at(p)).filter(n=>n.endsWith(ext)).map(n=>n.slice(0,-ext.length)));
const clay=names('assets/clay/','.webp'),pastel=names('assets/soft-pastel/','.webp'),png=names('icons/','.png');
for(const [variant,ids] of [['clay',clay],['soft-pastel',pastel]]){
 for(const id of ids){
  const name='assets/'+variant+'/'+id+'.webp', bytes=fs.readFileSync(at(name));
  if(bytes.length<20||bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP'||bytes.readUInt32LE(4)!==bytes.length-8)
   throw Error('Missing or incomplete WebP: '+name);
 }
}
for(const id of clay){
 if(!png.has(id))throw Error('Missing original: '+id);
 const name='assets/clay-transparent/'+id+'.png';
 const bytes=fs.readFileSync(at(name));
 if(bytes.length<33||bytes.toString('hex',0,8)!=='89504e470d0a1a0a'||bytes.readUInt32BE(16)!==1600||bytes.readUInt32BE(20)!==1600||bytes[25]!==6)
  throw Error('Expected a 1600 × 1600 RGBA PNG: '+name);
}
const all=[...new Set([...clay,...pastel])].sort(), featured=['water-bottle','camera','calendar','coffee-mug','moon','house'];
const cards=[...featured.filter(x=>all.includes(x)),...all.filter(x=>!featured.includes(x))].map(id=>({id,label:map.get(id)??id,clay:clay.has(id),pastel:pastel.has(id)}));
const body='// Generated with node scripts/manifest.mjs\nexport default '+JSON.stringify(cards,null,2)+';\n';
if(process.argv.includes('--check')){if(fs.readFileSync(at('assets/catalog.js'),'utf8').replace(/\r\n/g,'\n')!==body)throw Error('Outdated catalog')}
else fs.writeFileSync(at('assets/catalog.js'),body);
console.log(`${cards.length} icons / ${clay.size} Clay / ${pastel.size} Soft Pastel`);
