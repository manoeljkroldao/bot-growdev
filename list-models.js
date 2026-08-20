require('dotenv').config();

async function verificarModelos() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    console.log("📋 MODELOS DISPONÍVEIS NA SUA CHAVE:\n");
    if (data.models) {
      data.models.forEach(m => {
        if (m.supportedGenerationMethods.includes("generateContent")) {
          console.log(`👉 ${m.name.replace('models/', '')}`);
        }
      });
    } else {
      console.log("Erro na chave:", data);
    }
  } catch (err) {
    console.error("Erro na busca:", err);
  }
}

verificarModelos();