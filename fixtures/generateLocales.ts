var fs = require('fs');
// let dir = "./en";

const sidebar = ``;
const modals = `{
  "LOGIN": "Log in",
  "invalid-login-data": "Invalid login data",
  "error": "Error",
  "connection-error": "Could not connect to the server",
  "phone": "Phone number",
  "password": "Password",
  "repeat-password": "Repeat password",
  "register-password-helper": "A password should have at least 8 Latin characters and one capital letter",
  "register-password-not-same": "Passwords are not the same",
  "request-sms": "Request SMS",
  "confirm": "Confirm",
  "welcome": "Welcome",
  "REGISTRATION": "Sign up",
  "REGISTRATION-FOLLOWUP": "Personal details",
  "name": "Name",
  "second-name": "Second name",
  "email": "Email",
  "social-media-link": "Social media link",
  "country": "Country",
  "region": "Region",
  "city": "City",
  "remember-me": "Remember me",
  "log-in": "Log in",
  "forgot-your-password": "Forgot your password",
  "not-registered": "New to IQManager",
  "already-registered": "Already signed up",
  "register": "Sign up",
  "RESET_PASSWORD": "Reset password",
  "REQUEST": "Request"
}`;
const header = `{
  "main-link": "Home",
  "categories-link": "Categories",
  "search": "Search",
  "error-without-status": "An error occurred on the server",
  "login": "Login",
  "title": "Home | IQ Manager",
  "description": "English selected"
}
`;
const footer = `{
  "about-us": "About us",
  "about-project": "Our Project",
  "our-partners": "Our Partners",
  "our-clients": "Our Clients",
  "contacts": "Contacts",
  "bank-details": "Bank Details",
  "our-events": "Our Events",
  "posters": "Posters",
  "privacy-policy": "Privacy Policy",
  "for-clients": "For clients",
  "for-partners": "For partners",
  "client-instruction": "Client Instruction",
  "client-contract-template": "Client Contract Template",
  "payment-process": "Payment Process",
  "partner-instruction": "Partner Instruction",
  "social-media": "Social Media",
  "accepted-payment-methods": "Accept Payments With",
  "downloads": "Download",
  "supplier-portal": "A Member of the Russian Supplier Portal"
}
`;
const common = `{
  "h1": "A simple example",
  "change-locale": "Change locale",
  "to-second-page": "To second page",
  "error-with-status": "A {{statusCode}} error occurred on server",
  "error-without-status": "An error occurred on the server",
  "title": "Home | IQ Manager",
  "description": "Current locale is English"
}
`;

// EXCEPT RUSSIAN AND ENGLISH - THESE ARE PREDEFINED
const locales = [
  'ar',
  'az',
  'be',
  'bg',
  'da',
  'de',
  'el',
  'et',
  'fi',
  'fr',
  'ga',
  'hr',
  'hu',
  'hy',
  'it',
  'ja',
  'kk',
  'ky',
  'lv',
  'mo',
  'mt',
  'nl',
  'pl',
  'pt',
  'ro',
  'sc',
  'sk',
  'sl',
  'sv',
  'tg',
  'th',
  'tk',
  'uk',
  'uz',
  'zh',
];
const sections = { sidebar, modals, header, footer, common };

for (const [key, value] of Object.entries(sections)) {
  console.log(`${key}: ${value}`);
}
for (let i = 0; i < locales.length; i++) {
  const dir = `./${locales[i]}`;
  fs.mkdirSync(dir);
  fs.opendir(dir, (err, curDir) => {
    for (const [key, value] of Object.entries(sections)) {
      // console.log(`${key}: ${value}`);
      fs.writeFile(`${dir}/${key}.json`, value, (err) => {
        console.log(err);
      });
    }
  });
}

export {};
