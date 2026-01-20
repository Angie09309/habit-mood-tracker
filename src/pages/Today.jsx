import Calendar from "../components/Calendar"
import EstadoAnimo from "../components/EstadoAnimo"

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
        <div className="p-6 min-h-screen bg-[#FBFAF8]">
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
            </div>
        </div>
    )
}

export default Today