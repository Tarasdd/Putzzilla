// Sends form requests to our serverless function /api/send-request.
// No secrets here: the Telegram token lives on the server only.

export type AppointmentRequest = {
  type: "appointment";
  date: string;
  time: string;
  message: string;
  name: string;
  phone: string;
  email: string;
  vip: boolean;
  privacy: boolean;
};

export type CallbackRequest = {
  type: "callback";
  phone: string;
  time: string;
  name?: string;
  /** URL of the page the form was sent from, e.g. /augsburg/fensterreinigung */
  page?: string;
};

export async function sendRequest(data: AppointmentRequest | CallbackRequest): Promise<void> {
  const response = await fetch("/api/send-request", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
}
