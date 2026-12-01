<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Rotina Fit · v2.2.0</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', sans-serif;
      background-color: #090D16;
      color: #F8FAFC;
      -webkit-tap-highlight-color: transparent;
      overscroll-behavior-y: none;
    }
    h1, h2, h3, .font-display {
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    .touch-target { min-height: 44px; min-width: 44px; }
    .card-surface {
      background: linear-gradient(180deg, rgba(22, 30, 46, 0.94) 0%, rgba(15, 22, 36, 0.98) 100%);
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.55);
    }
    .glass-nav {
      background: rgba(9, 13, 22, 0.90);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }
  </style>
</head>
<body class="min-h-screen flex flex-col items-center justify-start selection:bg-emerald-500/30 selection:text-emerald-200">

  <!-- CONTAINER PRINCIPAL MOBILE-FIRST -->
  <div class="w-full max-w-md min-h-screen flex flex-col relative pb-24">

    <!-- CABEÇALHO ENXUTO E LIMPO -->
    <header class="sticky top-0 z-30 glass-nav border-b border-white/[0.07] px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <svg class="w-5 h-5 text-slate-950" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-1.5">
            <h1 class="font-display font-bold text-base tracking-tight text-white leading-none">Rotina Fit</h1>
            <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">v2.2.0</span>
          </div>
          <p id="headerDateLabel" class="text-[11px] text-slate-400 mt-0.5">Rodrigo · Plano Definição</p>
        </div>
      </div>

      <!-- STATUS DISCRETO + ÚNICO BOTÃO DE AJUSTES -->
      <div class="flex items-center gap-2">
        <button onclick="openSettingsModal()" aria-label="Status de sincronização" class="touch-target px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] flex items-center gap-1.5 transition active:scale-95">
          <span id="syncDot" class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span id="syncBadgeText" class="text-[11px] font-medium text-slate-300">Fitdays</span>
        </button>
        <button onclick="openSettingsModal()" aria-label="Abrir Ajustes e Nova Ficha" class="touch-target w-11 h-11 rounded-xl bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.08] flex items-center justify-center text-slate-200 transition active:scale-95">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </header>

    <!-- ===================================================================== -->
    <!-- ABA 1: HOJE                                                           -->
    <!-- ===================================================================== -->
    <main id="tab-hoje" class="flex-1 px-4 pt-4 space-y-4">

      <!-- BARRA DE PERÍODO DO TREINO NO TOPO -->
      <div class="card-surface rounded-2xl p-2.5 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 pl-1">
          <span class="text-sm">🕒</span>
          <div>
            <p class="text-[11px] font-bold text-white leading-tight">Período do treino</p>
            <p id="workoutPeriodHint" class="text-[10px] text-slate-400">Tarde (18h) · ajusta refeições</p>
          </div>
        </div>
        <div class="flex items-center bg-[#0C121E] p-1 rounded-xl border border-white/[0.06]">
          <button id="periodManhaBtn" onclick="setWorkoutPeriod('manha')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition">☀️ Manhã 05h</button>
          <button id="periodTardeBtn" onclick="setWorkoutPeriod('tarde')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition">🌇 Tarde 18h</button>
        </div>
      </div>

      <!-- CARD 1: BALANÇO CALÓRICO & PROTEICO -->
      <section class="card-surface rounded-2xl p-4 relative overflow-hidden">
        <div class="flex items-start justify-between gap-3">
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">Balanço Diário · Definição</span>
            <div class="flex items-baseline gap-2 mt-1">
              <span id="todayKcalConsumed" class="font-display font-extrabold text-3xl text-white tracking-tight">0</span>
              <span class="text-xs font-medium text-slate-400">/ <span id="todayKcalGoal">1750</span> kcal</span>
            </div>
          </div>
          <div class="text-right">
            <span class="text-[11px] text-slate-400 block">Restam hoje</span>
            <span id="todayKcalRemaining" class="font-display font-bold text-lg text-emerald-400">1750 kcal</span>
          </div>
        </div>

        <div class="mt-3 w-full h-2.5 rounded-full bg-slate-800/90 overflow-hidden p-0.5">
          <div id="todayKcalBar" class="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300" style="width: 0%"></div>
        </div>

        <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-400 font-bold text-xs">P</div>
            <div>
              <p class="text-[11px] text-slate-400 leading-none">Proteína acumulada</p>
              <p class="text-sm font-bold text-white mt-0.5"><span id="todayProtConsumed">0</span>g <span class="text-xs font-normal text-slate-400">/ <span id="todayProtGoal">155</span>g</span></p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 font-bold text-xs">⚡</div>
            <div>
              <p class="text-[11px] text-slate-400 leading-none">TMB / Ativas</p>
              <p class="text-sm font-bold text-white mt-0.5">1620 + <span id="todayActiveKcal">0</span> <span class="text-xs font-normal text-slate-400">kcal</span></p>
            </div>
          </div>
        </div>
      </section>

      <!-- CARD 2: HIDRATAÇÃO (META 2.500 ML) -->
      <section class="card-surface rounded-2xl p-4">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="text-base">💧</span>
            <div>
              <h2 class="font-display font-bold text-sm text-white leading-none">Hidratação Diária</h2>
              <p class="text-[10px] text-slate-400 mt-0.5">Meta Dra. Daiane: 2,5 L + 400ml treino</p>
            </div>
          </div>
          <span class="text-xs font-semibold text-sky-400"><span id="todayWaterMl">0</span> / <span id="todayWaterGoal">2500</span> ml</span>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden mb-3">
          <div id="todayWaterBar" class="h-full rounded-full bg-sky-400 transition-all duration-300" style="width: 0%"></div>
        </div>
        <div class="grid grid-cols-3 gap-2">
          <button onclick="addWater(250)" class="touch-target rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/25 text-sky-300 font-semibold text-xs py-2 transition active:scale-95">+ 250 ml</button>
          <button onclick="addWater(400)" class="touch-target rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/25 text-sky-300 font-semibold text-xs py-2 transition active:scale-95">+ 400 ml</button>
          <button onclick="addWater(500)" class="touch-target rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/30 text-sky-200 font-bold text-xs py-2 transition active:scale-95">+ 500 ml</button>
        </div>
      </section>

      <!-- CARD 3: CHECKLIST DE SUPLEMENTOS & ALARMES EDITÁVEL -->
      <section class="card-surface rounded-2xl p-4">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="text-base">💊</span>
            <div>
              <h2 class="font-display font-bold text-sm text-white leading-none">Suplementos & Rotina</h2>
              <p class="text-[10px] text-slate-400 mt-0.5">Creatina livre · alarmes opcionais</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span id="suppProgressLabel" class="text-xs font-semibold text-slate-400">0/4</span>
            <button onclick="openSupplementsEditor()" class="px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-[11px] font-semibold text-emerald-300 transition active:scale-95">✎ Editar / Alarme</button>
          </div>
        </div>
        <div id="todaySupplementsGrid" class="grid grid-cols-2 gap-2">
          <!-- Renderizado via JS -->
        </div>
      </section>

      <!-- CARD 4: REFEIÇÕES DE HOJE (ACORDEÃO COMPACTO EM 1 LINHA) -->
      <section class="space-y-2">
        <div class="flex items-center justify-between px-0.5">
          <div class="flex items-center gap-2">
            <h2 class="font-display font-bold text-sm text-white">Refeições de Hoje</h2>
            <span id="todayMealsCountBadge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300">0/6</span>
          </div>
          <div class="flex items-center gap-1.5">
            <div class="flex items-center bg-[#111827] p-0.5 rounded-lg border border-white/[0.07]">
              <button id="filterAllBtn" onclick="setTodayMealsFilter('all')" class="px-2 py-1 rounded-md text-[10px] font-semibold transition">Todas</button>
              <button id="filterPendingBtn" onclick="setTodayMealsFilter('pending')" class="px-2 py-1 rounded-md text-[10px] font-semibold transition">Pendentes</button>
            </div>
            <button onclick="confirmResetToday()" class="text-[10px] font-medium text-rose-400/90 hover:text-rose-300 px-2 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20">Limpar</button>
          </div>
        </div>
        <div id="todayMealsList" class="space-y-1.5">
          <!-- Renderizado via JS em linhas compactas -->
        </div>
      </section>

      <!-- CARD 5: TREINO DE HOJE + MINI CALENDÁRIO SEMANAL (DOM A SÁB) -->
      <section class="card-surface rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-lg shrink-0">⚡</div>
            <div>
              <div class="flex items-center gap-2">
                <h2 class="font-display font-bold text-sm text-white">Treino de Hoje</h2>
                <span id="todayWorkoutBadge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300">Pendente</span>
              </div>
              <p id="todayWorkoutSummaryText" class="text-xs text-slate-400 mt-0.5">Treino programado para 18:00 (Tarde)</p>
            </div>
          </div>
        </div>

        <!-- MINI CALENDÁRIO SEMANAL (DOM A SÁB) -->
        <div class="bg-[#0C121E] rounded-xl p-2.5 border border-white/[0.06] space-y-2">
          <div class="flex items-center justify-between text-[10px]">
            <span class="font-semibold text-slate-300">Semana (Dom a Sáb)</span>
            <div class="flex items-center gap-2 text-slate-400">
              <span>⚡ Treino</span>
              <span>💤 Descanso</span>
              <span id="weekWorkoutCount" class="font-mono font-bold text-emerald-400">5/7</span>
            </div>
          </div>
          <div id="weeklyCalendarGrid" class="grid grid-cols-7 gap-1">
            <!-- Renderizado via JS -->
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5">
          <button onclick="goToWorkoutForm('forca')" class="touch-target rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-3 py-2.5 flex items-center justify-center gap-1.5 active:scale-95 transition shadow-lg shadow-emerald-500/15">
            <span>🏋️</span> Musculação
          </button>
          <button onclick="goToWorkoutForm('esteira')" class="touch-target rounded-xl bg-[#182234] hover:bg-slate-800 border border-white/10 text-white font-semibold text-xs px-3 py-2.5 flex items-center justify-center gap-1.5 active:scale-95 transition">
            <span>🏃</span> Esteira / Corrida
          </button>
        </div>
      </section>

    </main>

    <!-- ===================================================================== -->
    <!-- ABA 2: DIETA (FICHA COMPLETA DRA. DAIANE AQUINO)                      -->
    <!-- ===================================================================== -->
    <main id="tab-dieta" class="hidden flex-1 px-4 pt-4 space-y-4">
      <div class="card-surface rounded-2xl p-4 space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-400" id="dietAuthorBadge">Dra. Daiane Aquino · CRN-3 78589</span>
            <h2 class="font-display font-bold text-base text-white mt-0.5" id="dietPlanTitle">Cardápio - Definição</h2>
            <p class="text-xs text-slate-400 mt-0.5">Toque nos seletores para trocar opções oficiais da ficha.</p>
          </div>
          <button onclick="openSettingsModal('import')" class="touch-target px-3 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-xs transition shrink-0">
            📄 Nova Ficha
          </button>
        </div>

        <div class="flex items-center justify-between gap-2 bg-[#0C121E] p-2 rounded-xl border border-white/[0.06]">
          <span class="text-xs text-slate-300 font-medium pl-1">Refeições:</span>
          <div class="flex gap-1.5">
            <button id="preModePadraoBtn" onclick="setPreWorkoutMode('padrao')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">05:30 Padrão</button>
            <button id="preModeSalgadaBtn" onclick="setPreWorkoutMode('salgada')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">05:30 Salgada</button>
          </div>
        </div>
      </div>

      <!-- ORIENTAÇÕES NUTRICIONAIS -->
      <div class="card-surface rounded-2xl p-4 border-l-4 border-l-emerald-500">
        <button onclick="toggleGuidelinesBox()" class="w-full flex items-center justify-between text-left">
          <div class="flex items-center gap-2">
            <span class="text-base">📋</span>
            <span class="font-display font-bold text-xs text-white">Orientações da Nutricionista (Resumo)</span>
          </div>
          <span id="guidelinesChevron" class="text-xs text-slate-400">Ver ▾</span>
        </button>
        <div id="guidelinesContent" class="hidden mt-3 pt-3 border-t border-white/[0.06] space-y-1.5 text-xs text-slate-300">
          <p>• <strong class="text-white">Água:</strong> mínimo 2,5 L/dia fracionados + 400 ml durante os treinos.</p>
          <p>• <strong class="text-white">Verduras/Legumes:</strong> incluir ao menos 100g (2 col. servir) no almoço e jantar.</p>
          <p>• <strong class="text-white">Evitar:</strong> carnes gordurosas, embutidos, frituras, temperos prontos (caldos/Sazón) e calorias líquidas.</p>
          <p>• <strong class="text-white">Preferir:</strong> alimentos integrais (pão/arroz integral, aveia, chia) e temperos naturais.</p>
        </div>
      </div>

      <div id="dietPlannerList" class="space-y-3"></div>
    </main>

    <!-- ===================================================================== -->
    <!-- ABA 3: TREINO & CORPO (FITDAYS 04/05/2026 + TREINOS 00:00 H)          -->
    <!-- ===================================================================== -->
    <main id="tab-corpo" class="hidden flex-1 px-4 pt-4 space-y-4">

      <div class="card-surface rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-wider text-sky-400">Bioimpedância Fitdays · 174 cm</span>
            <h2 class="font-display font-bold text-base text-white mt-0.5">Composição Corporal</h2>
          </div>
          <button onclick="openBodyModal()" class="touch-target px-3 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/30 text-sky-300 font-semibold text-xs transition">+ Medição</button>
        </div>

        <div class="grid grid-cols-3 gap-2">
          <div class="bg-[#0C121E] p-2.5 rounded-xl border border-white/[0.05]">
            <span class="text-[10px] text-slate-400 block">Peso Atual</span>
            <span id="bodyCurrentWeight" class="font-display font-bold text-base text-white">77.6 kg</span>
            <span id="bodyWeightDelta" class="text-[10px] text-amber-400 block mt-0.5">Meta: 68.0 kg</span>
          </div>
          <div class="bg-[#0C121E] p-2.5 rounded-xl border border-white/[0.05]">
            <span class="text-[10px] text-slate-400 block">Massa Muscular</span>
            <span id="bodyMuscleMass" class="font-display font-bold text-base text-emerald-400">54.0 kg</span>
            <span class="text-[10px] text-slate-400 block mt-0.5">Padrão Fitdays</span>
          </div>
          <div class="bg-[#0C121E] p-2.5 rounded-xl border border-white/[0.05]">
            <span class="text-[10px] text-slate-400 block">Gordura Corp.</span>
            <span id="bodyFatPct" class="font-display font-bold text-base text-rose-400">25.4%</span>
            <span id="bodyVisceral" class="text-[10px] text-slate-400 block mt-0.5">Visceral: 7 · IMC 25.6</span>
          </div>
        </div>

        <div class="bg-[#0C121E] rounded-xl p-3 border border-white/[0.05]">
          <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
            <span>Histórico de Peso (kg)</span>
            <span>TMB: 1620 kcal</span>
          </div>
          <svg id="weightChartSvg" class="w-full h-24 overflow-visible" viewBox="0 0 300 80"></svg>
        </div>
      </div>

      <!-- REGISTRO DE TREINO -->
      <div class="card-surface rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-display font-bold text-base text-white">Registrar Sessão</h2>
          <div class="flex bg-[#0C121E] p-1 rounded-xl border border-white/[0.06]">
            <button id="workoutTypeForcaBtn" onclick="switchWorkoutFormType('forca')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">🏋️ Força</button>
            <button id="workoutTypeEsteiraBtn" onclick="switchWorkoutFormType('esteira')" class="px-3 py-1.5 rounded-lg text-xs font-semibold transition">🏃 Esteira</button>
          </div>
        </div>

        <form id="formForca" onsubmit="saveWorkout(event, 'forca')" class="space-y-3">
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Divisão / Grupo Muscular</label>
            <input type="text" id="forcaTitle" placeholder="Ex: Treino A - Peito, Ombro e Tríceps" required class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white focus:outline-none focus:border-emerald-500">
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Duração (00:00 h)</label>
              <input type="text" inputmode="numeric" maxlength="5" id="forcaDuration" value="00:50" placeholder="00:50" oninput="maskDurationInput(this)" required class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white font-mono text-center focus:outline-none focus:border-emerald-500">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Intensidade / RPE</label>
              <select id="forcaRpe" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white focus:outline-none focus:border-emerald-500">
                <option value="Moderada">Moderada</option>
                <option value="Alta (Foco Carga)" selected>Alta (Foco Carga)</option>
                <option value="Intensa / Falha">Intensa / Falha</option>
              </select>
            </div>
          </div>
          <button type="submit" class="w-full touch-target rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition active:scale-95">Salvar Treino de Musculação</button>
        </form>

        <form id="formEsteira" onsubmit="saveWorkout(event, 'esteira')" class="hidden space-y-3">
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Distância (km)</label>
              <input type="number" step="0.1" id="esteiraDist" value="4.0" required class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white focus:outline-none focus:border-emerald-500">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Duração (00:00 h)</label>
              <input type="text" inputmode="numeric" maxlength="5" id="esteiraDuration" value="00:25" placeholder="00:25" oninput="maskDurationInput(this)" required class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white font-mono text-center focus:outline-none focus:border-emerald-500">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Velocidade Média (km/h)</label>
              <input type="number" step="0.1" id="esteiraSpeed" value="9.6" required class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white focus:outline-none focus:border-emerald-500">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Tiros / Protocolo</label>
              <input type="text" id="esteiraNotes" value="4 tiros 1 min @ 12 km/h" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white focus:outline-none focus:border-emerald-500">
            </div>
          </div>
          <button type="submit" class="w-full touch-target rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition active:scale-95">Salvar Sessão de Esteira / Corrida</button>
        </form>
      </div>

      <div class="space-y-2">
        <h3 class="font-display font-bold text-sm text-white px-1">Histórico de Sessões</h3>
        <div id="workoutHistoryList" class="space-y-2"></div>
      </div>
    </main>

    <!-- ===================================================================== -->
    <!-- ABA 4: COMPRAS E ESTOQUE (15 DIAS)                                    -->
    <!-- ===================================================================== -->
    <main id="tab-compras" class="hidden flex-1 px-4 pt-4 space-y-4">
      <div class="card-surface rounded-2xl p-4 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h2 class="font-display font-bold text-base text-white">Estoque & Compras (15 dias)</h2>
            <p class="text-xs text-slate-400 mt-0.5">Baixa automática ao marcar refeições da ficha.</p>
          </div>
          <span id="stockCoveragePct" class="font-display font-bold text-sm px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">100%</span>
        </div>
        <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div id="stockCoverageBar" class="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-300" style="width: 100%"></div>
        </div>
        <form onsubmit="addStockItem(event)" class="flex gap-2 pt-1">
          <input type="text" id="newStockName" placeholder="Novo item (ex: Morango)" required class="flex-1 touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-xs text-white focus:outline-none focus:border-emerald-500">
          <input type="number" id="newStockQty" placeholder="Qtd" min="1" value="10" required class="w-16 touch-target rounded-xl bg-[#0C121E] border border-white/10 px-2 text-xs text-white text-center focus:outline-none focus:border-emerald-500">
          <button type="submit" class="touch-target px-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs active:scale-95 transition">+</button>
        </form>
      </div>

      <div class="card-surface rounded-2xl p-3.5 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold text-slate-300">Log de Baixas Automáticas</span>
          <button onclick="restockAll()" class="text-[11px] font-semibold text-emerald-400 hover:underline">Repor ciclo 15d</button>
        </div>
        <div id="stockAutoLog" class="text-[11px] text-slate-400 space-y-1 max-h-24 overflow-y-auto">
          <p class="italic text-slate-500">Marque refeições para ver o desconto automático aqui.</p>
        </div>
      </div>

      <div id="stockItemsList" class="space-y-2"></div>
    </main>

    <!-- ===================================================================== -->
    <!-- BARRA DE NAVEGAÇÃO INFERIOR                                           -->
    <!-- ===================================================================== -->
    <nav class="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
      <div class="w-full max-w-md glass-nav border-t border-white/[0.08] px-2 py-2 grid grid-cols-4 gap-1 pointer-events-auto">
        <button onclick="switchTab('hoje')" id="nav-hoje" class="touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-emerald-400 bg-emerald-500/10 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span class="text-[11px] font-semibold">Hoje</span>
        </button>
        <button onclick="switchTab('dieta')" id="nav-dieta" class="touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-slate-400 hover:text-slate-200 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
          <span class="text-[11px] font-medium">Dieta</span>
        </button>
        <button onclick="switchTab('corpo')" id="nav-corpo" class="touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-slate-400 hover:text-slate-200 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
          <span class="text-[11px] font-medium">Treino & Corpo</span>
        </button>
        <button onclick="switchTab('compras')" id="nav-compras" class="touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-slate-400 hover:text-slate-200 transition">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
          <span class="text-[11px] font-medium">Compras</span>
        </button>
      </div>
    </nav>

  </div>

  <!-- ===================================================================== -->
  <!-- MODAL: AJUSTES + IMPORTAR NOVA FICHA DA NUTRICIONISTA                 -->
  <!-- ===================================================================== -->
  <div id="settingsModal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="w-full max-w-md bg-[#111827] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 max-h-[90vh] overflow-y-auto space-y-4">
      <div class="flex items-center justify-between pb-2 border-b border-white/10">
        <div>
          <h2 class="font-display font-bold text-lg text-white">Ajustes & Nova Ficha</h2>
          <p class="text-xs text-slate-400">Importar plano alimentar, metas e backup</p>
        </div>
        <button onclick="closeModal('settingsModal')" class="touch-target w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300">✕</button>
      </div>

      <div class="grid grid-cols-2 gap-1.5 bg-[#0C121E] p-1 rounded-xl border border-white/10">
        <button id="settingsTabImportBtn" onclick="switchSettingsSubtab('import')" class="py-2 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition">📄 Nova Ficha</button>
        <button id="settingsTabProfileBtn" onclick="switchSettingsSubtab('profile')" class="py-2 rounded-lg text-xs font-semibold text-slate-400 transition">⚙️ Metas & Backup</button>
      </div>

      <!-- SUBABA 1: IMPORTAR NOVA FICHA -->
      <div id="settingsSubtabImport" class="space-y-3">
        <div class="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-3.5 space-y-2">
          <h3 class="font-display font-bold text-xs text-emerald-300">Atualizar Plano do Nutricionista</h3>
          <p class="text-[11px] text-slate-300 leading-relaxed">Cole abaixo o texto da nova ficha (ex: <code class="text-emerald-300">07:00 - Café da manhã</code> seguido dos alimentos e gramas) ou envie um arquivo <code class="text-emerald-300">.txt / .json</code>.</p>
          <div class="flex gap-2 pt-1">
            <label class="flex-1 touch-target rounded-xl bg-[#0C121E] hover:bg-slate-900 border border-white/15 flex items-center justify-center gap-1.5 text-xs font-semibold text-white cursor-pointer">
              <span>📂</span> Subir Arquivo (.txt / .json)
              <input type="file" id="dietFileInput" accept=".txt,.json,.csv" onchange="handleDietFileUpload(event)" class="hidden">
            </label>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Nutricionista / CRN</label>
            <input type="text" id="importNutritionistInput" value="Daiane Aquino · CRN-3 78589" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-xs text-white">
          </div>
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Objetivo do Cardápio</label>
            <input type="text" id="importPlanTitleInput" value="Cardápio - Definição" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-xs text-white">
          </div>
        </div>

        <div>
          <label class="text-[11px] text-slate-400 block mb-1">Texto da Nova Ficha (cole aqui)</label>
          <textarea id="importRawText" rows="5" placeholder="Exemplo:&#10;06:30 - Café da manhã&#10;Pão de forma integral | 2 Fatias (50g)&#10;Ovo de galinha mexido | 2 Unidades (100g)" class="w-full rounded-xl bg-[#0C121E] border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-emerald-500"></textarea>
        </div>

        <button onclick="parseNewDietText()" class="w-full touch-target rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/30 text-sky-300 font-bold text-xs transition">🔍 Ler e Gerar Prévia da Ficha</button>

        <div id="importPreviewBox" class="hidden bg-[#0C121E] rounded-2xl p-3.5 border border-emerald-500/30 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-emerald-400" id="importPreviewCount">0 refeições detectadas</span>
            <span class="text-[11px] text-slate-400" id="importPreviewTotals">0 kcal · 0g P</span>
          </div>
          <div id="importPreviewList" class="space-y-1.5 max-h-40 overflow-y-auto text-xs text-slate-200"></div>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button onclick="applyParsedDiet('replace')" class="touch-target rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">Substituir Dieta</button>
            <button onclick="applyParsedDiet('merge')" class="touch-target rounded-xl bg-white/10 text-white font-semibold text-xs">Adicionar ao Plano</button>
          </div>
        </div>

        <div class="pt-2 border-t border-white/10 flex items-center justify-between">
          <span class="text-[11px] text-slate-400">Ficha padrão carregada:</span>
          <button onclick="restoreOriginalDaianeDiet()" class="text-[11px] font-semibold text-amber-400 hover:underline">Restaurar Ficha Dra. Daiane</button>
        </div>
      </div>

      <!-- SUBABA 2: METAS & BACKUP -->
      <div id="settingsSubtabProfile" class="hidden space-y-3">
        <div class="bg-[#0C121E] rounded-2xl p-3.5 border border-white/[0.06] space-y-2.5">
          <h3 class="font-display font-bold text-xs text-slate-300">Metas Diárias e Corporais</h3>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Meta Calórica (kcal)</label>
              <input type="number" id="cfgGoalKcal" value="1750" class="w-full touch-target rounded-xl bg-[#111827] border border-white/10 px-3 text-sm text-white">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Meta Proteína (g)</label>
              <input type="number" id="cfgGoalProt" value="155" class="w-full touch-target rounded-xl bg-[#111827] border border-white/10 px-3 text-sm text-white">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Meta Água (ml)</label>
              <input type="number" id="cfgWaterGoal" value="2500" class="w-full touch-target rounded-xl bg-[#111827] border border-white/10 px-3 text-sm text-white">
            </div>
            <div>
              <label class="text-[11px] text-slate-400 block mb-1">Meta Peso (kg)</label>
              <input type="number" step="0.1" id="cfgGoalWeight" value="68.0" class="w-full touch-target rounded-xl bg-[#111827] border border-white/10 px-3 text-sm text-white">
            </div>
          </div>
          <button onclick="saveProfileSettings()" class="w-full touch-target rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">Salvar Metas</button>
        </div>

        <div class="bg-[#0C121E] rounded-2xl p-3.5 border border-white/[0.06] space-y-2">
          <h3 class="font-display font-bold text-xs text-slate-300">Backup Completo (JSON)</h3>
          <p class="text-[11px] text-slate-400">Exporte seus dados antes de limpar o navegador ou trocar de aparelho.</p>
          <div class="grid grid-cols-2 gap-2">
            <button onclick="exportFullBackup()" class="touch-target rounded-xl bg-white/10 text-white font-semibold text-xs">⬇️ Exportar Backup</button>
            <label class="touch-target rounded-xl bg-white/10 text-white font-semibold text-xs flex items-center justify-center cursor-pointer">
              ⬆️ Restaurar JSON
              <input type="file" accept=".json" onchange="importFullBackup(event)" class="hidden">
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- MODAL: EDITAR SUPLEMENTOS & ALARMES -->
  <div id="supplementsModal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="w-full max-w-md bg-[#111827] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 max-h-[88vh] overflow-y-auto space-y-4">
      <div class="flex items-center justify-between pb-2 border-b border-white/10">
        <div>
          <h2 class="font-display font-bold text-base text-white">Suplementos & Lembretes</h2>
          <p class="text-[11px] text-slate-400">Deixe horário livre ou ative o sininho 🔔</p>
        </div>
        <button onclick="closeModal('supplementsModal')" class="touch-target w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-slate-300">✕</button>
      </div>

      <div id="supplementsEditorList" class="space-y-2.5"></div>

      <form onsubmit="addSupplementItem(event)" class="bg-[#0C121E] p-3 rounded-2xl border border-white/10 space-y-2">
        <p class="text-[11px] font-bold text-slate-300">+ Adicionar Suplemento</p>
        <div class="grid grid-cols-3 gap-2">
          <input type="text" id="newSuppName" placeholder="Ex: Ômega 3" required class="col-span-2 touch-target rounded-xl bg-[#111827] border border-white/10 px-3 text-xs text-white">
          <input type="time" id="newSuppTime" class="touch-target rounded-xl bg-[#111827] border border-white/10 px-2 text-xs text-white">
        </div>
        <button type="submit" class="w-full touch-target rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs">Adicionar ao Checklist</button>
      </form>
    </div>
  </div>

  <!-- MODAL: NOVA BIOIMPEDÂNCIA -->
  <div id="bodyModal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
    <div class="w-full max-w-md bg-[#111827] border border-white/10 rounded-t-3xl sm:rounded-3xl p-5 space-y-4">
      <div class="flex items-center justify-between">
        <h2 class="font-display font-bold text-base text-white">Registrar Avaliação Corporal</h2>
        <button onclick="closeModal('bodyModal')" class="touch-target w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-slate-300">✕</button>
      </div>
      <form onsubmit="saveBodyRecord(event)" class="space-y-3">
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Peso (kg)</label>
            <input type="number" step="0.1" id="newBodyWeight" required placeholder="76.8" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white">
          </div>
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Massa Muscular (kg)</label>
            <input type="number" step="0.1" id="newBodyMuscle" placeholder="54.2" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white">
          </div>
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Gordura Corporal (%)</label>
            <input type="number" step="0.1" id="newBodyFat" placeholder="24.8" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white">
          </div>
          <div>
            <label class="text-[11px] text-slate-400 block mb-1">Gordura Visceral</label>
            <input type="number" id="newBodyVisceral" placeholder="7" class="w-full touch-target rounded-xl bg-[#0C121E] border border-white/10 px-3 text-sm text-white">
          </div>
        </div>
        <button type="submit" class="w-full touch-target rounded-xl bg-sky-500 text-slate-950 font-bold text-sm">Salvar Medição</button>
      </form>
    </div>
  </div>

  <!-- MODAL DE CONFIRMAÇÃO -->
  <div id="confirmDialog" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="w-full max-w-xs bg-[#111827] border border-white/10 rounded-2xl p-5 space-y-4">
      <h3 id="confirmDialogTitle" class="font-display font-bold text-base text-white">Confirmar ação</h3>
      <p id="confirmDialogText" class="text-xs text-slate-300 leading-relaxed">Deseja continuar?</p>
      <div class="grid grid-cols-2 gap-2">
        <button onclick="closeModal('confirmDialog')" class="touch-target rounded-xl bg-white/5 text-slate-300 font-semibold text-xs">Cancelar</button>
        <button id="confirmDialogYesBtn" class="touch-target rounded-xl bg-rose-500 text-white font-bold text-xs">Confirmar</button>
      </div>
    </div>
  </div>

  <!-- TOAST -->
  <div id="toast" class="fixed top-16 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-all duration-300">
    <div id="toastInner" class="px-4 py-2.5 rounded-full bg-slate-900/95 border border-emerald-500/40 text-xs font-semibold text-emerald-300 shadow-2xl whitespace-nowrap"></div>
  </div>

  <script>
    const STORAGE_KEY = 'rotina_fit_v2_1_state';

    // FICHA OFICIAL: DRA. DAIANE AQUINO (CRN-3 78589)
    const DAIANE_DEFAULT_MEALS = [
      {
        id: 'm_pre_padrao',
        variantGroup: 'pre_treino',
        variantKey: 'padrao',
        time: '05:30',
        name: 'Pré-treino (Padrão)',
        tardeTime: '06:30',
        tardeName: 'Café da Manhã (Padrão)',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Pão de forma / integral',
            options: [
              { label: 'Pão de forma (2 fatias · 50g)', kcal: 125, prot: 4 },
              { label: 'Pão de forma integral (2 fatias · 50g)', kcal: 120, prot: 5 },
              { label: 'Pão francês (1 unid · 50g)', kcal: 135, prot: 4 },
              { label: 'Goma de tapioca (3 col. sopa · 45g)', kcal: 110, prot: 0 },
              { label: 'Torrada integral (4 unid · 40g)', kcal: 140, prot: 4 },
              { label: 'Rap10 integral (1 unid · 40g)', kcal: 115, prot: 3 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Requeijão Light / Ricota',
            options: [
              { label: 'Requeijão Cremoso Light (1 col. sopa · 15g)', kcal: 28, prot: 2 },
              { label: 'Creme de ricota light (2 col. sopa · 40g)', kcal: 45, prot: 4 },
              { label: 'Queijo minas frescal (1 fatia peq · 20g)', kcal: 48, prot: 4 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: null,
            options: [
              { label: 'Chá (1 xícara · 200ml)', kcal: 0, prot: 0 },
              { label: 'Café sem açúcar (0.5 xícara · 100ml)', kcal: 2, prot: 0 },
              { label: 'Café com leite desnatado (200ml)', kcal: 55, prot: 5 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Banana / Frutas',
            options: [
              { label: 'Banana (1 unid grande · 100g)', kcal: 92, prot: 1 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Leite desnatado em pó',
            options: [
              { label: 'Leite de vaca desnatado em pó (1 col. sopa · 10g)', kcal: 35, prot: 3.5 }
            ]
          }
        ]
      },
      {
        id: 'm_pre_salgada',
        variantGroup: 'pre_treino',
        variantKey: 'salgada',
        time: '05:30',
        name: 'Pré-treino (Opção Salgada)',
        tardeTime: '06:30',
        tardeName: 'Café da Manhã (Opção Salgada)',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Saladas e Legumes',
            options: [
              { label: 'Alface / tomate / cenoura (À vontade)', kcal: 20, prot: 1 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Pão de forma / integral',
            options: [
              { label: 'Pão de forma integral (2 fatias · 50g)', kcal: 120, prot: 5 },
              { label: 'Pão de forma (2 fatias · 50g)', kcal: 125, prot: 4 },
              { label: 'Pão francês (1 unid · 50g)', kcal: 135, prot: 4 },
              { label: 'Goma de tapioca (3 col. sopa · 45g)', kcal: 110, prot: 0 },
              { label: 'Torrada integral (4 unid · 40g)', kcal: 140, prot: 4 },
              { label: 'Rap10 integral (1 unid · 40g)', kcal: 115, prot: 3 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Requeijão Light / Ricota',
            options: [
              { label: 'Requeijão Cremoso Light (1 col. sopa · 15g)', kcal: 28, prot: 2 },
              { label: 'Creme de ricota light (2 col. sopa · 40g)', kcal: 45, prot: 4 },
              { label: 'Queijo minas frescal (1 fatia peq · 20g)', kcal: 48, prot: 4 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Ovos de galinha (unid)',
            options: [
              { label: 'Ovo de galinha mexido/cozido (2 unid · 100g)', kcal: 145, prot: 12 },
              { label: 'Atum sólido ao natural (6 col. sopa · 120g)', kcal: 132, prot: 28 },
              { label: 'Frango desfiado (5 col. sopa · 100g)', kcal: 159, prot: 31 },
              { label: 'Patinho moído (3 col. sopa · 75g)', kcal: 164, prot: 26 }
            ]
          }
        ]
      },
      {
        id: 'm_pos_treino',
        time: '08:00',
        name: 'Pós-treino',
        tardeTime: '09:30',
        tardeName: 'Lanche da Manhã',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Iogurte Zero (potes/copos)',
            options: [
              { label: 'Iogurte Zero (1 copo · 200ml)', kcal: 78, prot: 8 },
              { label: 'Iogurte Grego Zero (1 pote · 90g)', kcal: 54, prot: 7 },
              { label: 'Iogurte natural desnatado (100g)', kcal: 45, prot: 4.5 },
              { label: 'Iogurte Corpus Líquido Zero (170ml)', kcal: 62, prot: 6 },
              { label: 'Leite desnatado UHT (200ml)', kcal: 65, prot: 6.5 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Whey Protein (doses)',
            options: [
              { label: 'Whey protein concentrado (0.5 medidor · 15g)', kcal: 60, prot: 12 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Banana / Frutas',
            options: [
              { label: 'Uva (10 unid médias · 100g)', kcal: 69, prot: 0.7 },
              { label: 'Banana (1 unid peq · 40g)', kcal: 38, prot: 0.5 },
              { label: 'Morango (8 unid grandes · 160g)', kcal: 48, prot: 1.1 },
              { label: 'Melão (2 fatias · 180g) / Melancia (150g)', kcal: 50, prot: 1 },
              { label: 'Mamão (125g) / Laranja (90g) / Maçã (80g)', kcal: 46, prot: 0.6 },
              { label: 'Abacate (60g)', kcal: 96, prot: 1.2 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Aveia / Farelo / Sementes',
            options: [
              { label: 'Farelo de aveia (1.5 col. sopa · 15g)', kcal: 52, prot: 2.5 },
              { label: 'Aveia (1 col. sopa cheia · 15g)', kcal: 56, prot: 2.2 },
              { label: 'Granola (1 col. sopa · 15g)', kcal: 62, prot: 1.5 },
              { label: 'Linhaça / Chia (15g) ou Psyllium (10g)', kcal: 68, prot: 2.5 }
            ]
          }
        ]
      },
      {
        id: 'm_almoco',
        time: '12:00',
        name: 'Almoço',
        tardeTime: '12:00',
        tardeName: 'Almoço',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Saladas e Legumes',
            options: [
              { label: 'Salada de folhas + legumes (mín. 100g)', kcal: 35, prot: 1.5 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: null,
            options: [
              { label: 'Azeite de oliva extravirgem (1 col. chá · 2ml)', kcal: 18, prot: 0 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Arroz / Tubérculos (porções)',
            options: [
              { label: 'Arroz branco/integral cozido (4 col. sopa · 100g)', kcal: 128, prot: 2.5 },
              { label: 'Batata doce cozida (140g) / assada (100g)', kcal: 112, prot: 1.5 },
              { label: 'Batata inglesa assada (150g) / cozida (240g)', kcal: 125, prot: 2.5 },
              { label: 'Mandioquinha (180g) / Mandioca cozida (105g)', kcal: 130, prot: 1.2 },
              { label: 'Macarrão integral cozido (2 col. servir · 100g)', kcal: 124, prot: 4.5 },
              { label: 'Abóbora cabotian cozida (255g) / Milho (100g)', kcal: 105, prot: 2.5 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Feijão / Leguminosas (porções)',
            options: [
              { label: 'Feijão carioca cozido (1 concha cheia · 100g)', kcal: 76, prot: 4.8 },
              { label: 'Feijão preto/fradinho/branco (5 col. · 100g)', kcal: 77, prot: 4.8 },
              { label: 'Lentilha cozida (75g) / Grão de bico (50g)', kcal: 82, prot: 5.5 },
              { label: 'Ervilha cozida (2.5 col. sopa · 62.5g)', kcal: 52, prot: 3.4 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Filé de frango / Carnes (porções)',
            options: [
              { label: 'Filé de frango grelhado (120g)', kcal: 190, prot: 37 },
              { label: 'Carne magra (patinho/alcatra/filé · 110g)', kcal: 215, prot: 34 },
              { label: 'Filé de peixe assado/grelhado (190g)', kcal: 185, prot: 38 },
              { label: 'Atum sólido ao natural (1.5 lata · 180g)', kcal: 198, prot: 42 },
              { label: 'Coxa/Sobrecoxa s/ pele (90g) / Lombo (90g)', kcal: 185, prot: 26 }
            ]
          }
        ]
      },
      {
        id: 'm_lanche1',
        time: '15:00',
        name: 'Lanche 1',
        tardeTime: '15:00',
        tardeName: 'Lanche 1 (Base Pré-Tarde)',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Iogurte Zero (potes/copos)',
            options: [
              { label: 'Iogurte Zero (1 copo · 200ml)', kcal: 78, prot: 8 },
              { label: 'Leite de vaca desnatado UHT (200ml)', kcal: 65, prot: 6.5 },
              { label: 'Leite desnatado em pó (2 col. sopa · 20g)', kcal: 70, prot: 7 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Whey Protein (doses)',
            options: [
              { label: 'Whey protein concentrado (1 medidor · 30g)', kcal: 120, prot: 24 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Banana / Frutas',
            options: [
              { label: 'Morango (8 unid grandes · 160g)', kcal: 48, prot: 1.1 },
              { label: 'Banana (1 unid peq · 40g)', kcal: 38, prot: 0.5 },
              { label: 'Uva (10 unid médias · 100g)', kcal: 69, prot: 0.7 },
              { label: 'Melão (180g) / Melancia (150g) / Mamão (125g)', kcal: 50, prot: 0.9 },
              { label: 'Maçã (80g) / Kiwi (75g) / Laranja (90g)', kcal: 45, prot: 0.6 },
              { label: 'Abacate (60g)', kcal: 96, prot: 1.2 }
            ]
          }
        ]
      },
      {
        id: 'm_lanche2',
        time: '18:00',
        name: 'Lanche 2',
        tardeTime: '18:00',
        tardeName: 'Pré / Pós-treino (18h)',
        tardeHighlight: 'TREINO 18H',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: null,
            options: [
              { label: 'Água (1 copo médio · 200ml)', kcal: 0, prot: 0 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Whey Protein (doses)',
            options: [
              { label: 'Whey protein concentrado (1 medidor · 30g)', kcal: 120, prot: 24 }
            ]
          }
        ]
      },
      {
        id: 'm_jantar',
        time: '20:00',
        name: 'Jantar',
        tardeTime: '20:00',
        tardeName: 'Jantar (Pós-treino)',
        tardeHighlight: 'PÓS-TREINO',
        done: false,
        items: [
          {
            selectedIdx: 0,
            stockKey: 'Saladas e Legumes',
            options: [
              { label: 'Salada de folhas + legumes (mín. 100g)', kcal: 35, prot: 1.5 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: null,
            options: [
              { label: 'Azeite de oliva extravirgem (1 col. chá · 2ml)', kcal: 18, prot: 0 }
            ]
          },
          {
            selectedIdx: 0,
            stockKey: 'Atum sólido ao natural (latas)',
            options: [
              { label: 'Atum sólido ao natural (1 lata · 120g)', kcal: 132, prot: 28 },
              { label: 'Filé de frango grelhado (1 bife grande · 100g)', kcal: 159, prot: 31 },
              { label: 'Carne magra grelhada/assada (90g)', kcal: 175, prot: 28 },
              { label: 'Ovo de galinha cozido (2 unid · 100g)', kcal: 145, prot: 12 },
              { label: 'Filé de peixe assado/grelhado (150g)', kcal: 146, prot: 30 },
              { label: 'Filé Mignon Suíno (90g) / Lombo (80g)', kcal: 165, prot: 25 }
            ]
          }
        ]
      }
    ];

    function getDefaultState() {
      return {
        nutritionist: 'Daiane Aquino · CRN-3 78589',
        planTitle: 'Cardápio - Definição',
        profile: { height: 174, goalWeight: 68.0, goalKcal: 1750, goalProt: 155, waterGoal: 2500 },
        workoutPeriod: 'tarde', // 'tarde' (18h) ou 'manha' (05h)
        weeklySchedule: [
          { day: 'Dom', status: 'descanso' },
          { day: 'Seg', status: 'treino' },
          { day: 'Ter', status: 'treino' },
          { day: 'Qua', status: 'descanso' },
          { day: 'Qui', status: 'treino' },
          { day: 'Sex', status: 'treino' },
          { day: 'Sáb', status: 'treino' }
        ],
        preWorkoutMode: 'padrao',
        waterMl: 0,
        supplements: [
          { id: 's1', name: 'Creatina 5g', time: '', alarm: false, done: false },
          { id: 's2', name: 'Whey 0,5 dose', time: '09:30', alarm: false, done: false },
          { id: 's3', name: 'Whey 15h', time: '15:00', alarm: false, done: false },
          { id: 's4', name: 'Whey 18h', time: '18:00', alarm: true, done: false }
        ],
        meals: JSON.parse(JSON.stringify(DAIANE_DEFAULT_MEALS)),
        workouts: [],
        bodyHistory: [
          { date: '04/05/2026', weight: 77.6, muscle: 54.0, fat: 25.4, visceral: 7, bmi: 25.6, bmr: 1620 }
        ],
        stock: [
          { id: 'st1', name: 'Whey Protein (doses)', total: 40, remaining: 40, unit: 'doses' },
          { id: 'st2', name: 'Iogurte Zero (potes/copos)', total: 30, remaining: 30, unit: 'unid' },
          { id: 'st3', name: 'Filé de frango / Carnes (porções)', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st4', name: 'Atum sólido ao natural (latas)', total: 15, remaining: 15, unit: 'latas' },
          { id: 'st5', name: 'Pão de forma / integral', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st6', name: 'Requeijão Light / Ricota', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st7', name: 'Ovos de galinha (unid)', total: 30, remaining: 30, unit: 'ovos' },
          { id: 'st8', name: 'Banana / Frutas', total: 30, remaining: 30, unit: 'porções' },
          { id: 'st9', name: 'Arroz / Tubérculos (porções)', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st10', name: 'Feijão / Leguminosas (porções)', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st11', name: 'Saladas e Legumes', total: 30, remaining: 30, unit: 'porções' },
          { id: 'st12', name: 'Aveia / Farelo / Sementes', total: 15, remaining: 15, unit: 'porções' },
          { id: 'st13', name: 'Leite desnatado em pó', total: 15, remaining: 15, unit: 'porções' }
        ],
        stockLogs: []
      };
    }

    function loadAppState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return getDefaultState();
        const parsed = JSON.parse(raw);
        const def = getDefaultState();
        return {
          ...def,
          ...parsed,
          profile: { ...def.profile, ...(parsed.profile || {}) },
          weeklySchedule: Array.isArray(parsed.weeklySchedule) && parsed.weeklySchedule.length === 7 ? parsed.weeklySchedule : def.weeklySchedule,
          supplements: Array.isArray(parsed.supplements) && parsed.supplements.length ? parsed.supplements : def.supplements,
          meals: Array.isArray(parsed.meals) && parsed.meals.length ? parsed.meals : def.meals,
          stock: Array.isArray(parsed.stock) && parsed.stock.length ? parsed.stock : def.stock,
          bodyHistory: Array.isArray(parsed.bodyHistory) && parsed.bodyHistory.length ? parsed.bodyHistory : def.bodyHistory
        };
      } catch (e) {
        return getDefaultState();
      }
    }

    let appState = loadAppState();
    let currentTab = 'hoje';
    let todayMealsFilter = 'all';
    let expandedMealIds = {};
    let parsedImportDraft = null;
    let lastAlarmMinuteTriggered = '';

    function saveAppState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (e) {}
      renderUI();
    }

    function getActiveMeals() {
      return appState.meals.filter(m => {
        if (m.variantGroup === 'pre_treino') {
          return m.variantKey === appState.preWorkoutMode;
        }
        return true;
      });
    }

    function getMealDisplayMeta(meal) {
      const isTarde = appState.workoutPeriod === 'tarde';
      return {
        time: isTarde && meal.tardeTime ? meal.tardeTime : meal.time,
        name: isTarde && meal.tardeName ? meal.tardeName : meal.name,
        highlight: isTarde && meal.tardeHighlight ? meal.tardeHighlight : ''
      };
    }

    function getMealTotals(meal) {
      let kcal = 0;
      let prot = 0;
      meal.items.forEach(it => {
        const opt = it.options[it.selectedIdx] || it.options[0];
        if (opt) {
          kcal += Number(opt.kcal || 0);
          prot += Number(opt.prot || 0);
        }
      });
      return { kcal: Math.round(kcal), prot: Math.round(prot * 10) / 10 };
    }

    // NAVEGAÇÃO
    function switchTab(tab) {
      currentTab = tab;
      ['hoje', 'dieta', 'corpo', 'compras'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tab);
        const navBtn = document.getElementById(`nav-${t}`);
        if (t === tab) {
          navBtn.className = 'touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-emerald-400 bg-emerald-500/10 transition';
        } else {
          navBtn.className = 'touch-target rounded-xl flex flex-col items-center justify-center gap-1 py-1.5 text-slate-400 hover:text-slate-200 transition';
        }
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // PERÍODO DO TREINO (MANHÃ 05H vs TARDE 18H)
    function setWorkoutPeriod(period) {
      appState.workoutPeriod = period;
      if (period === 'tarde') {
        appState.supplements = appState.supplements.map(s => {
          if (s.id === 's2') return { ...s, time: '09:30' };
          if (s.id === 's4') return { ...s, time: '18:00' };
          return s;
        });
      } else {
        appState.supplements = appState.supplements.map(s => {
          if (s.id === 's2') return { ...s, time: '08:00' };
          if (s.id === 's4') return { ...s, time: '18:00' };
          return s;
        });
      }
      saveAppState();
      showToast(period === 'tarde' ? '🌇 Treino à Tarde (18h) ativado' : '☀️ Treino de Manhã (05h) ativado');
    }

    // MINI CALENDÁRIO SEMANAL (DOM A SÁB)
    function cycleWeekDayStatus(idx) {
      if (!appState.weeklySchedule || !appState.weeklySchedule[idx]) return;
      const order = ['treino', 'descanso', 'livre'];
      const cur = appState.weeklySchedule[idx].status || 'livre';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      appState.weeklySchedule[idx].status = next;
      saveAppState();
      const label = next === 'treino' ? '⚡ Treino' : (next === 'descanso' ? '💤 Descanso' : '— Livre');
      showToast(`${appState.weeklySchedule[idx].day}: ${label}`);
    }

    // ÁGUA
    function addWater(ml) {
      appState.waterMl = Math.min(6000, appState.waterMl + ml);
      saveAppState();
      showToast(`+${ml} ml de água registrados`);
    }

    // SUPLEMENTOS & ALARMES
    function toggleSupplement(id) {
      const s = appState.supplements.find(x => x.id === id);
      if (!s) return;
      s.done = !s.done;
      saveAppState();
    }

    function openSupplementsEditor() {
      renderSupplementsEditor();
      document.getElementById('supplementsModal').classList.remove('hidden');
    }

    function renderSupplementsEditor() {
      const container = document.getElementById('supplementsEditorList');
      container.innerHTML = appState.supplements.map((s, idx) => `
        <div class="bg-[#0C121E] p-3 rounded-2xl border border-white/[0.07] space-y-2">
          <div class="flex items-center gap-2">
            <input type="text" value="${s.name}" onchange="updateSupplementField(${idx}, 'name', this.value)" class="flex-1 rounded-xl bg-[#111827] border border-white/10 px-2.5 py-2 text-xs text-white font-medium">
            <button onclick="removeSupplementItem(${idx})" aria-label="Remover" class="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 text-xs font-bold">✕</button>
          </div>
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="text-[11px] text-slate-400">Horário:</span>
              <input type="time" value="${s.time || ''}" onchange="updateSupplementField(${idx}, 'time', this.value)" class="rounded-lg bg-[#111827] border border-white/10 px-2 py-1 text-xs text-white">
              ${s.time ? `<button onclick="updateSupplementField(${idx}, 'time', '')" class="text-[10px] text-slate-400 hover:text-white underline">Deixar livre</button>` : `<span class="text-[10px] text-emerald-400 font-medium">Sem horário fixo</span>`}
            </div>
            <button onclick="toggleSupplementAlarm(${idx})" class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${s.alarm ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-slate-400'}">
              ${s.alarm ? '🔔 Alarme ON' : '🔕 Sem alarme'}
            </button>
          </div>
        </div>
      `).join('');
    }

    function updateSupplementField(idx, field, val) {
      if (!appState.supplements[idx]) return;
      appState.supplements[idx][field] = val.trim();
      if (field === 'time' && !val) {
        appState.supplements[idx].alarm = false;
      }
      saveAppState();
      renderSupplementsEditor();
    }

    function toggleSupplementAlarm(idx) {
      const s = appState.supplements[idx];
      if (!s) return;
      if (!s.time) {
        s.time = '12:00';
      }
      s.alarm = !s.alarm;
      saveAppState();
      renderSupplementsEditor();
      if (s.alarm) playChimeSound();
    }

    function addSupplementItem(e) {
      e.preventDefault();
      const name = document.getElementById('newSuppName').value.trim();
      const time = document.getElementById('newSuppTime').value;
      if (!name) return;
      appState.supplements.push({
        id: 'supp_' + Date.now(),
        name,
        time: time || '',
        alarm: Boolean(time),
        done: false
      });
      document.getElementById('newSuppName').value = '';
      document.getElementById('newSuppTime').value = '';
      saveAppState();
      renderSupplementsEditor();
      showToast('Suplemento adicionado!');
    }

    function removeSupplementItem(idx) {
      appState.supplements.splice(idx, 1);
      saveAppState();
      renderSupplementsEditor();
    }

    function playChimeSound() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } catch (e) {}
    }

    function checkSupplementAlarms() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const currentHM = `${hh}:${mm}`;
      if (lastAlarmMinuteTriggered === currentHM) return;

      const due = appState.supplements.filter(s => s.alarm && !s.done && s.time === currentHM);
      if (due.length > 0) {
        lastAlarmMinuteTriggered = currentHM;
        playChimeSound();
        showToast(`🔔 Hora do suplemento: ${due.map(d => d.name).join(', ')}`);
      }
    }
    setInterval(checkSupplementAlarms, 15000);

    // REFEIÇÕES & SUBSTITUIÇÕES
    function setPreWorkoutMode(mode) {
      appState.preWorkoutMode = mode;
      saveAppState();
    }

    function setTodayMealsFilter(filter) {
      todayMealsFilter = filter;
      renderUI();
    }

    function toggleMealExpand(mealId) {
      expandedMealIds[mealId] = !expandedMealIds[mealId];
      renderUI();
    }

    function changeItemSubstitution(mealId, itemIdx, newOptIdx) {
      const meal = appState.meals.find(m => m.id === mealId);
      if (!meal || !meal.items[itemIdx]) return;
      meal.items[itemIdx].selectedIdx = parseInt(newOptIdx, 10);
      saveAppState();
      showToast('Substituição aplicada na refeição');
    }

    function toggleMealDone(mealId) {
      const meal = appState.meals.find(m => m.id === mealId);
      if (!meal) return;
      meal.done = !meal.done;
      const meta = getMealDisplayMeta(meal);

      const usedKeys = new Set();
      meal.items.forEach(it => {
        if (it.stockKey) usedKeys.add(it.stockKey);
      });

      const nowTime = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      usedKeys.forEach(key => {
        const st = appState.stock.find(s => s.name === key);
        if (st) {
          if (meal.done) {
            st.remaining = Math.max(0, st.remaining - 1);
            appState.stockLogs.unshift(`[${nowTime}] -1 ${st.name} (${meta.name})`);
          } else {
            st.remaining = Math.min(st.total, st.remaining + 1);
            appState.stockLogs.unshift(`[${nowTime}] +1 ${st.name} (estorno)`);
          }
        }
      });

      saveAppState();
      const totals = getMealTotals(meal);
      showToast(meal.done ? `✓ ${meta.name} (+${totals.kcal} kcal)` : `Refeição desmarcada`);
    }

    function confirmResetToday() {
      openConfirmDialog(
        'Limpar marcações de hoje?',
        'Isso zera as refeições marcadas, suplementos e água do dia atual.',
        () => {
          appState.meals.forEach(m => m.done = false);
          appState.supplements.forEach(s => s.done = false);
          appState.waterMl = 0;
          saveAppState();
          showToast('Marcações de hoje reiniciadas');
        }
      );
    }

    // TREINOS COM DURAÇÃO 00:00 H
    function maskDurationInput(el) {
      let digits = el.value.replace(/\D/g, '').slice(0, 4);
      if (digits.length === 0) {
        el.value = '';
        return;
      }
      digits = digits.padStart(4, '0');
      const hh = digits.slice(0, 2);
      const mm = Math.min(59, parseInt(digits.slice(2, 4), 10)).toString().padStart(2, '0');
      el.value = `${hh}:${mm}`;
    }

    function parseDurationToMinutes(hhmmStr) {
      const clean = (hhmmStr || '00:45').replace(/\D/g, '').padStart(4, '0');
      const hh = parseInt(clean.slice(0, 2), 10) || 0;
      const mm = parseInt(clean.slice(2, 4), 10) || 0;
      return Math.max(1, hh * 60 + mm);
    }

    function formatDurationHHMM(hhmmStr) {
      const clean = (hhmmStr || '00:45').replace(/\D/g, '').padStart(4, '0');
      return `${clean.slice(0, 2)}:${clean.slice(2, 4)}`;
    }

    function goToWorkoutForm(type) {
      switchTab('corpo');
      switchWorkoutFormType(type);
    }

    function switchWorkoutFormType(type) {
      const isForca = type === 'forca';
      document.getElementById('formForca').classList.toggle('hidden', !isForca);
      document.getElementById('formEsteira').classList.toggle('hidden', isForca);
      document.getElementById('workoutTypeForcaBtn').className = isForca
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 transition';
      document.getElementById('workoutTypeEsteiraBtn').className = !isForca
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 transition';
    }

    function saveWorkout(e, type) {
      e.preventDefault();
      const todayLabel = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
      if (type === 'forca') {
        const title = document.getElementById('forcaTitle').value.trim();
        const durFormatted = formatDurationHHMM(document.getElementById('forcaDuration').value);
        const mins = parseDurationToMinutes(durFormatted);
        const rpe = document.getElementById('forcaRpe').value;
        const kcal = Math.round(mins * 6.5);
        appState.workouts.unshift({
          id: 'w_' + Date.now(),
          type: 'forca',
          date: todayLabel,
          title,
          duration: durFormatted,
          detail: `Intensidade: ${rpe}`,
          kcal
        });
        document.getElementById('forcaTitle').value = '';
      } else {
        const dist = parseFloat(document.getElementById('esteiraDist').value) || 0;
        const durFormatted = formatDurationHHMM(document.getElementById('esteiraDuration').value);
        const speed = parseFloat(document.getElementById('esteiraSpeed').value) || 0;
        const notes = document.getElementById('esteiraNotes').value.trim();
        const kcal = Math.round(dist * 75);
        appState.workouts.unshift({
          id: 'w_' + Date.now(),
          type: 'esteira',
          date: todayLabel,
          title: `Esteira / Corrida · ${dist.toFixed(1)} km`,
          duration: durFormatted,
          detail: `${speed.toFixed(1)} km/h${notes ? ' · ' + notes : ''}`,
          kcal
        });
      }
      saveAppState();
      showToast('Sessão de treino salva!');
    }

    // BIOIMPEDÂNCIA
    function openBodyModal() {
      document.getElementById('bodyModal').classList.remove('hidden');
    }

    function saveBodyRecord(e) {
      e.preventDefault();
      const weight = parseFloat(document.getElementById('newBodyWeight').value);
      const muscle = parseFloat(document.getElementById('newBodyMuscle').value) || null;
      const fat = parseFloat(document.getElementById('newBodyFat').value) || null;
      const visceral = parseInt(document.getElementById('newBodyVisceral').value, 10) || null;
      if (!weight) return;
      const hMeters = appState.profile.height / 100;
      const bmi = Math.round((weight / (hMeters * hMeters)) * 10) / 10;
      const dateStr = new Date().toLocaleDateString('pt-BR');
      appState.bodyHistory.push({ date: dateStr, weight, muscle, fat, visceral, bmi, bmr: 1620 });
      closeModal('bodyModal');
      saveAppState();
      showToast('Medição corporal registrada');
    }

    // ESTOQUE 15 DIAS
    function addStockItem(e) {
      e.preventDefault();
      const name = document.getElementById('newStockName').value.trim();
      const qty = parseInt(document.getElementById('newStockQty').value, 10) || 10;
      if (!name) return;
      appState.stock.unshift({ id: 'st_' + Date.now(), name, total: qty, remaining: qty, unit: 'porções' });
      document.getElementById('newStockName').value = '';
      saveAppState();
      showToast('Item adicionado à lista de 15 dias');
    }

    function adjustStock(id, delta) {
      const item = appState.stock.find(s => s.id === id);
      if (!item) return;
      item.remaining = Math.max(0, Math.min(item.total, item.remaining + delta));
      saveAppState();
    }

    function restockAll() {
      appState.stock.forEach(s => s.remaining = s.total);
      appState.stockLogs.unshift(`[Agora] Ciclo de 15 dias reabastecido 100%`);
      saveAppState();
      showToast('Estoque quinzenal reabastecido!');
    }

    // AJUSTES E IMPORTAÇÃO DE NOVA FICHA
    function openSettingsModal(subtab = 'import') {
      document.getElementById('cfgGoalKcal').value = appState.profile.goalKcal;
      document.getElementById('cfgGoalProt').value = appState.profile.goalProt;
      document.getElementById('cfgWaterGoal').value = appState.profile.waterGoal;
      document.getElementById('cfgGoalWeight').value = appState.profile.goalWeight;
      switchSettingsSubtab(subtab);
      document.getElementById('settingsModal').classList.remove('hidden');
    }

    function switchSettingsSubtab(subtab) {
      const isImport = subtab === 'import';
      document.getElementById('settingsSubtabImport').classList.toggle('hidden', !isImport);
      document.getElementById('settingsSubtabProfile').classList.toggle('hidden', isImport);
      document.getElementById('settingsTabImportBtn').className = isImport
        ? 'py-2 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-semibold text-slate-400 transition';
      document.getElementById('settingsTabProfileBtn').className = !isImport
        ? 'py-2 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-semibold text-slate-400 transition';
    }

    function handleDietFileUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const content = ev.target.result;
        if (file.name.endsWith('.json')) {
          try {
            const obj = JSON.parse(content);
            if (Array.isArray(obj.meals)) {
              parsedImportDraft = obj.meals;
              showImportPreview(parsedImportDraft);
              return;
            }
          } catch (err) {}
        }
        document.getElementById('importRawText').value = content;
        parseNewDietText();
      };
      reader.readAsText(file);
    }

    function parseNewDietText() {
      const raw = document.getElementById('importRawText').value.trim();
      if (!raw) {
        showToast('Cole o texto da nova ficha primeiro');
        return;
      }
      const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
      const meals = [];
      let currentMeal = null;

      lines.forEach(line => {
        const headerMatch = line.match(/^(\d{1,2}:\d{2})\s*[-–]\s*(.+)$/);
        if (headerMatch) {
          if (currentMeal && currentMeal.items.length > 0) meals.push(currentMeal);
          currentMeal = {
            id: 'm_imp_' + Date.now() + '_' + meals.length,
            time: headerMatch[1],
            name: headerMatch[2].trim(),
            done: false,
            items: []
          };
        } else if (currentMeal && !line.startsWith('•') && !line.toLowerCase().startsWith('opções')) {
          const cleanLine = line.replace(/^\|/, '').replace(/\|$/, '').replace(/\|/g, ' · ').trim();
          const est = estimateMacrosFromLine(cleanLine);
          currentMeal.items.push({
            selectedIdx: 0,
            stockKey: null,
            options: [{ label: cleanLine, kcal: est.kcal, prot: est.prot }]
          });
        }
      });
      if (currentMeal && currentMeal.items.length > 0) meals.push(currentMeal);

      if (meals.length === 0) {
        showToast('Use o formato "07:00 - Refeição" no topo de cada bloco');
        return;
      }
      parsedImportDraft = meals;
      showImportPreview(meals);
    }

    function estimateMacrosFromLine(text) {
      const lower = text.toLowerCase();
      if (lower.includes('whey')) return { kcal: 120, prot: 24 };
      if (lower.includes('frango')) return { kcal: 185, prot: 35 };
      if (lower.includes('atum')) return { kcal: 132, prot: 28 };
      if (lower.includes('ovo')) return { kcal: 145, prot: 12 };
      if (lower.includes('iogurte')) return { kcal: 78, prot: 8 };
      if (lower.includes('arroz') || lower.includes('batata')) return { kcal: 125, prot: 2.5 };
      if (lower.includes('feijão') || lower.includes('feijao')) return { kcal: 76, prot: 4.8 };
      if (lower.includes('pão') || lower.includes('pao') || lower.includes('tapioca')) return { kcal: 120, prot: 4 };
      if (lower.includes('banana') || lower.includes('morango') || lower.includes('uva')) return { kcal: 65, prot: 0.8 };
      return { kcal: 60, prot: 2 };
    }

    function showImportPreview(meals) {
      let totKcal = 0, totProt = 0;
      meals.forEach(m => {
        const t = getMealTotals(m);
        totKcal += t.kcal;
        totProt += t.prot;
      });
      document.getElementById('importPreviewCount').textContent = `${meals.length} refeição(ões) lida(s)`;
      document.getElementById('importPreviewTotals').textContent = `~${totKcal} kcal · ${Math.round(totProt)}g P`;
      document.getElementById('importPreviewList').innerHTML = meals.map(m => `
        <div class="p-2 rounded-lg bg-[#111827] border border-white/5">
          <div class="font-bold text-emerald-300">${m.time} - ${m.name}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">${m.items.map(i => i.options[0].label).join(' · ')}</div>
        </div>
      `).join('');
      document.getElementById('importPreviewBox').classList.remove('hidden');
    }

    function applyParsedDiet(mode) {
      if (!parsedImportDraft || !parsedImportDraft.length) return;
      const nut = document.getElementById('importNutritionistInput').value.trim();
      const title = document.getElementById('importPlanTitleInput').value.trim();
      if (nut) appState.nutritionist = nut;
      if (title) appState.planTitle = title;

      if (mode === 'replace') {
        appState.meals = JSON.parse(JSON.stringify(parsedImportDraft));
      } else {
        appState.meals = appState.meals.concat(JSON.parse(JSON.stringify(parsedImportDraft)));
      }
      parsedImportDraft = null;
      document.getElementById('importPreviewBox').classList.add('hidden');
      closeModal('settingsModal');
      saveAppState();
      switchTab('dieta');
      showToast('Nova ficha aplicada com sucesso!');
    }

    function restoreOriginalDaianeDiet() {
      openConfirmDialog(
        'Restaurar ficha da Dra. Daiane?',
        'Isso restaura o Cardápio - Definição original com todas as substituições.',
        () => {
          appState.nutritionist = 'Daiane Aquino · CRN-3 78589';
          appState.planTitle = 'Cardápio - Definição';
          appState.meals = JSON.parse(JSON.stringify(DAIANE_DEFAULT_MEALS));
          closeModal('settingsModal');
          saveAppState();
          showToast('Ficha original restaurada');
        }
      );
    }

    function saveProfileSettings() {
      appState.profile.goalKcal = parseInt(document.getElementById('cfgGoalKcal').value, 10) || 1750;
      appState.profile.goalProt = parseInt(document.getElementById('cfgGoalProt').value, 10) || 155;
      appState.profile.waterGoal = parseInt(document.getElementById('cfgWaterGoal').value, 10) || 2500;
      appState.profile.goalWeight = parseFloat(document.getElementById('cfgGoalWeight').value) || 68.0;
      closeModal('settingsModal');
      saveAppState();
      showToast('Metas salvas');
    }

    function exportFullBackup() {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rotina-fit-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON baixado');
    }

    function importFullBackup(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const imported = JSON.parse(ev.target.result);
          appState = { ...getDefaultState(), ...imported };
          closeModal('settingsModal');
          saveAppState();
          showToast('Backup restaurado com sucesso!');
        } catch (err) {
          showToast('Arquivo JSON inválido');
        }
      };
      reader.readAsText(file);
    }

    function toggleGuidelinesBox() {
      const box = document.getElementById('guidelinesContent');
      const chev = document.getElementById('guidelinesChevron');
      const isHidden = box.classList.contains('hidden');
      box.classList.toggle('hidden', !isHidden);
      chev.textContent = isHidden ? 'Ocultar ▴' : 'Ver ▾';
    }

    function closeModal(id) {
      document.getElementById(id).classList.add('hidden');
    }

    function openConfirmDialog(title, text, onConfirm) {
      document.getElementById('confirmDialogTitle').textContent = title;
      document.getElementById('confirmDialogText').textContent = text;
      const yesBtn = document.getElementById('confirmDialogYesBtn');
      yesBtn.onclick = () => {
        closeModal('confirmDialog');
        onConfirm();
      };
      document.getElementById('confirmDialog').classList.remove('hidden');
    }

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      document.getElementById('toastInner').textContent = msg;
      el.classList.remove('opacity-0', '-translate-y-2');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.remove('opacity-100', 'translate-y-0');
        el.classList.add('opacity-0', '-translate-y-2');
      }, 2400);
    }

    // RENDERIZAÇÃO GLOBAL DA UI
    function renderUI() {
      const activeMeals = getActiveMeals();
      let consumedKcal = 0, consumedProt = 0;
      activeMeals.forEach(m => {
        if (m.done) {
          const t = getMealTotals(m);
          consumedKcal += t.kcal;
          consumedProt += t.prot;
        }
      });

      const activeKcal = appState.workouts.reduce((sum, w) => sum + (w.kcal || 0), 0);
      const goalKcal = appState.profile.goalKcal;
      const remKcal = Math.max(0, goalKcal - consumedKcal);

      document.getElementById('todayKcalConsumed').textContent = consumedKcal;
      document.getElementById('todayKcalGoal').textContent = goalKcal;
      document.getElementById('todayKcalRemaining').textContent = `${remKcal} kcal`;
      document.getElementById('todayKcalBar').style.width = `${Math.min(100, (consumedKcal / goalKcal) * 100)}%`;
      document.getElementById('todayProtConsumed').textContent = Math.round(consumedProt);
      document.getElementById('todayProtGoal').textContent = appState.profile.goalProt;
      document.getElementById('todayActiveKcal').textContent = activeKcal;

      // Período do treino no topo
      const isTarde = appState.workoutPeriod === 'tarde';
      document.getElementById('periodManhaBtn').className = !isTarde
        ? 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-amber-400 text-slate-950 transition'
        : 'px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-400 transition';
      document.getElementById('periodTardeBtn').className = isTarde
        ? 'px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-400 transition';
      document.getElementById('workoutPeriodHint').textContent = isTarde
        ? 'Tarde (18h) · destaca Lanche 18h e Jantar'
        : 'Manhã (05h) · Pré 05:30 e Pós 08:00';

      // Hidratação
      document.getElementById('todayWaterMl').textContent = appState.waterMl;
      document.getElementById('todayWaterGoal').textContent = appState.profile.waterGoal;
      document.getElementById('todayWaterBar').style.width = `${Math.min(100, (appState.waterMl / appState.profile.waterGoal) * 100)}%`;

      // Suplementos
      const suppDone = appState.supplements.filter(s => s.done).length;
      document.getElementById('suppProgressLabel').textContent = `${suppDone}/${appState.supplements.length}`;
      document.getElementById('todaySupplementsGrid').innerHTML = appState.supplements.map(s => `
        <button onclick="toggleSupplement('${s.id}')" class="touch-target rounded-xl p-2.5 border text-left flex items-center justify-between gap-2 transition active:scale-95 ${s.done ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200' : 'bg-[#0C121E] border-white/[0.07] text-slate-300'}">
          <div class="min-w-0">
            <p class="text-xs font-semibold truncate ${s.done ? 'line-through opacity-75' : ''}">${s.name}</p>
            <p class="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
              <span>${s.time ? s.time : 'Qualquer horário'}</span>
              ${s.alarm ? '<span class="text-amber-400">🔔</span>' : ''}
            </p>
          </div>
          <span class="w-5 h-5 rounded-md border flex items-center justify-center text-[11px] shrink-0 ${s.done ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold' : 'border-slate-600'}">${s.done ? '✓' : ''}</span>
        </button>
      `).join('');

      // Filtros e contador de refeições
      const doneMealsCount = activeMeals.filter(m => m.done).length;
      document.getElementById('todayMealsCountBadge').textContent = `${doneMealsCount}/${activeMeals.length}`;
      document.getElementById('filterAllBtn').className = todayMealsFilter === 'all'
        ? 'px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-2 py-1 rounded-md text-[10px] font-semibold text-slate-400 transition';
      document.getElementById('filterPendingBtn').className = todayMealsFilter === 'pending'
        ? 'px-2 py-1 rounded-md text-[10px] font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-2 py-1 rounded-md text-[10px] font-semibold text-slate-400 transition';

      const visibleMeals = todayMealsFilter === 'pending' ? activeMeals.filter(m => !m.done) : activeMeals;
      const todayListEl = document.getElementById('todayMealsList');
      if (visibleMeals.length === 0) {
        todayListEl.innerHTML = `<div class="card-surface rounded-xl p-4 text-center text-xs text-emerald-300 font-medium">Todas as refeições filtradas foram concluídas! 🎉</div>`;
      } else {
        todayListEl.innerHTML = visibleMeals.map(meal => {
          const totals = getMealTotals(meal);
          const meta = getMealDisplayMeta(meal);
          const isExpanded = Boolean(expandedMealIds[meal.id]);
          const shortSummary = meal.items.map(it => {
            const lbl = (it.options[it.selectedIdx] || it.options[0]).label;
            return lbl.split('(')[0].trim();
          }).join(' · ');

          return `
            <div class="card-surface rounded-xl overflow-hidden transition ${meal.done ? 'opacity-70 border-emerald-500/30' : ''}">
              <div class="flex items-center gap-2 px-2.5 py-2">
                <button onclick="toggleMealDone('${meal.id}')" aria-label="Marcar ${meta.name}" class="w-10 h-10 rounded-xl border flex items-center justify-center text-sm shrink-0 transition active:scale-90 ${meal.done ? 'bg-emerald-500 border-emerald-400 text-slate-950 font-bold' : 'bg-[#0C121E] border-white/15 text-transparent'}">✓</button>
                <button onclick="toggleMealExpand('${meal.id}')" class="flex-1 min-w-0 text-left py-0.5">
                  <div class="flex items-center gap-1.5">
                    <span class="text-[10px] font-mono font-bold text-emerald-400">${meta.time}</span>
                    <span class="font-display font-bold text-xs text-white truncate ${meal.done ? 'line-through text-slate-400' : ''}">${meta.name}</span>
                    ${meta.highlight ? `<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 shrink-0">${meta.highlight}</span>` : ''}
                  </div>
                  <p class="text-[11px] text-slate-400 truncate mt-0.5">${shortSummary}</p>
                </button>
                <button onclick="toggleMealExpand('${meal.id}')" class="flex items-center gap-1.5 pl-1 py-1.5 shrink-0 text-right">
                  <div>
                    <span class="text-[11px] font-bold text-slate-200 block leading-none">${totals.kcal} kcal</span>
                    <span class="text-[10px] text-sky-400 block mt-0.5">${totals.prot}g P</span>
                  </div>
                  <span class="text-[10px] text-slate-400 ml-0.5">${isExpanded ? '▴' : '▾'}</span>
                </button>
              </div>
              ${isExpanded ? `
                <div class="px-3 pb-3 pt-2 border-t border-white/[0.06] bg-[#0C121E]/70 space-y-2">
                  ${meal.variantGroup === 'pre_treino' ? `
                    <div class="flex items-center justify-between text-[11px] pb-1">
                      <span class="text-slate-400">Opção da ficha:</span>
                      <div class="flex gap-1">
                        <button onclick="setPreWorkoutMode('padrao')" class="px-2 py-0.5 rounded ${appState.preWorkoutMode === 'padrao' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}">Padrão</button>
                        <button onclick="setPreWorkoutMode('salgada')" class="px-2 py-0.5 rounded ${appState.preWorkoutMode === 'salgada' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white/10 text-slate-300'}">Salgada</button>
                      </div>
                    </div>
                  ` : ''}
                  ${meal.items.map((it, idx) => {
                    if (it.options.length <= 1) {
                      return `<div class="text-[11px] text-slate-300 py-0.5">• ${it.options[0].label}</div>`;
                    }
                    return `
                      <div class="space-y-1">
                        <label class="text-[10px] text-emerald-400/90 font-semibold block">Substituição permitida:</label>
                        <select onchange="changeItemSubstitution('${meal.id}', ${idx}, this.value)" class="w-full rounded-lg bg-[#111827] border border-white/10 px-2.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500">
                          ${it.options.map((opt, oIdx) => `<option value="${oIdx}" ${oIdx === it.selectedIdx ? 'selected' : ''}>${opt.label} (${opt.kcal} kcal)</option>`).join('')}
                        </select>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('');
      }

      // Status Treino de Hoje
      const wBadge = document.getElementById('todayWorkoutBadge');
      const wSummary = document.getElementById('todayWorkoutSummaryText');
      if (appState.workouts.length > 0) {
        const last = appState.workouts[0];
        wBadge.textContent = 'Concluído ✓';
        wBadge.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300';
        wSummary.textContent = `${last.title} · ${last.duration} h (${last.kcal} kcal)`;
      } else {
        wBadge.textContent = 'Pendente';
        wBadge.className = 'text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300';
        wSummary.textContent = `Treino programado para ${isTarde ? '18:00 (Tarde)' : '05:30 (Manhã)'}`;
      }

      // Mini Calendário Semanal (Dom a Sáb)
      const weekSched = appState.weeklySchedule || [];
      const todayDow = new Date().getDay();
      const trainDays = weekSched.filter(d => d.status === 'treino').length;
      document.getElementById('weekWorkoutCount').textContent = `${trainDays}/7`;
      document.getElementById('weeklyCalendarGrid').innerHTML = weekSched.map((item, idx) => {
        const isToday = idx === todayDow;
        let icon = '—';
        let cardCls = 'bg-[#111827] border-white/[0.06] text-slate-400';
        if (item.status === 'treino') {
          icon = '⚡';
          cardCls = 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300';
        } else if (item.status === 'descanso') {
          icon = '💤';
          cardCls = 'bg-sky-500/15 border-sky-500/35 text-sky-300';
        }
        return `
          <button onclick="cycleWeekDayStatus(${idx})" aria-label="${item.day}: ${item.status}" class="rounded-lg py-1.5 px-0.5 border flex flex-col items-center justify-center gap-0.5 transition active:scale-90 ${cardCls} ${isToday ? 'ring-1 ring-amber-400' : ''}">
            <span class="text-[9px] font-bold uppercase ${isToday ? 'text-amber-300' : ''}">${item.day}</span>
            <span class="text-xs leading-none">${icon}</span>
          </button>
        `;
      }).join('');

      // Aba Dieta completa
      document.getElementById('dietAuthorBadge').textContent = appState.nutritionist;
      document.getElementById('dietPlanTitle').textContent = appState.planTitle;
      const isPadrao = appState.preWorkoutMode === 'padrao';
      document.getElementById('preModePadraoBtn').className = isPadrao
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 transition';
      document.getElementById('preModeSalgadaBtn').className = !isPadrao
        ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 transition';

      document.getElementById('dietPlannerList').innerHTML = activeMeals.map(meal => {
        const totals = getMealTotals(meal);
        const meta = getMealDisplayMeta(meal);
        return `
          <div class="card-surface rounded-2xl p-4 space-y-2.5">
            <div class="flex items-center justify-between border-b border-white/[0.06] pb-2">
              <div>
                <span class="text-[11px] font-mono font-bold text-emerald-400">${meta.time}</span>
                <h3 class="font-display font-bold text-sm text-white">${meta.name}</h3>
              </div>
              <span class="text-xs font-semibold text-slate-300">${totals.kcal} kcal · ${totals.prot}g P</span>
            </div>
            <div class="space-y-2">
              ${meal.items.map((it, idx) => {
                if (it.options.length <= 1) {
                  return `<div class="text-xs text-slate-200 flex items-center justify-between"><span>• ${it.options[0].label}</span><span class="text-[10px] text-slate-400">${it.options[0].kcal} kcal</span></div>`;
                }
                return `
                  <div class="space-y-1">
                    <select onchange="changeItemSubstitution('${meal.id}', ${idx}, this.value)" class="w-full rounded-xl bg-[#0C121E] border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500">
                      ${it.options.map((opt, oIdx) => `<option value="${oIdx}" ${oIdx === it.selectedIdx ? 'selected' : ''}>${opt.label} (${opt.kcal} kcal · ${opt.prot}g P)</option>`).join('')}
                    </select>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      // Aba Treino & Corpo
      const latestBody = appState.bodyHistory[appState.bodyHistory.length - 1];
      if (latestBody) {
        document.getElementById('bodyCurrentWeight').textContent = `${latestBody.weight.toFixed(1)} kg`;
        const diff = (latestBody.weight - appState.profile.goalWeight).toFixed(1);
        document.getElementById('bodyWeightDelta').textContent = diff > 0 ? `Faltam ${diff} kg p/ meta` : 'Meta atingida!';
        document.getElementById('bodyMuscleMass').textContent = latestBody.muscle ? `${latestBody.muscle.toFixed(1)} kg` : '54.0 kg';
        document.getElementById('bodyFatPct').textContent = latestBody.fat ? `${latestBody.fat.toFixed(1)}%` : '25.4%';
        document.getElementById('bodyVisceral').textContent = `Visceral: ${latestBody.visceral || 7} · IMC ${latestBody.bmi || 25.6}`;
      }
      renderWeightSvgChart();

      const wHistEl = document.getElementById('workoutHistoryList');
      if (appState.workouts.length === 0) {
        wHistEl.innerHTML = `<div class="card-surface rounded-2xl p-4 text-center text-xs text-slate-400">Nenhum treino registrado hoje ainda.</div>`;
      } else {
        wHistEl.innerHTML = appState.workouts.map(w => `
          <div class="card-surface rounded-2xl p-3.5 flex items-center justify-between gap-2">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-white/[0.05] flex items-center justify-center text-lg shrink-0">${w.type === 'forca' ? '🏋️' : '🏃'}</div>
              <div class="min-w-0">
                <p class="font-display font-bold text-xs text-white truncate">${w.title}</p>
                <p class="text-[11px] text-slate-400 truncate mt-0.5">${w.date} · ${w.duration} h · ${w.detail}</p>
              </div>
            </div>
            <span class="text-xs font-bold text-amber-400 shrink-0">-${w.kcal} kcal</span>
          </div>
        `).join('');
      }

      // Aba Compras 15 dias
      const totalItems = appState.stock.reduce((s, i) => s + i.total, 0);
      const remItems = appState.stock.reduce((s, i) => s + i.remaining, 0);
      const pct = totalItems > 0 ? Math.round((remItems / totalItems) * 100) : 0;
      document.getElementById('stockCoveragePct').textContent = `${pct}%`;
      document.getElementById('stockCoverageBar').style.width = `${pct}%`;

      if (appState.stockLogs.length > 0) {
        document.getElementById('stockAutoLog').innerHTML = appState.stockLogs.slice(0, 8).map(l => `<p>• ${l}</p>`).join('');
      }

      document.getElementById('stockItemsList').innerHTML = appState.stock.map(st => {
        const low = st.remaining <= Math.ceil(st.total * 0.25);
        return `
          <div class="card-surface rounded-2xl p-3 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <p class="text-xs font-semibold text-white truncate">${st.name}</p>
                ${low ? '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">Acabando</span>' : ''}
              </div>
              <p class="text-[11px] text-slate-400 mt-0.5">Restam <strong class="text-slate-200">${st.remaining}</strong> de ${st.total} ${st.unit}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="adjustStock('${st.id}', -1)" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-sm">−</button>
              <button onclick="adjustStock('${st.id}', 1)" class="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-400 font-bold text-sm">+</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderWeightSvgChart() {
      const svg = document.getElementById('weightChartSvg');
      const data = appState.bodyHistory;
      if (!svg || data.length === 0) return;
      if (data.length === 1) {
        svg.innerHTML = `
          <line x1="20" y1="45" x2="280" y2="45" stroke="#1E293B" stroke-width="2" stroke-dasharray="4 4"/>
          <circle cx="150" cy="45" r="5" fill="#38BDF8"/>
          <text x="150" y="30" text-anchor="middle" fill="#F8FAFC" font-size="11" font-weight="bold">${data[0].weight.toFixed(1)} kg</text>
          <text x="150" y="68" text-anchor="middle" fill="#94A3B8" font-size="10">${data[0].date} (Fitdays)</text>
        `;
        return;
      }
      const weights = data.map(d => d.weight);
      const minW = Math.min(...weights) - 1;
      const maxW = Math.max(...weights) + 1;
      const pts = data.map((d, idx) => {
        const x = 20 + (idx / (data.length - 1)) * 260;
        const y = 65 - ((d.weight - minW) / (maxW - minW)) * 45;
        return { x, y, w: d.weight, date: d.date };
      });
      const poly = pts.map(p => `${p.x},${p.y}`).join(' ');
      svg.innerHTML = `
        <polyline fill="none" stroke="#38BDF8" stroke-width="2.5" points="${poly}" />
        ${pts.map(p => `
          <circle cx="${p.x}" cy="${p.y}" r="4" fill="#38BDF8" />
          <text x="${p.x}" y="${p.y - 8}" text-anchor="middle" fill="#F8FAFC" font-size="9" font-weight="bold">${p.w.toFixed(1)}</text>
        `).join('')}
      `;
    }

    window.addEventListener('DOMContentLoaded', () => {
      switchWorkoutFormType('forca');
      renderUI();
    });
  </script>
</body>
</html>
