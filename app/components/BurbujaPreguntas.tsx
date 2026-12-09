"use client";

import React, { useEffect, useState } from "react";

type Props = {
  preguntas: string[];
  onAbrir: () => void;
  onPregunta: (indice: number, texto: string) => void;
  onEscribir: () => void;
  retrasoMs?: number;
};

const ORO = "#c9a96e";
const ORO_SUAVE = "#e3c98d";
const NAVY = "#0a1628";
const CREMA = "#f5f0e8";

export default function BurbujaPreguntas({ preguntas, onAbrir, onPregunta, onEscribir, retrasoMs = 0 }: Props) {
  const [visible, setVisible] = useState(retrasoMs === 0);
  const [abierta, setAbierta] = useState(false);
  const [etiqueta, setEtiqueta] = useState(true);
  const [punto, setPunto] = useState(true);

  useEffect(() => {
    if (retrasoMs <= 0) return;
    const t1 = setTimeout(() => setVisible(true), retrasoMs);
    return () => clearTimeout(t1);
  }, [retrasoMs]);

  useEffect(() => {
    if (!visible) return;
    const t2 = setTimeout(() => setEtiqueta(false), 6000);
    return () => clearTimeout(t2);
  }, [visible]);

  if (!visible) return null;

  const alternar = () => {
    setEtiqueta(false);
    setPunto(false);
    setAbierta((a) => {
      if (!a) onAbrir();
      return !a;
    });
  };

  return (
    <>
      {abierta && (
        <div
          onClick={() => setAbierta(false)}
          style={{ position: "fixed", inset: 0, zIndex: 40, background: "transparent" }}
          aria-hidden="true"
        />
      )}
      <div
        style={{
          position: "fixed", right: "14px", bottom: "16px", zIndex: 50,
          display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px",
          maxWidth: "calc(100vw - 28px)", animation: "burbujaEntra 0.5s ease both",
        }}
      >
        {abierta && (
          <div
            style={{
              width: "264px", maxWidth: "100%", background: "rgba(10,22,40,0.97)",
              border: "1px solid rgba(201,169,110,0.55)", borderRadius: "18px 18px 4px 18px",
              padding: "11px 11px 10px", boxShadow: "0 14px 34px rgba(0,0,0,0.6)",
              animation: "burbujaEntra 0.35s ease both",
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "10px" }}>
              <div style={{ flex: 1, fontFamily: "Georgia, serif", fontSize: "14px", lineHeight: 1.35, color: CREMA }}>
                ¿Tienes alguna duda sobre tu evento?
                <small style={{ display: "block", fontFamily: "sans-serif", fontSize: "11.5px", color: "rgba(245,240,232,0.55)", marginTop: "3px" }}>
                  Toca una pregunta y te respondo al instante.
                </small>
              </div>
              <button
                onClick={() => setAbierta(false)}
                aria-label="Cerrar sugerencias"
                style={{ flex: "0 0 auto", width: "26px", height: "26px", borderRadius: "50%", border: "1px solid rgba(245,240,232,0.2)", background: "transparent", cursor: "pointer", color: "rgba(245,240,232,0.7)", fontSize: "15px", lineHeight: 1 }}
              >
                ×
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              {preguntas.map((p, i) => (
                <button
                  key={p}
                  onClick={() => { setAbierta(false); onPregunta(i, p); }}
                  style={{ border: "1px solid rgba(201,169,110,0.5)", background: "rgba(201,169,110,0.08)", color: ORO_SUAVE, borderRadius: "999px", padding: "9px 13px", fontSize: "13.5px", textAlign: "left", cursor: "pointer", lineHeight: 1.25, fontFamily: "sans-serif" }}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => { setAbierta(false); onEscribir(); }}
                style={{ border: "1px dashed rgba(201,169,110,0.5)", background: "transparent", color: "rgba(245,240,232,0.75)", borderRadius: "999px", padding: "9px 13px", fontSize: "13.5px", textAlign: "left", cursor: "pointer", fontStyle: "italic", fontFamily: "sans-serif" }}
              >
                ✎ Escribir mi pregunta…
              </button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              background: "rgba(10,22,40,0.95)", border: "1px solid rgba(201,169,110,0.5)", color: ORO_SUAVE,
              fontSize: "13px", fontFamily: "sans-serif", padding: "7px 12px", borderRadius: "999px",
              boxShadow: "0 6px 16px rgba(0,0,0,0.5)", whiteSpace: "nowrap",
              opacity: etiqueta && !abierta ? 1 : 0, transform: etiqueta && !abierta ? "none" : "translateY(6px)",
              transition: "opacity 0.6s, transform 0.6s", pointerEvents: "none",
            }}
          >
            ¿Dudas? Pregúntame
          </span>
          <button
            onClick={alternar}
            aria-label="Abrir preguntas sugeridas"
            style={{
              width: "56px", height: "56px", borderRadius: "50%", border: "1px solid rgba(245,240,232,0.5)", cursor: "pointer",
              background: "linear-gradient(150deg, #e3c98d, #a67c3d)", color: NAVY, display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 0 4px rgba(201,169,110,0.14), 0 8px 18px rgba(0,0,0,0.5)", position: "relative", padding: 0,
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12a8 8 0 01-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1121 12z" />
              <path d="M9.2 10.6h5.6M9.2 13.6h3.4" />
            </svg>
            {punto && (
              <span style={{ position: "absolute", top: "-2px", right: "-2px", width: "16px", height: "16px", borderRadius: "50%", background: "#4ade80", border: `2px solid ${NAVY}`, animation: "burbujaPulso 1.8s ease-in-out infinite" }} />
            )}
          </button>
        </div>
      </div>
      <style>{`@keyframes burbujaEntra{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}} @keyframes burbujaPulso{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}`}</style>
    </>
  );
}