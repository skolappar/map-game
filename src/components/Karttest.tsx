import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RotateCcw, RefreshCw, BookOpen, Target, Globe } from 'lucide-react';
import type { GeographyQuestion } from '@/data/geographyQuestions';
import { Continent, continentLabels } from '@/data/allQuestions';
import MapCanvas from '@/components/MapCanvas';
import StudyView from '@/components/StudyView';
import { report } from '@/lib/skolappar';

type Mode = 'studera' | 'testa';

/** A round is ten places: short enough to finish, and each finished round is reported (round_done). */
export const ROUND = 10;
export const CONTINENTS: Continent[] = ['europa', 'amerika', 'afrika', 'asien', 'alla'];

interface Props {
  questions: GeographyQuestion[];
  continent?: Continent;
  ownLabel?: string;
  isOwn?: boolean;
  onClearOwn?: () => void;
}

const shuffle = <T,>(list: T[]): T[] => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

declare global {
  interface Window { __kartkollen?: { round: GeographyQuestion[]; index: number; score: number; done: boolean } }
}

const Karttest = ({ questions, continent = 'europa', ownLabel, isOwn, onClearOwn }: Props) => {
  const navigate = useNavigate();

  const categories = useMemo(() => [...new Set(questions.map((q) => q.category))], [questions]);
  const [category, setCategory] = useState('Alla');
  const [mode, setMode] = useState<Mode>('testa');
  // the round: ten places drawn from the chosen world part and category (or the ones missed)
  const [round, setRound] = useState<GeographyQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<GeographyQuestion | null>(null);
  const [wrong, setWrong] = useState<GeographyQuestion[]>([]);
  const [practice, setPractice] = useState(false);

  const pins = useMemo(
    () => questions.filter((q) => category === 'Alla' || q.category === category),
    [questions, category],
  );
  const placeName = isOwn ? ownLabel || 'Egna platser' : continentLabels[continent];
  const current = round[index] ?? null;
  const done = mode === 'testa' && round.length > 0 && index >= round.length;

  const begin = (list: GeographyQuestion[], again = false) => {
    const next = shuffle(list).slice(0, ROUND);
    setRound(next);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setWrong([]);
    setPractice(again);
    if (next.length > 0) report('round_start');
  };

  // a new world part or category starts a new round at once – no setup screen
  useEffect(() => {
    if (mode === 'testa') begin(pins);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pins, mode]);

  useEffect(() => {
    window.__kartkollen = { round, index, score, done };
  }, [round, index, score, done]);

  const pick = (q: GeographyQuestion) => {
    if (!current || picked) return;
    setPicked(q);
    if (q.id === current.id) setScore((n) => n + 1);
    else setWrong((w) => (w.find((x) => x.id === current.id) ? w : [...w, current]));
  };

  const next = () => {
    const n = index + 1;
    setPicked(null);
    setIndex(n);
    if (n >= round.length) report('round_done', Math.round((score / Math.max(1, round.length)) * 100));
  };

  const goTo = (c: Continent) => navigate('/quiz?continent=' + c);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      {/* The first 80 × 80 px at the top left stay empty: Skolappar's home button (Kotten) sits there. */}
      <div className="border-b bg-card py-3 pr-4" style={{ paddingLeft: 'max(92px, env(safe-area-inset-left))' }}>
        <div className="flex flex-wrap items-center gap-2">
          {isOwn ? (
            <Badge variant="secondary" className="h-11 px-3 text-sm">{placeName}</Badge>
          ) : (
            <label className="flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="sr-only">Världsdel</span>
              <select
                value={continent}
                onChange={(e) => goTo(e.target.value as Continent)}
                className="h-11 rounded-md border bg-background px-2 text-base font-semibold"
              >
                {CONTINENTS.map((c) => (
                  <option key={c} value={c}>{continentLabels[c]}</option>
                ))}
              </select>
            </label>
          )}
          <label className="flex items-center">
            <span className="sr-only">Kategori</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 rounded-md border bg-background px-2 text-base"
            >
              <option value="Alla">Allt</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant={mode === 'studera' ? 'default' : 'outline'}
              className="h-11"
              onClick={() => setMode(mode === 'studera' ? 'testa' : 'studera')}
            >
              {mode === 'studera' ? <Target className="mr-1 h-4 w-4" /> : <BookOpen className="mr-1 h-4 w-4" />}
              {mode === 'studera' ? 'Spela' : 'Studera'}
            </Button>
            <Button variant="ghost" className="h-11" onClick={() => navigate('/egna')}>
              Egna platser
            </Button>
            {isOwn && onClearOwn ? (
              <Button variant="ghost" className="h-11" onClick={onClearOwn}>Ta bort mina</Button>
            ) : null}
          </div>
        </div>

        {mode === 'testa' && current && (
          <div className="mt-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xl font-medium">
                Var ligger <strong>{current.name}</strong>?
              </p>
              <span className="whitespace-nowrap text-base font-semibold text-muted-foreground">
                {index + 1} av {round.length}
                {practice ? ' · övning' : ''}
              </span>
            </div>
            <Progress value={(index / Math.max(1, round.length)) * 100} className="h-2" />
          </div>
        )}
        {mode === 'testa' && round.length === 0 && (
          <p className="mt-3 text-base text-muted-foreground">Det finns inga platser här – välj en annan kategori.</p>
        )}
      </div>

      {mode === 'studera' ? (
        <StudyView places={pins} view={continent} />
      ) : (
        <div className="relative min-h-[400px] flex-1">
          <MapCanvas
            questions={pins}
            correctId={current?.id ?? null}
            pickedId={picked?.id ?? null}
            reveal={!!picked}
            view={continent}
            onPick={pick}
          />

          {picked && current && (
            <div
              role="status"
              className={`absolute left-1/2 top-4 z-10 w-[min(24rem,90%)] -translate-x-1/2 rounded-lg p-4 text-center shadow-lg ${
                picked.id === current.id ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-slate-900'
              }`}
            >
              <p className="text-base font-medium">
                {picked.id === current.id
                  ? 'Rätt! ' + current.name + ' ligger här.'
                  : 'Du valde ' + picked.name + '. ' + current.name + ' är den gröna pricken.'}
              </p>
              <Button size="lg" variant="secondary" className="mt-2 h-11" onClick={next}>
                {index + 1 < round.length ? 'Nästa' : 'Se resultatet'}
              </Button>
            </div>
          )}
        </div>
      )}

      {done && (
        <div className="absolute inset-0 z-20 flex items-center justify-center overflow-auto bg-background/85 p-4">
          <Card className="w-full max-w-lg">
            <CardContent className="p-6">
              <h2 className="mb-2 text-center text-2xl font-bold">
                {score === round.length ? 'Alla rätt!' : 'Omgången klar!'}
              </h2>
              <p className="mb-4 text-center text-lg">
                <span className="font-bold text-primary">{score}</span> av {round.length} rätt
              </p>

              {wrong.length > 0 && (
                <div className="mb-4 rounded-lg border border-destructive/20 bg-destructive/10 p-4">
                  <h3 className="mb-2 font-semibold text-destructive">Platser att öva på</h3>
                  <ul className="flex flex-wrap gap-1.5 text-sm">
                    {wrong.map((q) => (
                      <li key={q.id}><Badge variant="outline">{q.name}</Badge></li>
                    ))}
                  </ul>
                  <Button onClick={() => begin(wrong, true)} className="mt-3 h-11 w-full" variant="destructive">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Öva på dem
                  </Button>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button onClick={() => begin(pins)} className="h-11 flex-1">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Tio nya platser
                </Button>
                {!isOwn && (
                  <select
                    aria-label="Byt världsdel"
                    value=""
                    onChange={(e) => e.target.value && goTo(e.target.value as Continent)}
                    className="h-11 flex-1 rounded-md border bg-background px-2 text-base"
                  >
                    <option value="">Byt världsdel …</option>
                    {CONTINENTS.filter((c) => c !== continent).map((c) => (
                      <option key={c} value={c}>{continentLabels[c]}</option>
                    ))}
                  </select>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Karttest;
