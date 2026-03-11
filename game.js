let saldo = 1000

function actualizarSaldo(){
document.getElementById("saldo").innerText = saldo
}

function slot(){

let apuesta = 100

if(saldo < apuesta){
document.getElementById("resultado").innerText = "No tenés fichas"
return
}

saldo -= apuesta

let random = Math.floor(Math.random()*5)

if(random === 2){
saldo += 500
document.getElementById("resultado").innerText = "🎉 GANASTE 500"
}else{
document.getElementById("resultado").innerText = "😢 Perdiste"
}

actualizarSaldo()
}

function ruleta(){

let apuesta = 100

if(saldo < apuesta){
document.getElementById("resultado").innerText = "No tenés fichas"
return
}

saldo -= apuesta

let numero = Math.floor(Math.random()*10)

if(numero === 7){
saldo += 700
document.getElementById("resultado").innerText = "🔥 Salió 7! Ganaste 700"
}else{
document.getElementById("resultado").innerText = "Ruleta: salió "+numero
}

actualizarSaldo()
}