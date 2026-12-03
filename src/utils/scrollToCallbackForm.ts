// Smooth scroll to the callback form (id="rueckruf" in CallbackForm)
// and put the cursor into its first field.
// Returns false if there is no form on this page.
export function scrollToCallbackForm(): boolean {
  const form = document.getElementById("rueckruf");
  if (!form) return false;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  form.querySelector("input")?.focus({ preventScroll: true });
  return true;
}
