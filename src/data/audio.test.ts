import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync } from "node:fs";
import { NARRATION_FILES } from "./audio";
import { TUTORIAL, PHASE1 } from "./phase1";
import { PHASE2 } from "./phase2";

const DIR = "public/audio/mara";

describe("narração da Mara", () => {
  test("69 identificadores apontam para 54 MP3 distintos", () => {
    expect(Object.keys(NARRATION_FILES).length).toBe(69);
    expect(new Set(Object.values(NARRATION_FILES)).size).toBe(54);
  });

  test("todo arquivo mapeado existe e não há MP3 sobrando", () => {
    for (const f of Object.values(NARRATION_FILES)) expect(existsSync(`${DIR}/${f}`)).toBe(true);
    expect(readdirSync(DIR).filter((f) => f.endsWith(".mp3")).length).toBe(54);
  });

  test("reutilizações obrigatórias", () => {
    const m = NARRATION_FILES as Record<string, string>;
    for (const k of ["tutorial.ask.erro1", "d1.ask.erro1", "d2.ask.erro2", "d3.ask.erro1", "s6.ask.erro2", "s7.ask.erro2"])
      expect(m[k]).toBe("mara-tutorial-ask-erro1.mp3");
    for (const k of ["d4.ask.erro1", "d5.count.instrucao", "d5.ask.erro1"]) expect(m[k]).toBe("mara-d4-ask-erro1.mp3");
    for (const k of ["s7.ask", "s8.ask", "reflexao.1.mara"]) expect(m[k]).toBe("mara-s7-ask.mp3");
    expect(m["reflexao.0.retry"]).toBe("mara-reflexao-0-mara.mp3");
  });

  test("toda fala de desafio tem uma chave própria mapeada", () => {
    const m = NARRATION_FILES as Record<string, string>;
    for (const c of [TUTORIAL, ...PHASE1, ...PHASE2]) {
      const keys: string[] = [`${c.id}.acerto`];
      if (c.observe.mara) keys.push(`${c.id}.observe`);
      if (c.ask.mara) keys.push(`${c.id}.ask`);
      if (c.numbers?.mara) keys.push(`${c.id}.numeros`);
      c.hints.forEach((_, i) => keys.push(`${c.id}.ask.erro${i + 1}`));
      if (c.countStep) {
        keys.push(`${c.id}.count.instrucao`, `${c.id}.count.acerto`);
        c.countStep.retries?.forEach((_, i) => keys.push(`${c.id}.count.erro${i + 1}`));
      }
      for (const k of keys) expect(m[k], k).toBeDefined();
    }
  });
});
