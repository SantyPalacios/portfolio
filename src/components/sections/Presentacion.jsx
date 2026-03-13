import { motion } from "framer-motion";

export default function Presentacion() {
    return (
        <section className="fondo min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-4xl">

        {/* Nombre + rol */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="sombreado text-5xl md:text-6xl font-bold tracking-tight text-primary"
        >
          Santiago Palacios
          <br />
          <span className="block mt-3 text-lg md:text-xl font-medium text-textMuted">
            Developer Trainee (React & Node.js) · Estudiante de Nutrición
          </span>
        </motion.h1>

        {/* Línea decorativa */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "140px" }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="h-[2px] bg-primary mx-auto mt-6"
        />

        {/* Subtítulo */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="sombreado mt-8 text-xl md:text-2xl text-textMain"
        >
          Desarrollo aplicaciones web modernas con React y backend en Node/Express
        </motion.h2>

        {/* Texto largo */}
        <motion.h4
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="sombreado mt-6 mx-auto text-base md:text-lg text-textMuted leading-relaxed"
          style={{ maxWidth: "70%" }}
        >
          Quise hacer este curso porque en la secundaria tuve un poco de
          programación y porque me fue mal al principio no le di bola, pero al
          estar todo el día en la PC me llamó la atención y además tengo amigos y
          conocidos que se dedican a esto
        </motion.h4>

      </div>
    </section>
    );
}
