import { useCallback, useEffect, useRef } from "react";
import { narrationUrl } from "@/data/audio";

export interface SpeakCallbacks {
  onStart?: () => void;
  /** chamado ao terminar a reprodução ou em caso de erro */
  onEnd?: () => void;
}

/**
 * Narração das falas de Mara — exclusivamente pelos MP3 gravados.
 * - Nunca inicia sozinha: só toca depois de um clique da criança.
 * - Um áudio por vez; clicar de novo reinicia do começo.
 * - Trocar de tela/fala (screenKey) interrompe o áudio anterior.
 */
export function useNarration(screenKey: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    const a = audioRef.current;
    if (a) {
      a.onended = null;
      a.onerror = null;
      a.onplaying = null;
      a.pause();
      a.removeAttribute("src");
      a.load();
      audioRef.current = null;
    }
  }, []);

  useEffect(() => {
    stop();
    return stop;
  }, [screenKey, stop]);

  const speak = useCallback(
    (_text: string, id?: string, cb?: SpeakCallbacks) => {
      stop();
      const url = narrationUrl(id);
      if (!url) {
        console.error(`[narração] Sem áudio mapeado para o identificador "${id ?? "(vazio)"}".`);
        cb?.onEnd?.();
        return;
      }
      const audio = new Audio(url);
      audio.preload = "auto";
      audioRef.current = audio;
      const fail = (reason: unknown) => {
        if (audioRef.current !== audio) return;
        console.error(`[narração] Falha ao reproduzir "${id}" (${url}).`, reason);
        audioRef.current = null;
        cb?.onEnd?.();
      };
      audio.onplaying = () => cb?.onStart?.();
      audio.onended = () => {
        if (audioRef.current !== audio) return;
        audioRef.current = null;
        cb?.onEnd?.();
      };
      audio.onerror = () => fail(audio.error);
      void audio.play().catch(fail);
    },
    [stop],
  );

  return { speak, stop };
}
