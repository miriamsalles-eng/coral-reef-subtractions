/**
 * Mapa de narração das falas de Mara (gravações definitivas em MP3).
 * Cada ocorrência de fala tem sua própria chave; chaves diferentes podem
 * reutilizar o mesmo arquivo quando a locução é idêntica.
 * Fonte: planilha "Mapa Lovable" (69 chaves, 54 arquivos).
 */
export const NARRATION_FILES = {
  "intro.apresentacao": "mara-intro-apresentacao.mp3",
  "tutorial.observe": "mara-tutorial-observe.mp3",
  "tutorial.ask.erro1": "mara-tutorial-ask-erro1.mp3",
  "tutorial.ask.erro2": "mara-tutorial-ask-erro2.mp3",
  "tutorial.acerto": "mara-tutorial-acerto.mp3",
  "tutorial.numeros": "mara-tutorial-numeros.mp3",
  "d1.count.instrucao": "mara-d1-count-instrucao.mp3",
  "d1.count.acerto": "mara-d1-count-acerto.mp3",
  "d1.count.erro1": "mara-d1-count-erro1.mp3",
  "d1.count.erro2": "mara-d1-count-erro2.mp3",
  "d1.observe": "mara-d1-observe.mp3",
  "d1.ask.erro1": "mara-tutorial-ask-erro1.mp3",
  "d1.ask.erro2": "mara-d1-ask-erro2.mp3",
  "d1.acerto": "mara-d1-acerto.mp3",
  "d1.numeros": "mara-d1-numeros.mp3",
  "d2.observe": "mara-d2-observe.mp3",
  "d2.ask.erro1": "mara-d2-ask-erro1.mp3",
  "d2.ask.erro2": "mara-tutorial-ask-erro1.mp3",
  "d2.acerto": "mara-d1-acerto.mp3",
  "d2.numeros": "mara-d2-numeros.mp3",
  "d3.observe": "mara-d3-observe.mp3",
  "d3.ask.erro1": "mara-tutorial-ask-erro1.mp3",
  "d3.ask.erro2": "mara-d3-ask-erro2.mp3",
  "d3.acerto": "mara-d3-acerto.mp3",
  "d3.numeros": "mara-d3-numeros.mp3",
  "d4.count.instrucao": "mara-d4-count-instrucao.mp3",
  "d4.count.acerto": "mara-d4-count-acerto.mp3",
  "d4.count.erro1": "mara-d4-count-erro1.mp3",
  "d4.count.erro2": "mara-d4-count-erro2.mp3",
  "d4.observe": "mara-d4-observe.mp3",
  "d4.ask.erro1": "mara-d4-ask-erro1.mp3",
  "d4.ask.erro2": "mara-d4-ask-erro2.mp3",
  "d4.acerto": "mara-d4-acerto.mp3",
  "d4.numeros": "mara-d4-numeros.mp3",
  "d5.count.instrucao": "mara-d4-ask-erro1.mp3",
  "d5.count.acerto": "mara-d5-count-acerto.mp3",
  "d5.count.erro1": "mara-d4-count-erro1.mp3",
  "d5.count.erro2": "mara-d5-count-erro2.mp3",
  "d5.observe": "mara-d4-observe.mp3",
  "d5.ask.erro1": "mara-d4-ask-erro1.mp3",
  "d5.ask.erro2": "mara-d5-ask-erro2.mp3",
  "d5.acerto": "mara-d5-acerto.mp3",
  "d5.numeros": "mara-d5-numeros.mp3",
  "transicao": "mara-transicao.mp3",
  "s6.observe": "mara-s6-observe.mp3",
  "s6.ask": "mara-s6-ask.mp3",
  "s6.ask.erro1": "mara-d2-ask-erro1.mp3",
  "s6.ask.erro2": "mara-tutorial-ask-erro1.mp3",
  "s6.acerto": "mara-s6-acerto.mp3",
  "s6.numeros": "mara-s6-numeros.mp3",
  "s7.observe": "mara-s7-observe.mp3",
  "s7.ask": "mara-s7-ask.mp3",
  "s7.ask.erro1": "mara-d2-ask-erro1.mp3",
  "s7.ask.erro2": "mara-tutorial-ask-erro1.mp3",
  "s7.acerto": "mara-s7-acerto.mp3",
  "s8.observe": "mara-s8-observe.mp3",
  "s8.ask": "mara-s7-ask.mp3",
  "s8.ask.erro1": "mara-s8-ask-erro1.mp3",
  "s8.ask.erro2": "mara-s8-ask-erro2.mp3",
  "s8.acerto": "mara-s8-acerto.mp3",
  "sintese.0": "mara-sintese-0.mp3",
  "sintese.1": "mara-sintese-1.mp3",
  "reflexao.0.mara": "mara-reflexao-0-mara.mp3",
  "reflexao.0.retry": "mara-reflexao-0-mara.mp3",
  "reflexao.0.success": "mara-reflexao-0-success.mp3",
  "reflexao.1.mara": "mara-s7-ask.mp3",
  "reflexao.1.retry": "mara-reflexao-1-retry.mp3",
  "reflexao.1.success": "mara-reflexao-1-success.mp3",
  "final": "mara-final.mp3",
} as const satisfies Record<string, string>;

export type NarrationKey = keyof typeof NARRATION_FILES;

export const AUDIO_BASE = "/audio/mara/";

export function narrationUrl(id?: string): string | null {
  if (!id) return null;
  const file = (NARRATION_FILES as Record<string, string>)[id];
  return file ? `${AUDIO_BASE}${file}` : null;
}
