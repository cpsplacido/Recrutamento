import React from 'react';
import { TechnicalAnswers, Question, QuestionType } from '../types';
import { TECHNICAL_QUESTIONS } from '../constants';
import { Button } from './ui/Button';

interface Props {
  answers: TechnicalAnswers;
  onChange: (answers: TechnicalAnswers) => void;
  onNext: () => void;
  onBack: () => void;
}

export const StepTechnical: React.FC<Props> = ({ answers, onChange, onNext, onBack }) => {

  const handleAnswer = (questionId: string, value: string | string[], type: QuestionType, maxSelections?: number) => {
    if (type === QuestionType.CHECKBOX) {
      const currentValues = (answers[questionId] as string[]) || [];
      const newValue = value as string;
      
      let newSelection: string[];
      if (currentValues.includes(newValue)) {
        newSelection = currentValues.filter(v => v !== newValue);
      } else {
        if (maxSelections && currentValues.length >= maxSelections) return;
        newSelection = [...currentValues, newValue];
      }
      onChange({ ...answers, [questionId]: newSelection });
    } else {
      onChange({ ...answers, [questionId]: value });
    }
  };

  const isConditionMet = (question: Question): boolean => {
    if (!question.conditionalOn) return true;
    const parentAnswer = answers[question.conditionalOn.questionId];
    
    // Logic specific to the prompts requirements
    if (question.conditionalOn.questionId === 'ja_estagiou') {
        // "Sim - até 6" or "Sim - mais de 6" both contain "sim"
        if (typeof parentAnswer === 'string' && parentAnswer.includes(question.conditionalOn.value)) {
            return true;
        }
        return false;
    }
    
    // General check for specific values
    if (Array.isArray(parentAnswer)) {
      return parentAnswer.includes(question.conditionalOn.value);
    }
    return parentAnswer === question.conditionalOn.value;
  };

  const renderQuestion = (question: Question) => {
    if (!isConditionMet(question)) return null;

    return (
      <div key={question.id} className="mb-8">
        <label className="block text-brand-dark font-medium mb-3">
          {question.text}
          {question.maxSelections && <span className="text-sm font-normal text-gray-500 ml-2">(Máx {question.maxSelections})</span>}
        </label>
        
        <div className="space-y-2">
          {question.type === QuestionType.RADIO && question.options?.map(opt => (
            <label key={opt.value} className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name={question.id}
                value={opt.value}
                checked={answers[question.id] === opt.value}
                onChange={() => handleAnswer(question.id, opt.value, QuestionType.RADIO)}
                className="w-4 h-4 text-brand-green focus:ring-brand-green border-gray-300"
              />
              <span className="ml-3 text-gray-700">{opt.label}</span>
            </label>
          ))}

          {question.type === QuestionType.CHECKBOX && question.options?.map(opt => (
            <label key={opt.value} className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                value={opt.value}
                checked={(answers[question.id] as string[])?.includes(opt.value) || false}
                onChange={() => handleAnswer(question.id, opt.value, QuestionType.CHECKBOX, question.maxSelections)}
                className="w-4 h-4 text-brand-green rounded focus:ring-brand-green border-gray-300"
              />
              <span className="ml-3 text-gray-700">{opt.label}</span>
            </label>
          ))}

          {question.type === QuestionType.SCALE && (
            <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
              {[1, 2, 3, 4, 5].map(num => (
                <label key={num} className="flex flex-col items-center cursor-pointer">
                  <span className="text-xs text-gray-500 mb-1">{num === 1 ? 'Baixo' : num === 5 ? 'Alto' : ''}</span>
                  <input
                    type="radio"
                    name={question.id}
                    value={num.toString()}
                    checked={answers[question.id] === num.toString()}
                    onChange={() => handleAnswer(question.id, num.toString(), QuestionType.SCALE)}
                    className="w-6 h-6 text-brand-green focus:ring-brand-green border-gray-300"
                  />
                  <span className="mt-1 font-medium text-gray-700">{num}</span>
                </label>
              ))}
            </div>
          )}

          {question.type === QuestionType.TEXT && (
             <textarea
                value={(answers[question.id] as string) || ''}
                onChange={(e) => handleAnswer(question.id, e.target.value, QuestionType.TEXT)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none min-h-[80px]"
                placeholder="Digite sua resposta aqui..."
             />
          )}
        </div>
      </div>
    );
  };

  // Simple validation: check if visible questions are answered
  const isFormValid = () => {
    // In a real app we'd validate deeply, for this demo we allow partial progress or check major fields
    // Let's enforce at least one answer per block for a better UX feel
    return Object.keys(answers).length >= 5; 
  };

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-light text-brand-dark mb-2">Avaliação Técnica</h2>
        <p className="text-gray-500">Conte um pouco sobre suas experiências e habilidades.</p>
      </div>

      {TECHNICAL_QUESTIONS.map((block, index) => (
        <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-brand-green mb-6 border-b border-brand-beige pb-2">
            {block.title}
          </h3>
          <div className="space-y-4">
            {block.questions.map(q => renderQuestion(q))}
          </div>
        </div>
      ))}

      <div className="flex justify-between pt-4">
        <Button onClick={onBack} variant="secondary">
          Voltar
        </Button>
        <Button onClick={onNext} disabled={!isFormValid()} className="min-w-[200px]">
          Próxima Etapa
        </Button>
      </div>
    </div>
  );
};