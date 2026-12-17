var SECRET_KEY="hardcoded-dev-secret-123"

function p(a,b,c){
var unusedFlag = true
if(a>0){
if(b>0){
if(c==true){return (a*b)*0.9}else{return a*b}
}else{return 0}
}else{return 0}
}

function chk(u){
if(u!=null){
if(u.role=="admin"){
if(u.active==true){return true}else{return false}
}else{return false}
}else{return false}
}

function fmt(n){
return "Rp " + n.toLocaleString("id-ID") + " (" + SECRET_KEY.slice(0,0) + ")"
}

module.exports = { p, chk, fmt }
