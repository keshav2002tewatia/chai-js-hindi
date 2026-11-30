const userEmail = "h@itesh.ai"

if(userEmail){
    console.log("got user email");
                                               // isme maan lete h ki h jse koi condition nhi di isme
}else{
    console.log("don't have user email");
    
}

//false values( kin kin values ko false assum kiya jata h)

 //false, 0, -0, bigInt 0n, "", null, undefined, NaN


 //truthy values

 // "0", 'false', " ", [], {}, function(){}, 

 const emptyObj = {}

 if(Object.keys(emptyObj).length===0){          // empty object check krne k eliye
    console.log("object is empty");
    
 }