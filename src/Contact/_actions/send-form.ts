"use server";

export async function sendForm(data: FormData) {
  const name = data.get("nom")?.toString();
  const prenom = data.get("prenom")?.toString();
  const email = data.get("email")?.toString();
  const telephone = data.get("telephone")?.toString();
  const sujet = data.get("sujet")?.toString();
  const message = data.get("message")?.toString();
}