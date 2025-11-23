import React from "react";
import "./Ayuda.css";

const Ayuda = () => {
  const faqs = [
    {
      question: "¿Cómo crear un usuario?",
      answer: "Ve a la sección de Usuarios y presiona 'Crear Usuario'. Rellena los datos y asigna un rol."
    },
    {
      question: "¿Cómo actualizar mi perfil?",
      answer: "Accede a 'Perfil', cambia tus datos y guarda los cambios. No puedes cambiar tu rol."
    },
    {
      question: "¿Cómo ver los reportes?",
      answer: "Solo los admins pueden acceder a 'Reportes'. Haz clic en la sección correspondiente."
    },
    {
      question: "¿Cómo configurar el sistema?",
      answer: "En 'Configuración' puedes cambiar parámetros del sistema, consultar tutoriales y documentación."
    }
  ];

  return (
    <section className="ayuda-section">
      <h2>Centro de Ayuda</h2>
      <p>Encuentra respuestas rápidas a preguntas frecuentes y guías de uso.</p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <h3 className="faq-question">{faq.question}</h3>
            <p className="faq-answer">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="contacto">
        <h3>¿Necesitas más ayuda?</h3>
        <p>Puedes contactarnos vía email: <a href="mailto:soporte@tuapp.com">soporte@tuapp.com</a></p>
      </div>
    </section>
  );
};

export default Ayuda;
