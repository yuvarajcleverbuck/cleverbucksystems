// Where the form server lives when the website is published somewhere other than the server itself
// (for example on Google AI Studio, with the Express server behind ngrok or on a cloud host).
// Leave empty if the server serves the website itself. VITE_API_URL, if set at build time, wins.
export const FORM_SERVER_URL: string = 'https://hammock-rover-stabilize.ngrok-free.dev';
