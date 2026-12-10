// Formspree form ID: the last part of https://formspree.io/f/xxxxxxx
const FORM_ID = "xzegdkby";

export async function sendForm(data) {
  if (!FORM_ID) throw new Error("Formspree form ID is not set");
  const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Formspree responded with ${res.status}`);
}
