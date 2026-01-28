import Calendar from "../components/Calendar"
import EstadoAnimo from "../components/EstadoAnimo"
import HabitsList from "../components/HabitsList"

const Today = () => {

    const fechaActual = new Date()

    const fechaFormateada = fechaActual.toLocaleDateString('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })

    const nombreUsuario = "Angie"

    const habitosHoy = [
        { id: 1, nombre: "Agua", completado: true },
        { id: 2, nombre: "Ejercicio", completado: false },
        { id: 3, nombre: "Leer", completado: false },
    ]

    return (
        <div className="p-6  pb-24 bg-[#FBFAF8]">
            <div className="max-w-xl mx-auto space-y-8">

                <header className="space-y-2">
                    <h1 className="text-3xl font-semibold text-[#393946]">
                        Registro de Hoy
                    </h1>
                    <p className="text-sm text-slate-600 capitalize">
                        {fechaFormateada}
                    </p>
                </header>

                <div className=" bg-[#FBFAF8] rounded-3xl p-4 shadow-sm">
                    <p className="text-lg text-[#393946]">
                        Hola, {nombreUsuario}! 👋
                    </p>

                    <p className="text-sm text-slate-600">
                        Tienes {habitosHoy.length} habitos para hoy
                    </p>
                </div>
                <Calendar />
                <EstadoAnimo />
                <h2 className="font-semibold text-lg">Tus hábitos de hoy</h2>

                <HabitsList/>

                <button className="bg-[#DAD2EB] flex items-center justify-center gap-5 p-5 rounded-xl w-full">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-file-text-shield"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M13 3v4a.997 .997 0 0 0 1 1h4" /><path d="M11 21h-5a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v3.5" /><path d="M8 9h1" /><path d="M8 12.994l3 0" /><path d="M8 16.997l2 0" /><path d="M21 15.994c0 4 -2.5 6 -3.5 6s-3.5 -2 -3.5 -6c1 0 2.5 -.5 3.5 -1.5c1 1 2.5 1.5 3.5 1.5" /></svg>
                    <span className="font-semibold text-lg text-slate-700">Guardar Día</span>
                </button>
            </div>
        </div>
    )
}

export default Today