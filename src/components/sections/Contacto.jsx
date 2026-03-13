import ContactForm from "../forms/ContactForm";

export default function Contacto() {
    return (
        <div className="fondo">
            <div style={{ textAlign: 'center' }}>
                <p className="sombreado">
                    Si te sirvió o al menos no se rompió toda la página hacemelo saber
                    llenando las cositas de abajo, copate no cuesta nada
                </p>

                <ContactForm />
            </div>
        </div>
    );
}
