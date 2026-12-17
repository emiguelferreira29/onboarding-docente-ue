import React, { useState } from 'react';

type Screen = 'home' | 'tasks' | 'resources' | 'help';

interface Task {
  id: number;
  title: string;
  completed: boolean;
  description: string;
}

interface Resource {
  category: string;
  categoryDesc: string;
  title: string;
  description: string;
  content: string;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('miguel.santos@universidade.pt');
  const [password, setPassword] = useState('••••••••');

  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const [modalContent, setModalContent] = useState<{
    title: string;
    body: string;
  } | null>(null);

  const initialTasks: Task[] = [
    {
      id: 1,
      title: 'Ver o vídeo de boas-vindas',
      completed: false,
      description:
        'Mensagem da Reitoria e da Direção de Recursos Humanos sobre a cultura e missão da Universidade Europeia.',
    },
    {
      id: 2,
      title: 'Ativar o e-mail institucional',
      completed: false,
      description:
        'Configuração da conta Microsoft 365 institucional e autenticação multifator.',
    },
    {
      id: 3,
      title: 'Aceder à plataforma de ensino',
      completed: false,
      description:
        'Primeiro acesso ao Canvas / Blackboard para verificar as turmas e a unidade curricular atribuída.',
    },
    {
      id: 4,
      title: 'Consultar o calendário académico',
      completed: false,
      description:
        'Verificação das datas de início de semestre, épocas de avaliação e entrega de pautas.',
    },
    {
      id: 5,
      title: 'Participar na formação online',
      completed: false,
      description:
        'Sessão síncrona de integração pedagógica para novos docentes do ensino online.',
    },
  ];

  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Formulário "Preciso de ajuda"
  const [helpName, setHelpName] = useState('Miguel Santos');
  const [helpType, setHelpType] = useState('Técnico');
  const [helpDesc, setHelpDesc] = useState('');
  const [helpSent, setHelpSent] = useState(false);

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = Math.round((completedCount / tasks.length) * 100);

  const resources: Resource[] = [
    {
      category: 'Instituição',
      categoryDesc: 'Apresentação da universidade',
      title: 'Manual de Acolhimento Institucional',
      description:
        'Conheça a história, valores, organograma e contactos essenciais da Universidade Europeia.',
      content:
        'Bem-vindo à Universidade Europeia. Aqui encontra o regulamento interno, benefícios dos colaboradores, contactos da Gestão de Recursos Humanos e estrutura académica.',
    },
    {
      category: 'Plataforma',
      categoryDesc: 'Guia de utilização',
      title: 'Guia da plataforma de ensino',
      description:
        'Aprenda a publicar materiais, criar atividades e comunicar com os estudantes.',
      content:
        'Passo 1: Aceda à sua Unidade Curricular no painel principal.\nPasso 2: Utilize o menu "Módulos" para carregar PDFs e vídeos.\nPasso 3: Aceda a "Sala Virtual" para iniciar as aulas síncronas com os estudantes.',
    },
    {
      category: 'Pedagogia',
      categoryDesc: 'Preparação de aulas online',
      title: 'Modelo Pedagógico Online',
      description:
        'Boas práticas para dinamizar sessões síncronas, fóruns e manter o envolvimento dos alunos.',
      content:
        'Recomendações pedagógicas: estruturar cada semana com objetivos claros, disponibilizar recursos com antecedência e promover momentos interativos a cada 20 minutos de aula online.',
    },
    {
      category: 'Avaliação',
      categoryDesc: 'Regras e critérios de avaliação',
      title: 'Regulamento e Critérios de Avaliação',
      description:
        'Normas sobre avaliação contínua, exames, feedback e publicação de classificações.',
      content:
        'A avaliação no ensino online privilegia a avaliação contínua. Os critérios devem estar publicados na ficha da unidade curricular na primeira semana de aulas.',
    },
  ];

  const toggleTaskComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAskHelpFromTask = (taskTitle: string) => {
    setHelpType('Técnico');
    setHelpDesc(
      `Dificuldade na tarefa "${taskTitle}": Não consigo aceder à sala virtual da unidade curricular.`
    );
    setHelpSent(false);
    setActiveScreen('help');
  };

  const handleHelpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHelpSent(true);
  };

  const resetSimulation = () => {
    setTasks(initialTasks);
    setHelpName('Miguel Santos');
    setHelpType('Técnico');
    setHelpDesc('');
    setHelpSent(false);
    setActiveScreen('home');
  };

  // ECRÃ DE LOGIN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-900 text-white font-bold text-xl mb-3">
              UE
            </div>
            <h1 className="text-2xl font-bold text-slate-800">
              Portal de Onboarding
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Integração de Novos Docentes • Recursos Humanos
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setIsLoggedIn(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                E-mail Institucional
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-700 focus:outline-none text-slate-800"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Palavra-passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-700 focus:outline-none text-slate-800"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition shadow-md"
            >
              Entrar na Aplicação
            </button>
          </form>

          <p className="text-xs text-center text-slate-400 mt-6">
            Simulação Académica • Licenciatura em Gestão de Recursos Humanos
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* CABEÇALHO */}
      <header className="bg-blue-950 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white text-blue-950 font-extrabold flex items-center justify-center">
              UE
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">
                Onboarding Docente
              </h1>
              <p className="text-xs text-blue-200">
                Universidade Europeia • Portal RH
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetSimulation}
              className="text-xs bg-blue-900 hover:bg-blue-800 border border-blue-700 px-3 py-1.5 rounded-lg transition"
              title="Voltar tudo a 0% para repetir a apresentação"
            >
              ↺ Repor Simulação
            </button>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition"
            >
              Sair
            </button>
          </div>
        </div>

        {/* NAVEGAÇÃO DOS 4 ECRÃS */}
        <nav className="max-w-5xl mx-auto px-4 flex gap-2 overflow-x-auto border-t border-blue-900 pt-2">
          {[
            { id: 'home', label: '1. Página inicial' },
            { id: 'tasks', label: `2. As minhas tarefas (${progress}%)` },
            { id: 'resources', label: '3. Recursos de apoio' },
            { id: 'help', label: '4. Preciso de ajuda' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveScreen(tab.id as Screen)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition whitespace-nowrap ${
                activeScreen === tab.id
                  ? 'bg-slate-50 text-blue-950 font-bold'
                  : 'text-blue-200 hover:bg-blue-900/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-5xl w-full mx-auto px-4 py-8 flex-1">
        {/* ECRÃ 1 — PÁGINA INICIAL */}
        {activeScreen === 'home' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-900 px-3 py-1 rounded-full mb-3">
                Percurso de Integração
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                Bem-vindo ao seu onboarding
              </h2>
              <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                Olá, <strong>Professor Miguel Santos</strong>. Esta aplicação
                irá ajudá-lo a preparar o início das suas funções como docente
                online.
              </p>

              {/* DADOS DO DOCENTE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Nome do docente
                  </p>
                  <p className="text-base font-bold text-slate-800 mt-1">
                    Professor Miguel Santos
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Curso
                  </p>
                  <p className="text-base font-bold text-slate-800 mt-1">
                    Licenciatura em Gestão de Recursos Humanos
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Unidade curricular
                  </p>
                  <p className="text-base font-bold text-slate-800 mt-1">
                    Gestão de Pessoas e Talento Digital
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/70">
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Nome do mentor
                  </p>
                  <p className="text-base font-bold text-slate-800 mt-1">
                    Prof.ª Doutora Ana Martins
                  </p>
                </div>
              </div>

              {/* BARRA DE PROGRESSO */}
              <div className="mt-8 bg-blue-50/70 border border-blue-100 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-blue-950">
                    Progresso do Onboarding
                  </span>
                  <span className="text-sm font-bold text-blue-900">
                    {progress}% concluído
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-3.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-700 h-full transition-all duration-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* BOTÃO VER TAREFAS */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveScreen('tasks')}
                  className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition"
                >
                  Ver tarefas →
                </button>
                <button
                  onClick={() => setActiveScreen('resources')}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-medium px-5 py-3 rounded-xl transition"
                >
                  Consultar recursos de apoio
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ECRÃ 2 — AS MINHAS TAREFAS */}
        {activeScreen === 'tasks' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  As minhas tarefas
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Conclua as etapas essenciais para iniciar a sua atividade
                  letiva online.
                </p>
              </div>
              <div className="bg-blue-50 text-blue-900 px-4 py-2 rounded-xl font-bold text-sm border border-blue-200">
                {progress}% concluído
              </div>
            </div>

            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden mb-6">
              <div
                className="bg-blue-700 h-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition ${
                    task.completed ? 'bg-emerald-50/50' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleTaskComplete(task.id)}
                      className={`mt-0.5 w-6 h-6 rounded flex items-center justify-center border text-sm font-bold transition ${
                        task.completed
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-400 text-transparent hover:border-blue-700'
                      }`}
                    >
                      ✓
                    </button>
                    <div>
                      <p
                        className={`font-semibold ${
                          task.completed ? 'text-emerald-900' : 'text-slate-800'
                        }`}
                      >
                        {task.completed
                          ? `✓ ${task.title} — Concluída`
                          : task.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {task.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 md:justify-end">
                    <button
                      onClick={() =>
                        setModalContent({
                          title: task.title,
                          body: task.description,
                        })
                      }
                      className="text-xs font-medium px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                    >
                      Abrir
                    </button>

                    <button
                      onClick={() => toggleTaskComplete(task.id)}
                      className={`text-xs font-semibold px-3 py-2 rounded-lg transition ${
                        task.completed
                          ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {task.completed ? 'Reabrir' : 'Concluir'}
                    </button>

                    <button
                      onClick={() => handleAskHelpFromTask(task.title)}
                      className="text-xs font-medium px-3 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition"
                    >
                      Preciso de ajuda
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ECRÃ 3 — RECURSOS DE APOIO */}
        {activeScreen === 'resources' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Recursos de apoio
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Materiais organizados para apoiar a sua integração institucional
                e pedagógica.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {resources.map((res, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wide bg-blue-100 text-blue-900 px-2.5 py-1 rounded-md">
                        {res.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {res.categoryDesc}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mt-2">
                      {res.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {res.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      onClick={() =>
                        setModalContent({
                          title: res.title,
                          body: res.content,
                        })
                      }
                      className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition"
                    >
                      Abrir guia
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ECRÃ 4 — PRECISO DE AJUDA */}
        {activeScreen === 'help' && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Qual é a sua dificuldade?
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  O seu pedido será encaminhado diretamente para a equipa
                  responsável.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHelpType('Técnico');
                  setHelpDesc(
                    'Não consigo aceder à sala virtual da unidade curricular.'
                  );
                  setHelpSent(false);
                }}
                className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg border border-slate-300 transition"
              >
                Preencher exemplo da simulação
              </button>
            </div>

            {helpSent ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-xl font-bold">
                  ✓
                </div>
                <p className="text-emerald-950 font-semibold text-lg">
                  O seu pedido foi enviado para o{' '}
                  {helpType === 'Técnico'
                    ? 'apoio tecnológico'
                    : helpType === 'Pedagógico'
                    ? 'apoio pedagógico'
                    : 'apoio administrativo'}
                  . Será contactado brevemente.
                </p>
                <button
                  onClick={() => {
                    setHelpSent(false);
                    setHelpDesc('');
                  }}
                  className="text-sm bg-emerald-700 hover:bg-emerald-800 text-white font-medium px-5 py-2.5 rounded-lg transition"
                >
                  Enviar novo pedido
                </button>
              </div>
            ) : (
              <form onSubmit={handleHelpSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Nome
                  </label>
                  <input
                    type="text"
                    value={helpName}
                    onChange={(e) => setHelpName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-700 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Tipo de problema
                  </label>
                  <select
                    value={helpType}
                    onChange={(e) => setHelpType(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-700 focus:outline-none bg-white"
                  >
                    <option value="Técnico">Técnico</option>
                    <option value="Pedagógico">Pedagógico</option>
                    <option value="Administrativo">Administrativo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Descrição da dificuldade
                  </label>
                  <textarea
                    rows={4}
                    value={helpDesc}
                    onChange={(e) => setHelpDesc(e.target.value)}
                    placeholder="Ex.: Não consigo aceder à sala virtual da unidade curricular."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-700 focus:outline-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl shadow-sm transition"
                >
                  Enviar pedido
                </button>
              </form>
            )}
          </div>
        )}
      </main>

      {/* MODAL PARA ABRIR GUIAS E TAREFAS */}
      {modalContent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              {modalContent.title}
            </h3>
            <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
              {modalContent.body}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setModalContent(null)}
                className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
