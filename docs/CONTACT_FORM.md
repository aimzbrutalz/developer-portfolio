# Contact Form Configuration

The starter portfolio intentionally uses an email link (`mailto:`), so there is no fake form or unconfigured backend.

If you want a browser-based contact form, choose a provider such as Formspree:

1. Create an account with the provider.
2. Create a form and obtain its public form endpoint.
3. Add a form component to the React application using the provider's documented endpoint and required fields.
4. Validate name, email and message on the client for usability.
5. Show success and failure states based on the actual HTTP response.
6. Test submissions before publishing.

Do not place private API keys, SMTP credentials, or other secrets in React code. Anything shipped to the browser or committed to a public repository is public. For stronger control, use a server-side backend or serverless function and keep secrets in that hosting platform's environment settings.
