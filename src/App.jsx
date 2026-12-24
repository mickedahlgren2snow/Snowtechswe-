                solution: item.solution
              });
              added++;
            }
          });
          setImportStatus(`Importerade ${added} nya anteckningar.`);
          setTimeout(() => setImportStatus(''), 3000);
          return merged;
        });
      } catch (err) {
        setImportStatus('Kunde inte läsa JSON-filen.');
        setTimeout(() => setImportStatus(''), 3000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const filteredKnowledge = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return knowledge.filter((item) => {
      const matchSystem =
        systemFilter === 'Alla' || item.system === systemFilter;
      if (!matchSystem) return false;
      if (!q) return true;
      return `${item.system} ${item.title} ${item.symptom} ${item.solution}`
        .toLowerCase()
        .includes(q);
    });
  }, [knowledge, searchQuery, systemFilter]);

  const bgMain = darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900';
  const cardBg = darkMode
    ? 'bg-slate-900 border-slate-800'
    : 'bg-white border-slate-200';
  const inputBg = darkMode
    ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500'
    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400';

  return (
    <div className={`min-h-screen transition-colors ${bgMain}`}>
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur ${
          darkMode
            ? 'bg-slate-950/90 border-slate-800'
            : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500 text-slate-950 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-lg leading-none">
                snowtechswe
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Fältfelsökning & Kunskapsbank
              </p>
            </div>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border ${
              darkMode
                ? 'border-slate-800 hover:bg-slate-800'
                : 'border-slate-200 hover:bg-slate-100'
            }`}
            title="Byt tema"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="max-w-4xl mx-auto px-4 flex gap-2 pb-2">
          <button
            onClick={() => setActiveTab('troubleshoot')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition ${
              activeTab === 'troubleshoot'
                ? 'bg-cyan-500 text-slate-950'
                : darkMode
                ? 'text-slate-400 hover:bg-slate-900'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Wrench className="w-4 h-4" />
            Felsök
          </button>
          <button
            onClick={() => setActiveTab('knowledge')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition ${
              activeTab === 'knowledge'
                ? 'bg-cyan-500 text-slate-950'
                : darkMode
                ? 'text-slate-400 hover:bg-slate-900'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Kunskapsbank ({knowledge.length})
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {activeTab === 'troubleshoot' && (
          <>
            <section className={`rounded-xl border p-5 space-y-4 ${cardBg}`}>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Beskriv problemet
                </label>
                <textarea
                  rows={3}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="T.ex. SGC400 visar 240 grader, eller RCS2000 stänger ej ner i auto..."
                  className={`w-full rounded-lg border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 ${inputBg}`}
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {[
                    'SGC400 visar 240 grader',
                    'Fläktmotor går bara i auto',
                    'Taurus hydrant blinkar rött',
                    'SGC851 hydromod ingen 24V'
                  ].map((sample) => (
                    <button
                      key={sample}
                      onClick={() => setProblem(sample)}
                      className={`text-xs px-2.5 py-1 rounded-full border transition ${
                        darkMode
                          ? 'border-slate-700 text-slate-300 hover:border-cyan-500'
                          : 'border-slate-300 text-slate-700 hover:border-cyan-500'
                      }`}
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Elritning (bild eller PDF – valfritt)
                </label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFileChange(e.dataTransfer.files?.[0]);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition ${
                    darkMode
                      ? 'border-slate-700 hover:border-cyan-500 bg-slate-950/50'
                      : 'border-slate-300 hover:border-cyan-500 bg-slate-50'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,application/pdf,.pdf"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                  <Upload className="w-6 h-6 mx-auto text-cyan-500 mb-2" />
                  <p className="text-sm font-medium">
                    Klicka eller dra in en bild / PDF-ritning
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Stöd för PNG, JPG, WebP och PDF
                  </p>
                </div>

                {schematic && (
                  <div
                    className={`mt-3 rounded-lg border p-3 ${
                      darkMode
                        ? 'border-slate-800 bg-slate-950'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm font-medium truncate">
                        <FileText className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span className="truncate">{schematic.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {schematic.isPdf && (
                          <a
                            href={schematic.dataUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs text-cyan-500 flex items-center gap-1 hover:underline"
                          >
                            Öppna PDF <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <button
                          onClick={() => setSchematic(null)}
                          className="p-1 rounded hover:bg-slate-800 text-slate-400"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    {schematic.isPdf ? (
                      <iframe
                        src={schematic.dataUrl}
                        title={schematic.name}
                        className="w-full h-64 rounded border border-slate-700 bg-white"
                      />
                    ) : (
                      <img
                        src={schematic.dataUrl}
                        alt={schematic.name}
                        className="max-h-72 mx-auto rounded object-contain"
                      />
                    )}
                  </div>
                )}
              </div>

              {aiError && (
                <div className="flex items-center gap-2 text-sm text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={handleAnalyze}
                  disabled={analyzing}
                  className="flex-1 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <Sparkles className="w-4 h-4" />
                  {analyzing ? 'Analyserar...' : 'Analysera problem & ritning'}
                </button>
                <button
                  onClick={() => {
                    setProblem('');
                    setSchematic(null);
                    setResult(null);
                    setAiError('');
                  }}
                  className={`px-3 rounded-lg border ${
                    darkMode
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-300 hover:bg-slate-200'
                  }`}
                  title="Rensa"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </section>

            {result && (
              <section className={`rounded-xl border p-5 space-y-4 ${cardBg}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-base flex items-center gap-2">
                      <ClipboardList className="w-5 h-5 text-cyan-500" />
                      Felsökningsguide
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">{result.summary}</p>
                  </div>
                  <button
                    onClick={handleCopyReport}
                    className={`text-xs font-medium px-3 py-2 rounded-lg border flex items-center gap-1.5 transition ${
                      darkMode
                        ? 'border-slate-700 hover:border-cyan-500'
                        : 'border-slate-300 hover:border-cyan-500'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Kopierad!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Kopiera servicerapport
                      </>
                    )}
                  </button>
                </div>

                {result.usedKnowledge?.length > 0 && (
                  <div className="text-xs text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 rounded-lg px-3 py-2">
                    <span className="font-semibold">
                      Matchat från din kunskapsbank:{' '}
                    </span>
                    {result.usedKnowledge.join(' · ')}
                  </div>
                )}

                <div className="space-y-3">
                  {result.steps.map((step, i) => (
                    <div
                      key={i}
                      className={`rounded-lg border p-3.5 transition ${
                        checkedSteps[i]
                          ? darkMode
                            ? 'border-emerald-500/40 bg-emerald-500/5'
                            : 'border-emerald-400 bg-emerald-50'
                          : darkMode
                          ? 'border-slate-800 bg-slate-950/60'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={!!checkedSteps[i]}
                          onChange={() =>
                            setCheckedSteps((prev) => ({
                              ...prev,
                              [i]: !prev[i]
                            }))
                          }
                          className="mt-1 accent-cyan-500 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-sm">
                            {i + 1}. {step.title}
                          </div>
                          <p className="text-sm text-slate-300 mt-1">
                            {step.instruction}
                          </p>
                          {step.measure && (
                            <p className="text-xs text-cyan-400 mt-1">
                              Kontroll / mätning: {step.measure}
                            </p>
                          )}
                        </div>
                      </label>
                      <input
                        type="text"
                        placeholder="Egna mätvärden / notering..."
                        value={stepNotes[i] || ''}
                        onChange={(e) =>
                          setStepNotes((prev) => ({
                            ...prev,
                            [i]: e.target.value
                          }))
                        }
                        className={`mt-2 w-full rounded border px-2.5 py-1.5 text-xs ${inputBg}`}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {activeTab === 'knowledge' && (
          <section className="space-y-4">
            <div className={`rounded-xl border p-4 space-y-3 ${cardBg}`}>
              <div className="flex flex-wrap gap-2 items-center justify-between">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Sök på felkod, relä, plint, kabel..."
                    className={`w-full pl-9 pr-3 py-2 rounded-lg border text-sm ${inputBg}`}
                  />
                </div>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm px-3.5 py-2 rounded-lg flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Ny anteckning
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {SYSTEMS.map((sys) => (
                    <button
                      key={sys}
                      onClick={() => setSystemFilter(sys)}
                      className={`text-xs whitespace-nowrap px-2.5 py-1 rounded-full border transition ${
                        systemFilter === sys
                          ? 'bg-cyan-500 text-slate-950 border-cyan-500 font-medium'
                          : darkMode
                          ? 'border-slate-700 text-slate-400 hover:border-slate-500'
                          : 'border-slate-300 text-slate-600 hover:border-slate-400'
                      }`}
                    >
                      {sys}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExportJson}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border flex items-center gap-1 ${
                      darkMode
                        ? 'border-slate-700 hover:bg-slate-800'
                        : 'border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Exportera JSON
                  </button>
                  <button
                    onClick={() => importInputRef.current?.click()}
                    className={`text-xs px-2.5 py-1.5 rounded-lg border flex items-center gap-1 ${
                      darkMode
                        ? 'border-slate-700 hover:bg-slate-800'
                        : 'border-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Importera JSON
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </div>
              </div>

              {importStatus && (
                <p className="text-xs text-emerald-400">{importStatus}</p>
              )}
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAddEntry}
                className={`rounded-xl border p-4 space-y-3 ${cardBg}`}
              >
                <h3 className="font-semibold text-sm">
                  Lägg till ny felsökningsanteckning
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <select
                    value={newEntry.system}
                    onChange={(e) =>
                      setNewEntry((p) => ({ ...p, system: e.target.value }))
                    }
                    className={`rounded-lg border px-3 py-2 text-sm ${inputBg}`}
                  >
                    {SYSTEMS.filter((s) => s !== 'Alla').map((sys) => (
                      <option key={sys} value={sys}>
                        {sys}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Rubrik (t.ex. Relä K5 trasigt)"
                    value={newEntry.title}
                    onChange={(e) =>
                      setNewEntry((p) => ({ ...p, title: e.target.value }))
                    }
                    className={`rounded-lg border px-3 py-2 text-sm ${inputBg}`}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Symptom (vad händer / vilket larm visas?)"
                  value={newEntry.symptom}
                  onChange={(e) =>
                    setNewEntry((p) => ({ ...p, symptom: e.target.value }))
                  }
                  className={`w-full rounded-lg border px-3 py-2 text-sm ${inputBg}`}
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Åtgärd / lösning / uppmätt värde..."
                  value={newEntry.solution}
                  onChange={(e) =>
                    setNewEntry((p) => ({ ...p, solution: e.target.value }))
                  }
                  className={`w-full rounded-lg border px-3 py-2 text-sm ${inputBg}`}
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="text-sm px-3 py-1.5 rounded-lg text-slate-400 hover:text-slate-200"
                  >
                    Avbryt
                  </button>
                  <button
                    type="submit"
                    className="bg-cyan-500 text-slate-950 font-semibold text-sm px-4 py-1.5 rounded-lg"
                  >
                    Spara anteckning
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {filteredKnowledge.length === 0 ? (
                <div className={`rounded-xl border p-8 text-center text-sm text-slate-400 ${cardBg}`}>
                  Inga anteckningar matchar din sökning.
                </div>
              ) : (
                filteredKnowledge.map((item) => (
                  <article
                    key={item.id}
                    className={`rounded-xl border p-4 space-y-1.5 ${cardBg}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400">
                          {item.system}
                        </span>
                        <h3 className="font-semibold text-sm mt-1.5">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => handleDeleteEntry(item.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 rounded"
                        title="Ta bort"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {item.symptom && (
                      <p className="text-xs text-slate-400">
                        <span className="font-medium text-slate-300">
                          Symptom:
                        </span>{' '}
                        {item.symptom}
                      </p>
                    )}
                    <p className="text-sm pt-1 flex items-start gap-1.5">
                      <ChevronRight className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{item.solution}</span>
                    </p>
                  </article>
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
      
