import { AppState } from '../types';

// ==============================================================================
// PASSO FINAL PARA O LEIGO:
// 1. Copie a URL gerada no Passo 4 do tutorial ("App da Web: URL").
// 2. Cole DENTRO das aspas abaixo.
// Exemplo: const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx.../exec";
// ==============================================================================
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzmN32UseJE9mJl3jzpu-FcLOyGki4ddFIvfgYU2cL1Ye-aeQ_GXO0EN_wPMR--O7d3/exec"; 

// Utilitário para converter arquivo para Base64 (necessário para upload via JSON/API simples)
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove o prefixo "data:application/pdf;base64," para pegar apenas o conteúdo
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

export const submitApplication = async (data: AppState): Promise<{ success: boolean; id?: string }> => {
  console.log("Iniciando processo de envio...");

  // 1. Preparar arquivos (Converter para Base64 se existirem)
  let resumeBase64 = "";
  let portfolioBase64 = "";

  if (data.profile.resumeType === 'file' && data.profile.resumeFile) {
    console.log("Processando arquivo de currículo...");
    try {
      resumeBase64 = await fileToBase64(data.profile.resumeFile);
    } catch (e) {
      console.error("Erro ao processar currículo", e);
      throw new Error("Erro ao processar arquivo de currículo.");
    }
  }

  if (data.profile.portfolioType === 'file' && data.profile.portfolioFile) {
    console.log("Processando arquivo de portfólio...");
    try {
      portfolioBase64 = await fileToBase64(data.profile.portfolioFile);
    } catch (e) {
      console.error("Erro ao processar portfólio", e);
      throw new Error("Erro ao processar arquivo de portfólio.");
    }
  }

  // 2. Montar o Payload (Pacote de dados)
  const payload = {
    timestamp: new Date().toISOString(),
    profile: {
      ...data.profile,
      // Não enviamos o objeto File diretamente, enviamos os metadados e o conteúdo base64 abaixo
      resumeFile: null, 
      portfolioFile: null,
    },
    files: {
      resume: {
        type: data.profile.resumeType,
        name: data.profile.resumeFile?.name || "",
        content: resumeBase64, // Conteúdo do arquivo
        link: data.profile.resumeLink
      },
      portfolio: {
        type: data.profile.portfolioType,
        name: data.profile.portfolioFile?.name || "",
        content: portfolioBase64, // Conteúdo do arquivo
        link: data.profile.portfolioLink
      }
    },
    technical: data.technical,
    disc: data.disc,
  };

  // 3. Tentar envio real se a URL estiver configurada
  if (GOOGLE_SCRIPT_URL) {
    try {
      console.log("Enviando para Google Apps Script...", GOOGLE_SCRIPT_URL);
      
      // IMPORTANTE: O Google Apps Script retorna um redirecionamento 302 às vezes, 
      // ou bloqueia CORS se houver erro interno. 
      // O 'no-cors' permite enviar os dados (Fire and Forget), mas não permite ler a resposta detalhada.
      // Para ler a resposta JSON, o script do Google deve estar perfeito e publico.
      // Vamos tentar o método padrão, se falhar, avisamos.

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      // O fetch direto pode falhar com CORS se o script devolver erro. 
      // Mas se o script devolver o JSON correto com os headers, funciona.
      
      if (!response.ok) {
        // Fallback: As vezes o dado foi salvo mas o retorno deu erro de rede.
        // Vamos considerar sucesso se não for erro 400/500 explícito do servidor
        console.warn("Resposta da rede não foi ok, mas pode ter enviado.");
      }

      const result = await response.json();
      
      if (result.result === 'error') {
         throw new Error(result.message);
      }

      console.log("Sucesso real:", result);
      return { success: true, id: result.id || "GAS-ID" };

    } catch (error) {
      console.error("Falha no envio real:", error);
      // Se for erro de CORS, geralmente significa que o script falhou internamente.
      throw new Error("Erro de conexão com o Google Drive. Verifique se a URL está correta e implantada como 'Qualquer Pessoa'."); 
    }
  }

  // 4. MODO SIMULAÇÃO (Se não houver URL configurada)
  console.log("--- MODO SIMULAÇÃO ---");
  console.log("Nenhuma URL de Backend configurada no arquivo submissionService.ts");
  console.log("Configure a variável GOOGLE_SCRIPT_URL para salvar de verdade.");
  console.log("Payload:", payload);

  await new Promise(resolve => setTimeout(resolve, 2000));

  return { success: true, id: "SIM-" + Math.random().toString(36).substr(2, 9) };
};