var glassNum = 30;

while (glassNum >= 0) {
    if (glassNum > 0){

        glassNum -= 1;
        document.getElementById("glassShow-el").innerHTML +=`<p>one glass has been broken and the remain glass is 🍷${glassNum}🍷</p>`

    }else if(glassNum == 0){

        glassNum -= 1;
        document.getElementById("glassShow-el").innerHTML += `<p>there is no glass lift</p>`
        break
    }else{
        console.log("there is a problem in code");
        
    }
}