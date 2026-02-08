import React from 'react';
import { CheckCircle } from 'lucide-react';

export const SuccessScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in p-6">
      <div className="bg-green-100 p-6 rounded-full mb-8">
        <CheckCircle className="w-16 h-16 text-brand-green" />
      </div>
      <h2 className="text-4xl font-light text-brand-dark mb-6">Obrigado por se candidatar!</h2>
      <div className="max-w-md space-y-4 text-gray-600">
        <p className="text-lg">
          Suas informações foram enviadas com sucesso.
        </p>
        <p>
          Estamos analisando todos os perfis com atenção e, caso você seja selecionado(a), entraremos em contato para a segunda etapa do processo seletivo.
        </p>
        <div className="pt-8 text-sm text-gray-400">
          Agradecemos o seu interesse em fazer parte do nosso escritório.
        </div>
      </div>
    </div>
  );
};