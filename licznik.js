// Licznik bez ciasteczek: dodaje 1 do sumy „źródło.urządzenie.zdarzenie.dzień” w bazie AeroFlip. Nic o osobie nie zapisuje.
// Reguły: GameMobile/firebase/firestore.rules (web_stats). Klucz jest publiczny, jak w każdej aplikacji Firebase.
var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),
android=/Android/.test(navigator.userAgent);
function licz(skad,co){try{
if(navigator.webdriver||/bot|crawl|spider|externalhit|preview|lighthouse/i.test(navigator.userAgent))return;
if(['a_flip','b_bossowie','c_offline','youtube','instagram','facebook','tiktok','test'].indexOf(skad)<0)skad='inne';
var d=new Date(),p='projects/aeroflip-6a4b6/databases/(default)/documents',
id=[skad,ios?'ios':android?'android':'komputer',co,d.getUTCFullYear()+'-'+(d.getUTCMonth()+1)+'-'+d.getUTCDate()].join('.');
fetch('https://firestore.googleapis.com/v1/'+p+':commit?key=AIzaSyDueqG8QaP62vWab8tOT1oDZVOntf1tyqk',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain'},
body:JSON.stringify({writes:[{transform:{document:p+'/web_stats/'+id,fieldTransforms:[{fieldPath:'n',increment:{integerValue:'1'}}]}}]})}).catch(function(){});
}catch(e){}}
