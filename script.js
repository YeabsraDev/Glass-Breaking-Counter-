var glassNum = 30;

while (glassNum >= 0) {


    if (glassNum > 0){
        // after u learn function make v2
        glassNum -= 1;
        setTimeout(() => {
           
            document.getElementById("glassShow-el").innerHTML +=`<p> 1 glass broken,🍷${glassNum}🍷 left </p> <br />`
        }, 3000);
        
    }else if(glassNum == 0){

        glassNum -= 1;
        document.getElementById("glassShow-el").innerHTML += `<p>there is no glass lift</p>`
        break
    }else{
        console.log("there is a problem in code");
        
    }
}