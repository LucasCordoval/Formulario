let cnpj = document.getElementById("cnpj")
cnpj.addEventListener("input", () => {
    let CNPJ = document.getElementById("cnpj").value
    CNPJ = CNPJ.slice(0, 18)
      document.getElementById("cnpj").value = CNPJ

    if (CNPJ[2] != ".") {
        if (CNPJ[2] != undefined) {
           document.getElementById("cnpj").value = CNPJ.slice(0, 2) + "." + CNPJ.slice(2)
        }
    }
    if (CNPJ[6] != ".") {
        if (CNPJ[6] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 6) + "." + CNPJ.slice(6)
        }
    }
    if (CNPJ[10] != "/") {
        if (CNPJ[10] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 10) + "/" + CNPJ.slice(10)
        }
    }
    if (CNPJ[15] != "-") {
        if (CNPJ[15] != undefined) {
            document.getElementById("cnpj").value = CNPJ.slice(0, 15) + "-" + CNPJ.slice(15)
        }
    }
});
let cep = document.getElementById("cep")
cep.addEventListener("input", () => {
    let CEP = document.getElementById("cep").value
    CEP = CEP.slice(0, 18)
      document.getElementById("cep").value = CEP

    if (CEP[2] != ".") {
        if (CEP[2] != undefined) {
           document.getElementById("cep").value = CEP.slice(0, 2) + "." + CEP.slice(2)
        }
    }
    if (CEP[6] != "-") {
        if (CEP[6] != undefined) {
            document.getElementById("cep").value = CEP.slice(0, 6) + "-" + CEP.slice(6)
        }
    }
});
let cpf = document.getElementById("cpf")
cpf.addEventListener("input", () => {
    let CPF = document.getElementById("cpf").value
    CPF = CPF.slice(0, 14)
      document.getElementById("cpf").value = CPF

    if (CPF[3] != ".") {
        if (CPF[3] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 3) + "." + CPF.slice(3)
        }
    }
  
     if (CPF[7] != ".") {
        if (CPF[7] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 7) + "." + CPF.slice(7)
        }
    }
    
    if (CPF[11] != "-") {
        if (CPF[11] != undefined) {
           document.getElementById("cpf").value = CPF.slice(0, 11) + "-" + CPF.slice(11)
        }
    }
});
let tel = document.getElementById("tel")
tel.addEventListener("input", () => {
    let TEL = document.getElementById("tel").value
    TEL = TEL.slice(0, 16)
      document.getElementById("tel").value = TEL

    if (TEL[0] != "(") {
        if (TEL[0] != undefined) {
           document.getElementById("tel").value = TEL.slice(0, 0) + "(" + TEL.slice(0)
        }
    }
    if (TEL[3] != ")") {
        if (TEL[3] != undefined) {
           document.getElementById("tel").value = TEL.slice(0, 3) + ")" + TEL.slice(3)
        }
    }
     if (TEL[4] != " ") {
        if (TEL[4] != undefined) {
           document.getElementById("tel").value = TEL.slice(0, 4) + " " + TEL.slice(4)
        }
    }
      if (TEL[6] != " ") {
        if (TEL[6] != undefined) {
           document.getElementById("tel").value = TEL.slice(0, 6) + " " + TEL.slice(6)
        }
    }
     if (TEL[11] != "-") {
        if (TEL[11] != undefined) {
           document.getElementById("tel").value = TEL.slice(0, 11) + "-" + TEL.slice(11)
        }
    }
  
});
let cod = document.getElementById("cod")
cod.addEventListener("input", () => {
    let COD = document.getElementById("cod").value
    COD = COD.slice(0, 20)
      document.getElementById("cod").value = COD

    if (COD[2] != "_") {
        if (COD[2] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 2) + "_" + COD.slice(2)
        }
    }
    if (COD[5] != "/") {
        if (COD[5] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 5) + "/" + COD.slice(5)
        }
    }
       if (COD[6] != "/") {
        if (COD[6] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 6) + "/" + COD.slice(6)
        }
    }
      if (COD[10] != "-") {
        if (COD[10] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 10) + "-" + COD.slice(10)
        }
    }
    if (COD[14] != ".") {
        if (COD[14] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 14) + "." + COD.slice(14)
        }
    }
    if (COD[15] != "9") {
        if (COD[15] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 15) + "9" + COD.slice(15)
        }
    }
    if (COD[15] != ".") {
        if (COD[15] != undefined) {
           document.getElementById("cod").value = COD.slice(0, 15) + "." + COD.slice(15)
        }
    }

  
});

const btn = document.getElementById("btnEnviar");
const confirmacao = document.getElementById("concluido");

    btn.addEventListener("click", function() {
      confirmacao.style.display = "grid"; 
    });

    function fecharConfirmacao() {
      confirmacao.style.display = "none"; 
    }


