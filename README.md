# Mohamed Dhouib Portfolio

This is a static HTML, CSS, and JavaScript portfolio. `index.html` is the Coming Soon page; `index2.html` is the full portfolio. Preview either with a local static server or host the project on a static website host. EmailJS sends a notification when a visitor submits the CV request; no server is hosted by this project.

Put the CV PDF at the project root as `cv.pdf`. After EmailJS accepts the notification, the page displays the PDF in a centered modal. The email is passed to EmailJS and is not saved by this page. The PDF is public and can also be opened directly by anyone who knows its URL.

## EmailJS setup

1. Create an EmailJS account and connect the `info@mohameddhouib.online` mailbox as the sending email service. Use it as the sender address if your provider allows it.
2. Create a template with `mohameddhouib741@gmail.com` fixed as the recipient, and include `{{visitor_email}}` in the email body (and as Reply-To if desired).
3. Copy the service ID, template ID, and public key into `cv-access.js`, replacing the `YOUR_EMAILJS_...` placeholders.
4. Restrict the public key to your website's domain in EmailJS settings. Never put an SMTP password or private key in browser code.

EmailJS is a third-party service that sends the notification. A static page cannot send SMTP mail on its own. The client-side form gate is not secure: visitors can access the public PDF directly without submitting an email.
