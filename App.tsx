import React, { useState } from 'react';
import { AppState, CandidateProfile, TechnicalAnswers, DiscAnswers } from './types';
import { ProgressBar } from './components/ProgressBar';
import { Header } from './components/Header';
import { StepRegistration } from './components/StepRegistration';
import { StepTechnical } from './components/StepTechnical';
import { StepDISC } from './components/StepDISC';
import { SuccessScreen } from './components/SuccessScreen';
import { submitApplication } from './services/submissionService';

const INITIAL_PROFILE: CandidateProfile = {
  fullName: '',
  college: '',
  shift: '',
  period: '',
  email: '',
  phone: '',
  whatsapp: '',
  address: '',
  resumeType: 'file',
  resumeFile: null,
  resumeLink: '',
  portfolioType: 'link',
  portfolioFile: null,
  portfolioLink: '',
};

function App() {
  const [state, setState] = useState<AppState>({
    step: 1,
    profile: INITIAL_PROFILE,
    technical: {},
    disc: {},
    isSubmitting: false,
    submissionId: null,
  });

  const nextStep = () => setState(prev => ({ ...prev, step: prev.step + 1 }));
  const prevStep = () => setState(prev => ({ ...prev, step: prev.step - 1 }));

  const updateProfile = (profile: CandidateProfile) => setState(prev => ({ ...prev, profile }));
  const updateTechnical = (technical: TechnicalAnswers) => setState(prev => ({ ...prev, technical }));
  const updateDisc = (disc: DiscAnswers) => setState(prev => ({ ...prev, disc }));

  const handleSubmit = async () => {
    setState(prev => ({ ...prev, isSubmitting: true }));
    try {
      const result = await submitApplication(state);
      if (result.success) {
        setState(prev => ({ ...prev, step: 4, submissionId: result.id || '' }));
      }
    } catch (error) {
      alert("Houve um erro ao enviar sua candidatura. Por favor, tente novamente.");
    } finally {
      setState(prev => ({ ...prev, isSubmitting: false }));
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-[#525252]">
      {state.step < 4 && (
        <ProgressBar currentStep={state.step} totalSteps={3} />
      )}

      <main className="max-w-3xl mx-auto px-6 py-8 mt-8">
        
        {/* Logo visível em todas as etapas */}
        <Header />

        {state.step === 1 && (
          <StepRegistration 
            data={state.profile} 
            onChange={updateProfile} 
            onNext={nextStep} 
          />
        )}

        {state.step === 2 && (
          <StepTechnical 
            answers={state.technical} 
            onChange={updateTechnical} 
            onNext={nextStep}
            onBack={prevStep}
          />
        )}

        {state.step === 3 && (
          <StepDISC 
            answers={state.disc} 
            onChange={updateDisc} 
            onSubmit={handleSubmit}
            onBack={prevStep}
            isSubmitting={state.isSubmitting}
          />
        )}

        {state.step === 4 && (
          <SuccessScreen />
        )}
      </main>

      {/* Footer / Branding area - keeping it minimal */}
      <footer className="text-center py-6 text-xs text-gray-400">
        &copy; {new Date().getFullYear()} Recrutamento Escritório de Arquitetura
      </footer>
    </div>
  );
}

export default App;