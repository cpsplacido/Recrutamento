import React from 'react';
import { DiscAnswers } from '../types';
import { DISC_QUESTIONS } from '../constants';
import { Button } from './ui/Button';

interface Props {
  answers: DiscAnswers;
  onChange: (answers: DiscAnswers) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export const StepDISC: React.FC<Props> = ({ answers, onChange, onSubmit, onBack, isSubmitting }) => {
  const handleAnswer = (questionId: string, value: string) => {
    onChange({ ...answers, [questionId]: value });
  };

  const isFormValid = () => {
    // Count total questions
    let totalQuestions = 0;
    DISC_QUESTIONS.forEach(block => totalQuestions += block.questions.length);
    // Check if we have an answer for every question
    return Object.keys(answers).length === totalQuestions;
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-light text-brand-dark mb-2">Perfil Comportamental (DISC)</h2>
        <p className="text-gray-500">Não há respostas certas ou erradas. Seja sincero sobre como você age no dia a dia.</p>
      </div>

      {DISC_QUESTIONS.map((block, index) => (
        <div key={index} className="bg-brand-beige/20 p-6 md:p-8 rounded-2xl border border-brand-beige/50">
          <h3 className="text-lg font-semibold text-brand-dark mb-6">
            {block.title}
          </h3>
          <div className="space-y-8">
            {block.questions.map(q => (
              <div key={q.id}>
                <p className="block text-brand-dark font-medium mb-4">{q.text}</p>
                <div className="grid grid-cols-1 gap-3">
                  {q.options?.map(opt => (
                    <label 
                      key={opt.value} 
                      className={`flex items-start p-4 rounded-lg cursor-pointer transition-all border-2
                        ${answers[q.id] === opt.value 
                          ? 'bg-white border-brand-green shadow-md' 
                          : 'bg-white/50 border-transparent hover:bg-white hover:border-gray-200'}
                      `}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt.value}
                        checked={answers[q.id] === opt.value}
                        onChange={() => handleAnswer(q.id, opt.value)}
                        className="mt-1 w-4 h-4 text-brand-green focus:ring-brand-green border-gray-300"
                      />
                      <span className="ml-3 text-gray-700 text-sm leading-relaxed">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex justify-between pt-4">
        <Button onClick={onBack} variant="secondary" disabled={isSubmitting}>
          Voltar
        </Button>
        <Button 
          onClick={onSubmit} 
          disabled={!isFormValid() || isSubmitting} 
          className="min-w-[200px]"
        >
          {isSubmitting ? 'Enviando...' : 'Finalizar Candidatura'}
        </Button>
      </div>
      
      {!isFormValid() && (
        <p className="text-center text-sm text-amber-600">
          Por favor, responda todas as questões para finalizar.
        </p>
      )}
    </div>
  );
};