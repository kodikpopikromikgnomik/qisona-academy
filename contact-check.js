function validReplyChannel(via,value){
 if(typeof value!=='string'||value.length>240||/[\u0000-\u001f\u007f\u202a-\u202e]/.test(value))return false
 const s=value.trim(),phone=/^\+?\d{7,15}$/.test(s.replace(/[\s().-]/g,''))
 const link=/^https?:\/\/[^\s]+$/i.test(s)
 if(link){try{const u=new URL(s);if(!u.hostname.includes('.')||u.username||u.password)return false}catch{return false}}
 if(/^[a-z][a-z0-9+.-]*:/i.test(s)&&!link)return false
 switch(via){
 case 'Phone':return phone
 case 'WhatsApp':return phone||/^(?:https?:\/\/)?(?:wa\.me|(?:api\.)?whatsapp\.com)\/\S+$/i.test(s)
 case 'Telegram':return phone||/^@?[a-z0-9_]{5,32}$/i.test(s)||/^(?:https?:\/\/)?(?:t\.me|telegram\.me)\/\S+$/i.test(s)
 case 'Instagram':return /^@?[a-z0-9_.]{1,30}$/i.test(s)||/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/\S+$/i.test(s)
 case 'Email':return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)
 case 'Other':return link||phone||(s.length>=2&&/\p{L}/u.test(s))
 default:return false
 }
}
