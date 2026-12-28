import * as React from "react";

interface EmailTemplateProps {
  Nom: string;
  prenom: string;
  email: string;
  telephone: string;
  sujet: string;
  message: string;
}

export function EmailTemplate({
  Nom,
  prenom,
  email,
  telephone,
  sujet,
  message,
}: EmailTemplateProps) {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f4",
        padding: "24px",
        color: "#1f2937",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          overflow: "hidden",
          border: "1px solid #e5e7eb",
        }}
      >
        <div style={{ backgroundColor: "#9BB098", padding: "20px 24px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "20px",
              color: "#ffffff",
              fontWeight: "bold",
            }}
          >
            R&apos;Coiff — Nouveau message
          </h1>
        </div>

        <div style={{ padding: "24px", fontSize: "15px", lineHeight: "1.6" }}>
          <p style={{ marginTop: 0 }}>
            Vous avez reçu un nouveau message depuis le formulaire de contact du
            site.
          </p>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid #e5e7eb",
              margin: "20px 0",
            }}
          />

          <p style={{ margin: "6px 0" }}>
            <strong>Nom :</strong> {Nom}
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Prénom :</strong> {prenom}
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Email :</strong>{" "}
            <a href={`mailto:${email}`} style={{ color: "#4b5563" }}>
              {email}
            </a>
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Téléphone :</strong>{" "}
            <a href={`tel:${telephone}`} style={{ color: "#4b5563" }}>
              {telephone}
            </a>
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Sujet :</strong> {sujet}
          </p>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid #e5e7eb",
              margin: "20px 0",
            }}
          />

          <p style={{ margin: "0 0 8px 0" }}>
            <strong>Message :</strong>
          </p>
          <p
            style={{
              margin: 0,
              whiteSpace: "pre-wrap",
              backgroundColor: "#f9fafb",
              padding: "14px",
              borderRadius: "6px",
              border: "1px solid #e5e7eb",
            }}
          >
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}