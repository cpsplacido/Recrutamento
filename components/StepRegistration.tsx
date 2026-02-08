import React from 'react';
import { CandidateProfile } from '../types';
import { Button } from './ui/Button';
import { Upload, Link as LinkIcon, FileText, User, Phone, Smartphone } from 'lucide-react';

interface Props {
  data: CandidateProfile;
  onChange: (data: CandidateProfile) => void;
  onNext: () => void;
}

export const StepRegistration: React.FC<Props> = ({ data, onChange, onNext }) => {
  const handleChange = (field: keyof CandidateProfile, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleFileChange = (field: 'resumeFile' | 'portfolioFile', e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleChange(field, e.target.files[0]);
    }
  };

  const isFormValid = () => {
    // Validação completa de todos os campos obrigatórios
    const basicInfo = 
      data.fullName && 
      data.college && 
      data.shift && 
      data.period && 
      data.email && 
      data.phone && // Agora tem campo de input
      data.whatsapp && 
      data.address;

    const resume = data.resumeType === 'file' ? !!data.resumeFile : !!data.resumeLink;
    const portfolio = data.portfolioType === 'file' ? !!data.portfolioFile : !!data.portfolioLink;
    
    return !!basicInfo && resume && portfolio;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-light text-brand-dark mb-2">Cadastro do Candidato</h2>
        <p className="text-gray-500">Vamos começar com suas informações básicas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">Nome Completo *</label>
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={data.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all"
              placeholder="Seu nome completo"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">Faculdade *</label>
          <input
            type="text"
            value={data.college}
            onChange={(e) => handleChange('college', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
            placeholder="Nome da instituição"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">Turno de Estudo *</label>
          <select
            value={data.shift}
            onChange={(e) => handleChange('shift', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
          >
            <option value="">Selecione</option>
            <option value="manhã">Manhã</option>
            <option value="tarde">Tarde</option>
            <option value="noite">Noite</option>
            <option value="integral">Integral</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">Período Atual *</label>
          <input
            type="text"
            value={data.period}
            onChange={(e) => handleChange('period', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
            placeholder="Ex: 6º Semestre"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">E-mail *</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
            placeholder="seu@email.com"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">Telefone *</label>
          <div className="relative">
            <Phone className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="tel"
              value={data.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
              placeholder="(00) 0000-0000"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-brand-dark">WhatsApp *</label>
          <div className="relative">
            <Smartphone className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="tel"
              value={data.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
              placeholder="(00) 00000-0000"
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-sm font-medium text-brand-dark">Endereço Residencial *</label>
          <input
            type="text"
            value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
            placeholder="Rua, número, bairro e cidade"
          />
        </div>
      </div>

      <div className="border-t border-gray-200 my-8 pt-8">
        <h3 className="text-xl font-light text-brand-dark mb-6">Arquivos e Portfólio</h3>
        
        {/* Resume Section */}
        <div className="bg-brand-white p-6 rounded-xl border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="text-brand-green" />
              <span className="font-medium">Currículo *</span>
            </div>
            <div className="flex bg-gray-200 rounded-lg p-1 text-sm">
              <button
                onClick={() => handleChange('resumeType', 'file')}
                className={`px-3 py-1 rounded-md transition-all ${data.resumeType === 'file' ? 'bg-white shadow-sm text-brand-dark' : 'text-gray-500'}`}
              >
                Arquivo
              </button>
              <button
                onClick={() => handleChange('resumeType', 'link')}
                className={`px-3 py-1 rounded-md transition-all ${data.resumeType === 'link' ? 'bg-white shadow-sm text-brand-dark' : 'text-gray-500'}`}
              >
                Link
              </button>
            </div>
          </div>

          {data.resumeType === 'file' ? (
            <div className="relative group">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => handleFileChange('resumeFile', e)}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-brand-green hover:bg-brand-green/5 transition-all"
              >
                <Upload className="w-8 h-8 text-gray-400 mb-2 group-hover:text-brand-green" />
                <span className="text-sm text-gray-500">
                  {data.resumeFile ? data.resumeFile.name : "Clique para fazer upload (PDF/DOC)"}
                </span>
              </label>
            </div>
          ) : (
            <div className="relative">
               <LinkIcon className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
               <input
                type="url"
                value={data.resumeLink}
                onChange={(e) => handleChange('resumeLink', e.target.value)}
                placeholder="Cole o link do seu currículo aqui"
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
               />
            </div>
          )}
        </div>

        {/* Portfolio Section */}
        <div className="bg-brand-white p-6 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <User className="text-brand-green" />
              <span className="font-medium">Portfólio *</span>
            </div>
            <div className="flex bg-gray-200 rounded-lg p-1 text-sm">
              <button
                onClick={() => handleChange('portfolioType', 'file')}
                className={`px-3 py-1 rounded-md transition-all ${data.portfolioType === 'file' ? 'bg-white shadow-sm text-brand-dark' : 'text-gray-500'}`}
              >
                Arquivo
              </button>
              <button
                onClick={() => handleChange('portfolioType', 'link')}
                className={`px-3 py-1 rounded-md transition-all ${data.portfolioType === 'link' ? 'bg-white shadow-sm text-brand-dark' : 'text-gray-500'}`}
              >
                Link
              </button>
            </div>
          </div>

          {data.portfolioType === 'file' ? (
            <div className="relative group">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => handleFileChange('portfolioFile', e)}
                className="hidden"
                id="portfolio-upload"
              />
              <label
                htmlFor="portfolio-upload"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-brand-green hover:bg-brand-green/5 transition-all"
              >
                <Upload className="w-8 h-8 text-gray-400 mb-2 group-hover:text-brand-green" />
                <span className="text-sm text-gray-500">
                  {data.portfolioFile ? data.portfolioFile.name : "Clique para fazer upload (PDF Máx 50MB)"}
                </span>
              </label>
            </div>
          ) : (
            <div className="relative">
              <LinkIcon className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                type="url"
                value={data.portfolioLink}
                onChange={(e) => handleChange('portfolioLink', e.target.value)}
                placeholder="Behance, Issuu, Google Drive..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-green outline-none"
              />
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-4 pb-20">
        <Button onClick={onNext} disabled={!isFormValid()} className="w-full md:w-auto min-w-[200px]">
          Próxima Etapa
        </Button>
      </div>
    </div>
  );
};