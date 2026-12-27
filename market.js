(()=>{
const lang=document.documentElement.lang;
const names={
 ru:'Регион и валюта|Страна|Валюта|Международный рынок|Применить|Цена по запросу|Итого|Связаться|Язык сайта не гарантирует проведение занятий на этом языке. Уточните доступность наставника.|Формат занятий|Обсудить|Индивидуально|В группе|Как ответить|Язык сайта|Закрыть|Укажите контакт для выбранного способа связи.|Учебный пример, не стоимость занятий|Условия оплаты|Планируем скидки и оплату частями. Условия пока не утверждены.|Платежи|Скидка',
 en:'Region and currency|Country|Currency|International|Apply|Price on request|Total|Contact us|The interface language may differ from the teaching language. Please check tutor availability.|Lesson format|Discuss options|One-to-one|Group|Preferred channel|Site language|Close|Enter a valid contact for this channel.|Practice example, not tuition|Payment terms|Installments and discounts are planned. Terms are not final.|Payments|Discount',
 ka:'რეგიონი და ვალუტა|ქვეყანა|ვალუტა|საერთაშორისო|შენახვა|ფასი მოთხოვნით|სულ|კონტაქტი|საიტის ენა არ ნიშნავს, რომ გაკვეთილი ამ ენაზე ჩატარდება. გადაამოწმე მენტორის ხელმისაწვდომობა.|გაკვეთილის ფორმატი|განვიხილოთ|ინდივიდუალური|ჯგუფური|კავშირის გზა|საიტის ენა|დახურვა|მიუთითე სწორი საკონტაქტო მონაცემი.|სასწავლო მაგალითი, არა სწავლის ფასი|გადახდის პირობები|განვიხილავთ ფასდაკლებებსა და ნაწილობრივ გადახდას. პირობები ჯერ არ დამტკიცებულა.|გადახდები|ფასდაკლება',
 tr:'Bölge ve para birimi|Ülke|Para birimi|Uluslararası|Uygula|Fiyat için iletişime geç|Toplam|İletişim|Site dili, derslerin o dilde verileceğini garanti etmez. Eğitmen uygunluğunu sorun.|Ders biçimi|Görüşelim|Bire bir|Grup|İletişim tercihi|Site dili|Kapat|Bu kanal için geçerli bir iletişim bilgisi girin.|Örnek hesap, eğitim ücreti değildir|Ödeme koşulları|Taksit ve indirim planlanıyor. Koşullar henüz kesinleşmedi.|Ödemeler|İndirim'
}[lang].split('|');
const currencies={RUB:'₽',GEL:'₾',USD:'$',EUR:'€',TRY:'₺'};
const defaults={ru:['RU','RUB'],ka:['GE','GEL'],en:['INT','USD'],tr:['TR','TRY']};
const codes='INT RU GE TR US GB DE FR ES IT PT NL BE AT CH IE GR PL FI SE DK NO CZ CY AM AZ KZ UA BY MD KG UZ AE IL IN CA AU BR JP CN KR MX AR NZ AL AD AO AG AF DZ AI AS AQ AW AX BA BB BD BF BG BH BI BJ BL BM BN BO BQ BS BT BV BW BZ CC CD CF CG CI CK CL CM CO CR CU CV CW CX DJ DM DO EC EE EG EH ER ET FJ FK FM FO GA GD GF GG GH GI GL GM GN GP GQ GS GT GU GW GY HK HM HN HR HT HU ID IM IO IQ IR IS JE JM JO KE KH KI KM KN KP KW KY LA LB LC LI LK LR LS LT LU LV LY MA MC ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MY MZ NA NC NE NF NG NI NP NR NU OM PA PE PF PG PH PK PM PN PR PS PW PY QA RE RO RS RW SA SB SC SD SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TT TV TW TZ UG UM UY VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const regionNames=new Intl.DisplayNames([lang],{type:'region'});
const countries=Object.fromEntries(codes.map(k=>[k,k==='INT'?names[3]:regionNames.of(k)]));
let [country,currency]=defaults[lang];
try{const saved=JSON.parse(memory12.local.getItem('qisona-region'));if(codes.includes(saved?.country)&&Object.hasOwn(currencies,saved?.currency))({country,currency}=saved)}catch{}
try{const params=new URLSearchParams(location.search);if(codes.includes(params.get('country'))&&Object.hasOwn(currencies,params.get('currency'))){country=params.get('country');currency=params.get('currency')}}catch{}
const money=n=>new Intl.NumberFormat(lang,{style:'currency',currency,minimumFractionDigits:0,maximumFractionDigits:2}).format(n);
const opts=(map,value)=>Object.entries(map).map(([v,n])=>'<option value="'+v+'" '+(value===v?'selected':'')+'>'+n+'</option>').join('');
const controls=()=>`<div class="selects9"><label>${names[1]}<select name="country">${opts(countries,country)}</select></label><label>${names[2]}<select name="currency">${opts(Object.fromEntries(Object.entries(currencies).map(([k,v])=>[k,k+' '+v])),currency)}</select></label></div>`;
const settings=()=>[names[14]+': '+lang.toUpperCase(),names[1]+': '+countries[country],names[2]+': '+currency].join('\n');
const demo={RUB:[1500,1200,690,124800,1800,4500,6500],GEL:[45,32,14,3800,55,120,190],USD:[25,19,8,2100,30,70,100],EUR:[20,16,7,1800,28,65,90],TRY:[600,390,180,43000,750,1800,2600]}[currency];
window.market={country,currency,money,names,controls,settings,countries,demo,save(c,u){try{memory12.local.setItem('qisona-region',JSON.stringify({country:c,currency:u}))}catch{}}};
})();
