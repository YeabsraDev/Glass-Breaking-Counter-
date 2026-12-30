var glassNum = 30;

while (glassNum < 0) {
    if (glassNum > 0){

        glassNum -= 1;
        console.log(`one glass has been broken and the remain glass is 🍷${glassNum}🍷`)

    }else if(glassNum < 0){

        glassNum -= 1;
        console.log(`there is no glass lift`)

    }else{

        console.log(`there is problem in the code`)

    }
}