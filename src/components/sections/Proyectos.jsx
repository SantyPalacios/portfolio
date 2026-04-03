
export default function Proyectos() {
    return (
        <div className="min-h-screen py-20 bg-black text-white px-6">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold mb-10 text-center text-primary-content">Mis Proyectos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder for projects */}
                    <div className="card bg-gray-900 shadow-xl border border-gray-800">
                        <div className="card-body">
                            <h3 className="card-title text-white">Proyecto Nutrición</h3>
                            <p className="text-gray-400">Aplicación completa de gestión nutricional.</p>
                            <div className="card-actions justify-end mt-4">
                                <a href="http://nutricalculos.vercel.app" className="btn btn-primary btn-sm" target="_blank">Ver App</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
