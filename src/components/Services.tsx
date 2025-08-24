import React, { useState } from 'react';
import { Brain, FileText, Linkedin, Settings, Handshake, Mic, ArrowRight, Sparkles, Users, Briefcase } from 'lucide-react';

const Services = () => {
  const [selectedProfile, setSelectedProfile] = useState<'analyst' | 'executive'>('analyst');

  const analystServices = [
    {
      icon: Brain,
      title: 'Auditoria de Carreira',
      price: 'R$ 115,90',
      description: 'Diagnóstico estratégico do perfil, mapeamento de competências, planejamento de carreira e preparação para entrevistas (técnico + comportamental).',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: FileText,
      title: 'Currículo LGPD',
      price: 'R$ 115,90',
      description: 'Dois currículos (técnico e administrativo) formatados para ATS, resumo orientado a resultados e adequação à LGPD.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Linkedin,
      title: 'Setup LinkedIn',
      price: 'R$ 74,90',
      description: 'Otimização completa: headline estratégica, experiências formatadas, palavras-chave e IA para conexões com recrutadores.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Settings,
      title: 'Setup de Plataformas',
      price: 'R$ 74,90',
      description: 'Configuração técnica de Gupy e Vagas.com com foco em LGPD, estrutura de dados e redução de rejeição automática.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Handshake,
      title: 'Apresentação a Recrutadores',
      price: 'R$ 200',
      description: 'Jobhunters conectam seu perfil a recrutadores estratégicos e incentivam marcação de entrevistas.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Mic,
      title: 'Treinamento de Entrevistas',
      price: 'R$ 95',
      description: 'Simulações reais, estruturação de respostas, comunicação clara e feedback profissional.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
  ];

  const executiveServices = [
    {
      icon: Brain,
      title: 'Auditoria de Carreira',
      price: 'R$ 245,90',
      description: 'O psicólogo e auditor de carreira realiza a Engenharia de Dados para um diagnóstico estratégico do perfil profissional com mapeamento de competências, planejamento de carreira, alinhamento de objetivos e detecção de dificuldades em entrevistas com foco técnico e comportamental. Nessa reunião planejamos a modelagem e estruturação do perfil diante das oportunidades do mercado. Momento de abrir a mente e focar em sucesso!',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
      subtitle: '(2 horas de reunião)',
    },
    {
      icon: FileText,
      title: 'Currículo LGPD por projetos',
      price: 'R$ 215,90',
      description: 'Criação de currículo executivo personalizado, idiomas português e inglês com formatação adequada para ATS (Gupy, Linkedin Recruiter e Vagas.com), texto de resumo de qualificações orientado a resultados, adequação à LGPD/GDPR/PEPIDA e estruturação técnica de experiências, formações e destaque dos seus projetos e cases de sucesso. O conteúdo também pode ser adequado para template de portfólio para consultorias.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Linkedin,
      title: 'Setup LinkedIn',
      price: 'R$ 94,90',
      description: 'Otimização completa do perfil para aumentar a visibilidade e conversão em oportunidades: headline estratégica, experiências formatadas, palavras-chave e ferramenta de IA para conexões com recrutadores. Nossos consultores customer Service realizam o treinamento de utilização dessa rede social orientando postagens e criação de artigos técnicos.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Settings,
      title: 'Setup de Plataformas',
      price: 'R$ 94,90',
      description: 'Configuração técnica dos perfis nas plataformas Gupy e Vagas.com com foco em conformidade com a LGPD, estruturação de dados para evitar rejeição automatizada e aumento da taxa de aprovação.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Handshake,
      title: 'Apresentação a Recrutadores',
      price: 'R$ 299',
      description: 'Jobhunters especializados apresentam seu perfil a recrutadores estratégicos, incentivam marcação de entrevistas e promovem conexões assertivas com empresas do seu segmento. Adicionalmente nossa taxa de sucesso em caso de contratação por nossa indicação para entrevistas é de 5% do 1° e 2° salário pós admissão!',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
    },
    {
      icon: Mic,
      title: 'Treinamento de Entrevistas',
      price: 'R$ 115',
      description: 'Sessão prática com simulações reais de entrevistas, estruturação técnica de discurso, aprimoramento da comunicação e feedback profissional para aumentar segurança e clareza.',
      gradient: 'from-yellow-500 to-yellow-600',
      bgGradient: 'from-yellow-50 to-yellow-100',
      subtitle: '/ sessão 1 hora',
    },
  ];

  const currentServices = selectedProfile === 'analyst' ? analystServices : executiveServices;

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="solucoes" className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-yellow-100/50 to-yellow-200/50 rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-yellow-100/50 to-yellow-200/50 rounded-full blur-3xl translate-x-48 translate-y-48"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles size={16} />
            Soluções Premium
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-6 leading-tight">
            Nossas
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-300">
              Soluções
            </span>
          </h2>
          
          <div className="w-32 h-1 bg-gradient-to-r from-yellow-600 to-yellow-700 mx-auto mb-8 mt-6"></div>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12">
            Serviços especializados em compliance e engenharia de dados para potencializar sua carreira
          </p>

          {/* Profile Selection Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={() => setSelectedProfile('analyst')}
              className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 ${
                selectedProfile === 'analyst'
                  ? 'bg-gradient-to-r from-yellow-600 to-yellow-700 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-yellow-300'
              }`}
            >
              <Users size={24} />
              <span>Analistas e Especialistas</span>
            </button>
            
            <button
              onClick={() => setSelectedProfile('executive')}
              className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-105 ${
                selectedProfile === 'executive'
                  ? 'bg-gradient-to-r from-yellow-600 to-yellow-700 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-yellow-300'
              }`}
            >
              <Briefcase size={24} />
              <span>Gerentes e Executivos</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {currentServices.map((service, index) => {
            const IconComponent = service.icon;
            const gradientColor = 'from-yellow-500 to-yellow-600';
            const buttonColor = 'from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800';
            
            return (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100 overflow-hidden"
              >
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-yellow-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${gradientColor} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <p className={`text-3xl font-black bg-gradient-to-r ${gradientColor} bg-clip-text text-transparent`}>
                        {service.price}
                      </p>
                      {service.subtitle && (
                        <p className="text-sm text-gray-500 mt-1">
                          {service.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-slate-800 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-8 group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  <button
                    onClick={scrollToContact}
                    className={`group/btn w-full bg-gradient-to-r ${buttonColor} hover:shadow-lg text-white py-4 px-6 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 relative overflow-hidden`}
                  >
                    <span className="relative z-10">Quero este serviço</span>
                    <ArrowRight size={18} className="relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-white/10 to-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-br from-white/10 to-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToContact}
           className="group relative bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white px-16 py-6 rounded-3xl font-bold text-xl transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-yellow-500/25 flex items-center justify-center gap-3 mx-auto overflow-hidden mb-8 md:mb-0"
          >
            <span className="relative z-10">Agendar atendimento</span>
            <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
           <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;