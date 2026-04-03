import Presentacion from '../components/sections/Presentacion';
import Proyectos from '../components/sections/Proyectos';
import AboutMe from '../components/sections/aboutme';

export default function Home() {
    return (
        <div className="pt-16">
            <section id="inicio">
                <Presentacion />
            </section>
            <section id="sobre-mi">
                <AboutMe />
            </section>
            <section id="proyectos">
                <Proyectos />
            </section>
        </div>
    );
}
