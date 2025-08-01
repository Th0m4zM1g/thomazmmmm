function criptografar() {
    const input = document.getElementById("inputText").value;
    const resultado = document.getElementById("resultado");
  
    const deslocamento = 2;
    let invertido = input.split("").reverse().join("");
    let criptografado = "";
  
    for (let i = 0; i < invertido.length; i++) {
      const char = invertido[i];
      if (char.match(/[a-zA-Z]/)) {
        const base = char === char.toUpperCase() ? 65 : 97;
        const codigo = char.charCodeAt(0);
        const novoCodigo = ((codigo - base + deslocamento) % 26) + base;
        criptografado += String.fromCharCode(novoCodigo);
      } else {
        criptografado += char;
      }
    }
  
    resultado.textContent = `Mensagem criptografada: ${criptografado}`;
  }
  