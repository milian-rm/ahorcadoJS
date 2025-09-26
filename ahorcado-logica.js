let palabra = "texto"

let intento = 0;
let letrasIngresadas = []
let letrasPalabra = []
let letrasAdivinadas = Array(palabra.length)
for (let i = 0; i < palabra.length; i++) {
    letrasAdivinadas[i] = i
    letrasAdivinadas[i] = "______"
}


for (let i = 0; i < palabra.length; i++) {
        letrasPalabra.push(palabra[i])
    }

function leerPalabra(letra){
    
        if(!letrasIngresadas.includes(letra)){
            letrasIngresadas.push(letra)
            if(letrasPalabra.includes(letra)){
                for(let i = 0; i < letrasPalabra.length; i++){
                    if(letrasPalabra[i] === letra){
                        letrasAdivinadas[i] = letra;
                    }
                }
        
            }   
        }else{
            console.log("Ya habías ingresado esa letra")
        }

        
    
}


while(intento < 8){
    let letra = prompt("Ingresa una Letra")
    
    if(letrasPalabra.includes(letra)){
        leerPalabra(letra)
        for (adivinada of letrasAdivinadas) {
            console.log(adivinada)
        }
    }
    intento++;

}
