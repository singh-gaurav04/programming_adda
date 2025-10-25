

export const EMAILJS_CONFIG = {
  // Your EmailJS Service ID - Set in .env.local as NEXT_PUBLIC_EMAILJS_SERVICE_ID
  SERVICE_ID: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
  
  // Your EmailJS Template ID - Set in .env.local as NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
  TEMPLATE_ID: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
  
  // Your EmailJS Public Key - Set in .env.local as NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  PUBLIC_KEY: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "",
  
  // Your email address where messages will be sent
  TO_EMAIL: process.env.NEXT_PUBLIC_EMAILJS_TO_EMAIL || "programmingadda91025@gmail.com"
};



// Template parameters that will be sent to EmailJS
export const getTemplateParams = (formData: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) => ({
  from_name: formData.name,
  from_email: formData.email,
  subject: formData.subject,
  message: formData.message,
  to_email: EMAILJS_CONFIG.TO_EMAIL,
});
