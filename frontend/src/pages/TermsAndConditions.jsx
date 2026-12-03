
import ReactMarkdown from "react-markdown";

import termsContent from "../content/terms-and-conditions.md?raw";

import "./TermsAndConditions.css";

const sections = termsContent
  .split(/\n---\s*\n/)
  .map((section) => section.trim())
  .filter(Boolean);

function TermsAndConditions() {
  return (
    <main className="terms-page">
      <div className="terms-container">

        {/* Encabezado */}
        <header className="terms-header">
          <span className="terms-eyebrow">
            BUNNYJOYCR
          </span>

          <h1>Términos y Condiciones</h1>

          <p>
            En BunnyJoyCR queremos ofrecerte una experiencia
            de compra clara, agradable y transparente. Nuestro
            compromiso es brindarte información sobre nuestros
            productos, facilitar tus compras y establecer
            condiciones que permitan una relación de confianza
            entre nuestra tienda y nuestros clientes.
          </p>

          <p>
            Los siguientes Términos y Condiciones regulan
            las consultas, reservaciones, compras, pagos,
            envíos y demás operaciones comerciales realizadas
            a través de los canales oficiales de BunnyJoyCR.
          </p>

          <p>
            Al realizar una compra, el cliente podrá consultar
            estas condiciones y conocer los procedimientos
            aplicables a su pedido.
          </p>

          <div className="terms-updated">
            Última actualización: 2 de diciembre de 2026
          </div>
        </header>

        {/* Mensaje de bienvenida */}
        <section className="terms-intro">
          <div className="terms-intro-icon">
            🐰
          </div>

          <div>
            <h2>¡Gracias por elegir BunnyJoyCR!</h2>

            <p>
              Agradecemos tu confianza y preferencia.
              Te invitamos a conocer las siguientes
              condiciones para que tu experiencia de
              compra sea siempre la mejor.
            </p>
          </div>
        </section>

        {/* Contenido Markdown */}
        <div className="terms-sections">
          {sections.map((section, index) => (
            <section
              className="terms-section"
              key={index}
              id={`terms-section-${index + 1}`}
            >
              <div className="terms-section-content">
                <ReactMarkdown>
                  {section}
                </ReactMarkdown>
              </div>
            </section>
          ))}
        </div>

        {/* Mensaje de cierre */}
        <section className="terms-footer-message">
          <span>💗</span>

          <h2>¡Gracias por elegir BunnyJoyCR!</h2>

          <p>
            Agradecemos tu confianza y preferencia.
            Nuestro compromiso es ofrecerte productos,
            atención y una experiencia de compra basada
            en la transparencia, la responsabilidad
            y la confianza.
          </p>

          <strong>
            BunnyJoyCR · Hecho con cariño
          </strong>
        </section>

      </div>
    </main>
  );
}

export default TermsAndConditions;
