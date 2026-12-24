import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Wrench,
  BookOpen,
  Upload,
  FileText,
  Sparkles,
  Search,
  Plus,
  Trash2,
  Download,
  Copy,
  Check,
  AlertTriangle,
  ExternalLink,
  X,
  ClipboardList,
  Zap,
  ChevronRight,
  RotateCcw,
  Sun,
  Moon,
  Filter
} from 'lucide-react';

const INITIAL_KNOWLEDGE = [
  {
    id: 'sgc400-1',
    system: 'SGC400 / 400-box',
    title: 'Advanced menu lösenord',
    symptom: 'Behöver komma in i avancerad meny på SGC400',
    solution: 'Lösenord för Advanced menu på SGC400 är 1002.'
  },
  {
    id: 'sgc400-2',
    system: 'SGC400 / 400-box',
    title: '240 grader – felinkopplad plint',
    symptom: 'SGC400 visar 240 grader',
    solution: 'Felinkopplad på plint, satt ett snäpp fel. Skall sitta på plint 87-88-89.'
  },
  {
    id: 'sgc400-3',
    system: 'SGC400 / 400-box',
    title: 'Vattentemperatur 240 – fel program',
    symptom: 'Visar vattentemperatur 240',
    solution: 'Fel program i 400-box, var inställd på retrofit 3000. Det skall vara retrofit 2000.'
  },
  {
    id: 'sgc400-4',
    system: 'SGC400 / 400-box',
    title: '230V glassäkring trasig / hydrantmotor',
    symptom: '400-box svart, 230V glassäkring trasig',
    solution: 'Kopplade bort hydrantmotor och bytte säkring – startade då okej. Kortslutning på hydrantmotorkortet var problemet.'
  },
  {
    id: 'sgc400-5',
    system: 'SGC400 / 400-box',
    title: 'Saknar radiokommunikation',
    symptom: 'Kanon saknar radiokommunikation',
    solution: 'Kontrollera gröna plinten – satt fel två snäpp.'
  },
  {
    id: 'hydro-1',
    system: 'Hydromod & Luftventil',
    title: 'Fel vattentryck (10-pol hane pinout)',
    symptom: 'Hydromod visar fel vattentryck',
    solution: 'Kontrollera 10-pol hane: Brun kabel på pin 6, svart på pin 7.'
  },
  {
    id: 'hydro-2',
    system: 'Hydromod & Luftventil',
    title: 'Luftventil Hydromod (10-pol hane pinout)',
    symptom: 'Felsökning / inkoppling luftventil Hydromod',
    solution: '10-pin hane: Blå kabel pin 10, grå pin 9 (tillsammans med kabel 6), vit pin 4 (tillsammans med kabel 4), svart pin 8.'
  },
  {
    id: 'rcs2000-1',
    system: 'RCS2000 / 2000-box',
    title: 'Går ej ändra till autoläge',
    symptom: 'RCS2000 gick ej att ändra till auto-läge',
    solution: 'Relä RE1 var ej fastsatt ordentligt.'
  },
  {
    id: 'rcs2000-2',
    system: 'RCS2000 / 2000-box',
    title: 'Magnetventiler dör vid byte man → auto',
    symptom: 'Magnetventiler dör när man byter från manuell till auto',
    solution: 'Kontrollera kablar på grön plint till boxen (41-49-52-57-62) så de har bra kontakt. Hydrantigenkänning: kontrollera i servicemeny (Enter + F1), lyser lampa L3?'
  },
  {
    id: 'rcs2000-3',
    system: 'RCS2000 / 2000-box',
    title: 'Stängde pga högt tryck vid uppstart',
    symptom: 'Kanonen stängde pga högt tryck vid uppstart',
    solution: 'Magnetventiler öppnade ej så den gick bara på halvring, samt atomiser-säkringarna lösa på plint 18, 19, 20, 21.'
  },
  {
    id: 'rcs2000-4',
    system: 'RCS2000 / 2000-box',
    title: 'Går bara på 2 ringar (visar 4)',
    symptom: 'Kanon gick bara på 2 ringar trots att den visade 4 ringar både manuellt och i auto',
    solution: 'Slangarna hade frusit pga frusna dräneringsventiler alternativt gummislang på dränventiler.'
  },
  {
    id: 'rcs2000-5',
    system: 'RCS2000 / 2000-box',
    title: 'Fläktmotor ingen hållkrets (relä K14)',
    symptom: 'Fläktmotor går endast köra genom att hålla knappen i manuellt läge (ingen hållkrets)',
    solution: 'Relä K14 var trasigt.'
  },
  {
    id: 'rcs2000-6',
    system: 'RCS2000 / 2000-box',
    title: 'Fläktmotor går endast i auto',
    symptom: 'Fläktmotor går endast i auto, ej manuellt',
    solution: 'Relä K14 satt ej i riktigt.'
  },
  {
    id: 'rcs2000-7',
    system: 'RCS2000 / 2000-box',
    title: 'Fläktmotor lindningsmätning (pipning)',
    symptom: 'Kontrollera lindningar / fel på fläktmotor',
    solution: 'Fläktmotor skall pipa: V1-V2, U2-U1, W1-W2 (1-6, 2-4, 3-5) utan kontakt mot annat.'
  },
  {
    id: 'rcs2000-8',
    system: 'RCS2000 / 2000-box',
    title: '24V-omvandlare död / svängmotorskydd',
    symptom: '24V-omvandlare var död',
    solution: 'Testade ta ur ingående 24V på svängmotorskydd, då fungerade den igen (svängmotorskydd kortslutet/trasigt). Bytte från ABB till Phoenix-modell.'
  },
  {
    id: 'rcs2000-9',
    system: 'RCS2000 / 2000-box',
    title: 'Byte svängmotorskydd ABB → Phoenix',
    symptom: 'Inkoppling vid byte från ABB till Phoenix svängmotorskydd',
    solution: 'En extra kabel måste dras från 24V-omvandlaren (-) till Phoenix på |E bredvid byglingen mellan res-aut.'
  },
  {
    id: 'rcs2000-10',
    system: 'RCS2000 / 2000-box',
    title: 'Larm komp/fläkt trots fungerande kompressor',
    symptom: 'Larm komp/fläkt i 2000-box fast kompressor fungerar',
    solution: 'Relä K13 lyser hela tiden = hjälpkontakt inte riktigt isatt på motorskydd kompressor / trasig.'
  },
  {
    id: 'rcs2000-11',
    system: 'RCS2000 / 2000-box',
    title: 'Kompressor tvångskörs via kontaktor',
    symptom: 'Kompressor går ej från styrning men går att tvångsköra via kontaktor',
    solution: 'Hjälpblock trasigt.'
  },
  {
    id: 'rcs2000-12',
    system: 'RCS2000 / 2000-box',
    title: 'Fault automatic swivel (går åt ett håll)',
    symptom: 'Svängmotor går åt ett håll bara, felmeddelande fault automatic swivel',
    solution: 'Bytt pulsgivare, kabel samt fasvändare utan skillnad – problemet var i 2000-boxen.'
  },
  {
    id: 'rcs2000-13',
    system: 'RCS2000 / 2000-box',
    title: 'Stänger aldrig ner i auto / hydrant torque',
    symptom: 'RCS2000 stänger aldrig ner i auto, hydrant torque fungerar inte',
    solution: 'Kontrollera att du har 24VDC på pin 8.'
  },
  {
    id: 'rcs2000-14',
    system: 'RCS2000 / 2000-box',
    title: 'Kompressor / fläktlarm & låst hjälpkontakt',
    symptom: 'Elvärme termostat kompressor fläkt larm / kompressor startar ej från knapp',
    solution: 'Kontrollera att kompressorns motorskydd är ordentligt återställt. Om ej start från knapp: tryck manuellt in lilla vita på hjälpkontakten (kan ha låst sig).'
  },
  {
    id: 'rcs2000-15',
    system: 'RCS2000 / 2000-box',
    title: 'Fläkt gick ej (K4 / K14)',
    symptom: 'Fläkt gick ej',
    solution: 'Fick byta relä K4 samt relä K14.'
  },
  {
    id: 'sgc851-1',
    system: 'SGC851',
    title: 'Hydromod ur funktion (säkring FU3)',
    symptom: 'SGC851 lansskåp, hydromod ur funktion',
    solution: 'Mät stift 1-2 på 10-pol hane. Om ingen 24V: kolla säkring på FU3.'
  },
  {
    id: 'sgc851-2',
    system: 'SGC851',
    title: 'PRESENCE VOLTAGE (säkring FU2)',
    symptom: 'Kortet upptäcker inte 230V-matning trots att transformatorn fungerar',
    solution: 'PRESENCE VOLTAGE (närvarospänning) av frisk 230V-matning till SGC851-kortet skyddas av säkringen -FU2 (5x20 uR).'
  },
  {
    id: 'taurus-1',
    system: 'Taurus',
    title: 'Kompressorfel vid autostart',
    symptom: 'Taurus kompressor fel vid autostart, fungerar i manuell',
    solution: 'Lufttryckmätning ej avaktiverad, eller fel program (NC eller Compressor). Kontrollera på Esc.'
  },
  {
    id: 'taurus-2',
    system: 'Taurus',
    title: 'Fel i autoläge – vattentryck vid stopp',
    symptom: 'Taurus fel i autoläge, vänta stäng hydrant, vattentryck vid stopp',
    solution: 'Trycksensorn trasig, visade 10 bar vid 0 bar.'
  },
  {
    id: 'taurus-3',
    system: 'Taurus',
    title: 'Hydrant blinkar rött i display (auto)',
    symptom: 'Taurus fel vid autoläge, hydrant blinkar samt är röd i display men fungerar i manuellt läge',
    solution: 'Kabel nr 12 hydrantigenkänning: ska pipa mellan grön plint SGC400 nr 12 och blå kabel på 4.2. Pip mellan kabel nr 7 på STF-kabel och pin nr 7 uttag (felkoppling upptäcktes: kabel 5 hydrantkabel var inkopplad istället för 6 på plint).'
  },
  {
    id: 'taurus-4',
    system: 'Taurus',
    title: 'Stiftmärkning 1–6',
    symptom: 'Kabelmärkning / kontaktstift Taurus',
    solution: 'Stift 1 → kabel 2 | Stift 2 → kabel 4 | Stift 3 → kabel 1 | Stift 4 → kabel 3 | Stift 5 → kabel 5 | Stift 6 → kabel 6.'
  },
  {
    id: 'taurus-5',
    system: 'Taurus',
    title: 'Stand alone 6 – KA1 lyser ej',
    symptom: 'Taurus stand alone 6, KA1 lyser ej',
    solution: 'Problemet var kortslutning på radio.'
  },
  {
    id: 'super-1',
    system: 'Super Access / SuperSnow / Areco',
    title: 'Värme vattenlåda ur funktion (relä K3)',
    symptom: 'Värme vattenlåda ur funktion Super Access / startar ej trots termostat ok',
    solution: 'Bygla termostatkabel för test. Fortfarande ej ok: kontrollera/byt relä K3 (var trasigt).'
  },
  {
    id: 'super-2',
    system: 'Super Access / SuperSnow / Areco',
    title: 'Elvärme ur funktion SuperSnow',
    symptom: 'Elvärme ur funktion på SuperSnow',
    solution: 'Trasig termostat på munstycksring. Felsökning: bygla mellan kabeln eller pip termostat. Skall pipa mellan stiften när munstycksringen är kall.'
  },
  {
    id: 'super-3',
    system: 'Super Access / SuperSnow / Areco',
    title: 'Fel magneter Areco vattenlåda',
    symptom: 'Problem med magneter i Areco vattenlåda',
    solution: 'Fel magneter monterade – bytte till de vita, sedan OK.'
  },
  {
    id: 'super-4',
    system: 'Super Access / SuperSnow / Areco',
    title: 'Ring 2 stänger inte i auto (Areco 2000-box)',
    symptom: 'Delning Halvring/Main: Ring 2 stänger inte i auto Areco 2000-box',
    solution: 'Lös kabel på 2000-box.'
  },
  {
    id: 'gen-1',
    system: 'Allmänt / Transition / Övrigt',
    title: 'Wflow P1 P2 alarm',
    symptom: 'Wflow P1 P2 alarm',
    solution: 'Ingen digital output (no digital output) till SGC300.'
  },
  {
    id: 'gen-2',
    system: 'Allmänt / Transition / Övrigt',
    title: 'Mjukstart larmar phase loss',
    symptom: 'Mjukstart larmar på phase loss',
    solution: 'Inkommande L3 hade brunnit.'
  },
  {
    id: 'gen-3',
    system: 'Allmänt / Transition / Övrigt',
    title: 'Transition device färgkoder',
    symptom: 'Inkoppling mellan skåp och givare (Transition device)',
    solution: 'Svart skåp → brun givare | Vit skåp → vit givare | Brun skåp → svart givare | Blå skåp → blå givare.'
  },
  {
    id: 'gen-4',
    system: 'Allmänt / Transition / Övrigt',
    title: 'För låg spänning / Shelter alarm',
    symptom: 'För låg spänning shelter alarm',
    solution: 'Har du spänning/signal i GSS: kontrollera parameter. Kontrollera KA4 relä (24VDC), KA6 relä (230V) och AC/DC-bryggan.'
  }
];

const SYSTEMS = [
  'Alla',
  'SGC400 / 400-box',
  'Hydromod & Luftventil',
  'RCS2000 / 2000-box',
  'SGC851',
  'Taurus',
  'Super Access / SuperSnow / Areco',
  'Allmänt / Transition / Övrigt'
];

const STORAGE_KEY = 'snowtechswe_knowledge_v1';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('troubleshoot');
  const [problem, setProblem] = useState('');
  const [schematic, setSchematic] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiError, setAiError] = useState('');
  const [result, setResult] = useState(null);
  const [checkedSteps, setCheckedSteps] = useState({});
  const [stepNotes, setStepNotes] = useState({});
  const [copied, setCopied] = useState(false);

  const [knowledge, setKnowledge] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore storage errors
    }
    return INITIAL_KNOWLEDGE;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [systemFilter, setSystemFilter] = useState('Alla');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEntry, setNewEntry] = useState({
    system: 'RCS2000 / 2000-box',
    title: '',
    symptom: '',
    solution: ''
  });
  const [importStatus, setImportStatus] = useState('');

  const fileInputRef = useRef(null);
  const importInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(knowledge));
    } catch (e) {
      // ignore storage errors
    }
  }, [knowledge]);

  const handleFileChange = (file) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');

    if (!isPdf && !isImage) {
      setAiError('Välj en bild (PNG/JPG/WebP) eller en PDF-fil.');
      return;
    }

    setAiError('');
    const mimeType = isPdf ? 'application/pdf' : file.type || 'image/jpeg';
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.split(',')[1];
      setSchematic({
        name: file.name,
        mimeType,
        isPdf,
        dataUrl,
        base64
      });
    };
    reader.readAsDataURL(file);
  };

  const getRelevantKnowledge = (queryText) => {
    const q = queryText.toLowerCase().trim();
    if (!q) return knowledge.slice(0, 6);
    const words = q.split(/\s+/).filter((w) => w.length >= 2);
    return knowledge
      .map((item) => {
        const hay = `${item.system} ${item.title} ${item.symptom} ${item.solution}`.toLowerCase();
        const score = words.reduce((acc, w) => (hay.includes(w) ? acc + 1 : acc), 0);
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.item);
  };

  const handleAnalyze = async () => {
    if (!problem.trim() && !schematic) {
      setAiError('Beskriv felet eller ladda upp en elritning först.');
      return;
    }
    const apiKey = import.meta.env?.VITE_GEMINI_API_KEY;
    const matched = getRelevantKnowledge(problem);

    setAnalyzing(true);
    setAiError('');
    setResult(null);
    setCheckedSteps({});
    setStepNotes({});

    if (!apiKey) {
      setTimeout(() => {
        setResult({
          summary:
            matched.length > 0
              ? `Ingen API-nyckel (VITE_GEMINI_API_KEY) är konfigurerad. Visar ${matched.length} matchande fynd från din lokala kunskapsbank.`
              : 'Ingen API-nyckel (VITE_GEMINI_API_KEY) är konfigurerad och inga direkta träffar hittades i kunskapsbanken.',
          usedKnowledge: matched.map((m) => m.title),
          steps:
            matched.length > 0
              ? matched.map((m, idx) => ({
                  title: `${m.system}: ${m.title}`,
                  instruction: m.solution,
                  measure: `Symptom: ${m.symptom}`,
                  id: idx
                }))
              : [
                  {
                    title: 'Kontrollera grundmatning & säkringar',
                    instruction:
                      'Verifiera 230V/24V-matning, automatsäkringar samt nödstopps- och säkerhetskretsar.',
                    measure: '230VAC / 24VDC'
                  }
                ]
        });
        setAnalyzing(false);
      }, 400);
      return;
    }

    try {
      const kbContext = matched
        .map(
          (m) =>
            `- [${m.system}] ${m.title} | Symptom: ${m.symptom} | Lösning: ${m.solution}`
        )
        .join('\n');

      const promptText = `Du är en erfaren fält- och servicetekniker för snökanoner och styrskåp (SGC400, RCS2000, SGC851, Taurus, Hydromod, Areco, SuperSnow).
Svara på svenska. Ge en konkret, strukturerad felsökningsplan som strikt returneras som giltig JSON med formatet:
{
  "summary": "Kort sammanfattning av trolig orsak",
  "steps": [
    { "title": "Stegnamn", "instruction": "Konkret åtgärd/kontroll", "measure": "Vad/var man ska mäta eller kontrollera" }
  ]
}

Användarens problembeskrivning:
${problem || '(Ingen text angiven – analysera bifogad ritning.)'}

Relevanta tidigare fältanteckningar från teknikerns kunskapsbank:
${kbContext || '(Inga direkta träffar i kunskapsbanken.)'}

Prioritera och inkludera relevanta fynd från kunskapsbanken samt hänvisa till komponenter/plintar i eventuellt bifogad elritning.`;

      const parts = [{ text: promptText }];
      if (schematic) {
        parts.push({
          inline_data: {
            mime_type: schematic.mimeType,
            data: schematic.base64
          }
        });
      }

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        }
      );

      if (!res.ok) {
        throw new Error(`API-fel (${res.status}). Kontrollera din API-nyckel.`);
      }

      const data = await res.json();
      const rawText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawText);

      setResult({
        summary: parsed.summary || 'Felsökningsplan klar.',
        usedKnowledge: matched.map((m) => m.title),
        steps: Array.isArray(parsed.steps) ? parsed.steps : []
      });
    } catch (err) {
      setAiError(err.message || 'Kunde inte analysera problemet.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleCopyReport = () => {
    if (!result) return;
    const lines = [
      `snowtechswe – Servicerapport`,
      `Datum: ${new Date().toLocaleString('sv-SE')}`,
      `Problem: ${problem || '(Endast ritning)'}`,
      schematic ? `Ritning: ${schematic.name}` : null,
      '',
      `Sammanfattning: ${result.summary}`,
      '',
      'Felsökningssteg:',
      ...result.steps.map((s, i) => {
        const done = checkedSteps[i] ? '[X]' : '[ ]';
        const note = stepNotes[i] ? `\n   Notering: ${stepNotes[i]}` : '';
        return `${done} ${i + 1}. ${s.title} – ${s.instruction} (${s.measure || '-'})${note}`;
      })
    ].filter(Boolean);

    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!newEntry.title.trim() || !newEntry.solution.trim()) return;
    const entry = {
      id: `custom-${Date.now()}`,
      system: newEntry.system,
      title: newEntry.title.trim(),
      symptom: newEntry.symptom.trim() || newEntry.title.trim(),
      solution: newEntry.solution.trim()
    };
    setKnowledge((prev) => [entry, ...prev]);
    setNewEntry({
      system: newEntry.system,
      title: '',
      symptom: '',
      solution: ''
    });
    setShowAddForm(false);
  };

  const handleDeleteEntry = (id) => {
    setKnowledge((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(knowledge, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `snowtechswe-kunskapsbank-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error('Ogiltigt JSON-format.');
        setKnowledge((prev) => {
          const existingIds = new Set(prev.map((x) => x.id));
          const merged = [...prev];
          let added = 0;
          parsed.forEach((item) => {
            if (item && item.title && item.solution && !existingIds.has(item.id)) {
              merged.unshift({
                id: item.id || `imp-${Date.now()}-${added}`,
                system: item.system || 'Allmänt / Transition / Övrigt',
                title: item.title,
                symptom: item.symptom || '',
            
