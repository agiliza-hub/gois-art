import { useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  ImagePlus,
  MessageSquare,
  Send,
  User,
  X,
} from "lucide-react";
import { WHATSAPP_BASE } from "@/data/content";

const STYLES = ["Cybertribal", "Anime Eye", "Blackwork"] as const;

const BODY_PARTS = [
  "Antebraço",
  "Panturrilha",
  "Costas",
  "Braço",
  "Coxa",
  "Outro / Anatômico",
] as const;

const SIZES = [
  { label: "Pequeno", desc: "< 10cm", value: "Pequeno (<10cm)" },
  { label: "Médio", desc: "10–20cm", value: "Médio (10-20cm)" },
  {
    label: "Grande / Fechamento",
    desc: "> 20cm",
    value: "Grande/Fechamento (>20cm)",
  },
] as const;

export interface BookingFormProps {
  preselectedStyle?: string | null;
  onConsumePreset?: () => void;
}

const STEPS = [
  "Contato",
  "Estilo",
  "Corpo & Tamanho",
  "Referência",
  "Resumo",
] as const;

export function BookingForm({
  preselectedStyle,
  onConsumePreset,
}: BookingFormProps) {
  const [step, setStep] = useState(0);

  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    instagram: "",
    style: "",
    bodyPart: "",
    size: "",
    message: "",
  });

  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedStyle) {
      setForm((f) => ({ ...f, style: preselectedStyle }));
      setStep(1);
      onConsumePreset?.();
    }
  }, [preselectedStyle, onConsumePreset]);

  const update = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return form.name.trim() && form.whatsapp.trim();
    if (step === 1) return form.style;
    if (step === 2) return form.bodyPart && form.size;
    if (step === 3) return true;
    return true;
  };

  const next = () =>
    canNext() && setStep((s) => Math.min(s + 1, STEPS.length - 1));

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const buildMessage = () => {
    const lines = [
      "*GOIS ART — Solicitação de Agendamento*",
      "",
      `*Nome:* ${form.name}`,
      `*WhatsApp:* ${form.whatsapp}`,
      `*Instagram:* ${form.instagram || "—"}`,
      `*Estilo:* ${form.style}`,
      `*Local do corpo:* ${form.bodyPart}`,
      `*Tamanho:* ${form.size}`,
    ];

    if (form.message) {
      lines.push(`*Referência / Mensagem:* ${form.message}`);
    }

    if (fileName) {
      lines.push(
        `*Imagem de referência:* ${fileName}`,
        "⚠️ Favor anexar esta imagem no WhatsApp.",
      );
    }

    lines.push("", "— Enviado pelo site Gois Art");

    return encodeURIComponent(lines.join("\n"));
  };

  const whatsappUrl = `${WHATSAPP_BASE}?text=${buildMessage()}`;

  return (
    <section id="agendamento" className="relative py-20 sm:py-24">
      <div className="absolute inset-0 grid-bg opacity-30" aria-hidden />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="tag-chip mb-4">
            <ClipboardList className="w-3.5 h-3.5" /> Black Ink Studio
          </span>

          <h2 className="section-title">
            Solicitar{" "}
            <span className="text-volt-400 text-glow">Agendamento</span>
          </h2>

          <p className="mt-2 font-head text-zinc-400 uppercase tracking-wider text-sm">
            Pré-Orçamento · 5 passos rápidos
          </p>
        </div>

        <div className="relative bg-ink-900/80 border border-lead-600 cyber-border p-5 sm:p-8">
          {/* Stepper */}
          <ol className="flex items-center justify-between mb-8 overflow-x-auto no-scrollbar gap-1">
            {STEPS.map((label, i) => (
              <li key={label} className="flex items-center gap-1 shrink-0">
                <span
                  className={`grid place-items-center w-8 h-8 text-xs font-display font-bold border transition-colors ${
                    i < step
                      ? "bg-volt-400 text-ink-950 border-volt-400"
                      : i === step
                        ? "bg-volt-400/20 text-volt-300 border-volt-400 animate-glow-pulse"
                        : "bg-ink-800 text-lead-300 border-lead-500"
                  }`}
                >
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </span>

                <span
                  className={`font-head text-[10px] uppercase tracking-wider hidden sm:inline ${
                    i === step ? "text-volt-300" : "text-lead-300"
                  }`}
                >
                  {label}
                </span>

                {i < STEPS.length - 1 && (
                  <span
                    className={`w-4 sm:w-6 h-px ${
                      i < step ? "bg-volt-400" : "bg-lead-500"
                    }`}
                  />
                )}
              </li>
            ))}
          </ol>

          {/* Step 0 — Contato */}
          {step === 0 && (
            <div className="space-y-4 animate-[fadeIn_0.3s_ease]">
              <Field label="Nome Completo" icon={<User className="w-4 h-4" />}>
                <input
                  className="input-cyber"
                  placeholder="Seu nome"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                />
              </Field>

              <Field label="WhatsApp" icon={<Send className="w-4 h-4" />}>
                <input
                  className="input-cyber"
                  placeholder="(00) 00000-0000"
                  inputMode="tel"
                  value={form.whatsapp}
                  onChange={(e) => update("whatsapp", e.target.value)}
                />
              </Field>

              <Field
                label="@ do Instagram"
                icon={<span className="text-volt-400 font-bold">@</span>}
              >
                <input
                  className="input-cyber"
                  placeholder="seu.instagram"
                  value={form.instagram}
                  onChange={(e) =>
                    update("instagram", e.target.value.replace(/^@/, ""))
                  }
                />
              </Field>
            </div>
          )}

          {/* Step 1 — Estilo */}
          {step === 1 && (
            <div className="animate-[fadeIn_0.3s_ease]">
              <p className="font-head text-sm text-zinc-400 mb-3 uppercase tracking-wider">
                Selecione o estilo da tattoo
              </p>

              <div className="grid grid-cols-2 gap-3">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update("style", s)}
                    className={`relative px-4 py-5 text-left font-head font-semibold uppercase tracking-wide text-sm border transition-all ${
                      form.style === s
                        ? "bg-volt-400/15 border-volt-400 text-volt-200"
                        : "bg-ink-800/60 border-lead-500 text-zinc-300 hover:border-volt-400/50"
                    }`}
                    style={{
                      clipPath:
                        "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
                    }}
                  >
                    <span className="text-volt-400 mr-1">[</span>
                    {s}
                    <span className="text-volt-400 ml-1">]</span>

                    {form.style === s && (
                      <Check className="absolute top-2 right-2 w-4 h-4 text-volt-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2 — Corpo & Tamanho */}
          {step === 2 && (
            <div className="space-y-5 animate-[fadeIn_0.3s_ease]">
              <div>
                <p className="font-head text-sm text-zinc-400 mb-3 uppercase tracking-wider">
                  Local do corpo
                </p>

                <div className="flex flex-wrap gap-2">
                  {BODY_PARTS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => update("bodyPart", b)}
                      className={`px-3.5 py-2 font-head font-semibold text-xs uppercase tracking-wider border transition-colors ${
                        form.bodyPart === b
                          ? "bg-volt-400 text-ink-950 border-volt-400"
                          : "bg-ink-800/60 text-zinc-300 border-lead-500 hover:border-volt-400/50"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-head text-sm text-zinc-400 mb-3 uppercase tracking-wider">
                  Tamanho aproximado
                </p>

                <div className="grid sm:grid-cols-3 gap-3">
                  {SIZES.map((sz) => (
                    <button
                      key={sz.label}
                      type="button"
                      onClick={() => update("size", sz.value)}
                      className={`px-4 py-4 text-left border transition-colors ${
                        form.size === sz.value
                          ? "bg-volt-400/15 border-volt-400 text-volt-200"
                          : "bg-ink-800/60 border-lead-500 text-zinc-300 hover:border-volt-400/50"
                      }`}
                      style={{
                        clipPath:
                          "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
                      }}
                    >
                      <span className="block font-head font-bold text-sm uppercase">
                        {sz.label}
                      </span>
                      <span className="block text-xs text-zinc-400 mt-0.5">
                        {sz.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3 — Referência */}
          {step === 3 && (
            <div className="space-y-4 animate-[fadeIn_0.3s_ease]">
              <Field
                label="Referência / Mensagem"
                icon={<MessageSquare className="w-4 h-4" />}
              >
                <textarea
                  className="input-cyber min-h-[110px] resize-none"
                  placeholder="Descreva sua ideia ou envie referências para o projeto."
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                />
              </Field>

              <div>
                <p className="font-head text-sm text-zinc-400 mb-2 uppercase tracking-wider">
                  Anexar imagem de referência
                </p>

                <label className="flex items-center gap-3 px-4 py-4 bg-ink-800/60 border border-dashed border-lead-500 hover:border-volt-400/50 cursor-pointer transition-colors">
                  <ImagePlus className="w-5 h-5 text-volt-400" />

                  <span className="font-head text-sm text-zinc-300">
                    {fileName ?? "Toque para escolher um arquivo"}
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFileName(f.name);
                    }}
                  />

                  {fileName && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setFileName(null);
                      }}
                      className="ml-auto text-lead-300 hover:text-cyber-error"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </label>

                <p className="mt-1.5 text-[11px] text-lead-300 font-body">
                  {" "}
                  * A imagem será identificada na solicitação. Ao abrir o
                  WhatsApp, anexe também o arquivo no chat para enviar a
                  referência.{" "}
                </p>
              </div>
            </div>
          )}

          {/* Step 4 — Resumo */}
          {step === 4 && (
            <div className="animate-[fadeIn_0.3s_ease]">
              <p className="font-head text-sm text-zinc-400 mb-3 uppercase tracking-wider">
                Resumo do pedido
              </p>

              <dl className="divide-y divide-lead-700 border border-lead-600">
                <Row label="Nome" value={form.name} />
                <Row label="WhatsApp" value={form.whatsapp} />
                <Row label="Instagram" value={form.instagram || "—"} />
                <Row label="Estilo" value={form.style} />
                <Row label="Local" value={form.bodyPart} />
                <Row label="Tamanho" value={form.size} />
                <Row label="Mensagem" value={form.message || "—"} />

                {fileName && <Row label="Arquivo" value={fileName} />}
              </dl>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-volt w-full mt-6 animate-glow-pulse"
              >
                Finalizar no WhatsApp <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {/* Nav buttons */}
          {step < STEPS.length - 1 && (
            <div className="flex items-center justify-between mt-8">
              <button
                type="button"
                onClick={back}
                disabled={step === 0}
                className="btn-ghost !py-2.5 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar
              </button>

              <button
                type="button"
                onClick={next}
                disabled={!canNext()}
                className="btn-volt disabled:opacity-40 disabled:pointer-events-none"
              >
                Próximo <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === STEPS.length - 1 && (
            <div className="mt-4">
              <button
                type="button"
                onClick={back}
                className="btn-ghost !py-2.5"
              >
                <ChevronLeft className="w-4 h-4" /> Editar
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }`}</style>
    </section>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-center gap-2 font-head text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
        <span className="text-volt-400">{icon}</span>
        {label}
      </span>
      {children}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 px-4 py-3">
      <dt className="font-head text-xs uppercase tracking-wider text-lead-300 shrink-0">
        {label}
      </dt>
      <dd className="font-body text-sm text-zinc-100 text-right break-words">
        {value}
      </dd>
    </div>
  );
}
