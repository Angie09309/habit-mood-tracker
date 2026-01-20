import { useState } from "react"

const Calendar = () => {

    const [vistaMes, setVistaMes] = useState(true)

    const esHoy = (dia, tipo) => {
        const hoy = new Date()

        return (
            dia === hoy.getDate() &&
            tipo === "actual" &&
            month === hoy.getMonth() &&
            year === hoy.getFullYear()
        )
    }


    const diasDeLaSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

    const year = 2026
    const month = 0 // Enero

    const totalDiasMes = new Date(year, month + 1, 0).getDate()

    const primerDia = new Date(year, month, 1).getDay()
    const diasVaciosInicio = primerDia === 0 ? 6 : primerDia - 1

    const totalDiasMesAnterior = new Date(year, month, 0).getDate()

    const diasMesAnterior = Array.from(
        { length: diasVaciosInicio },
        (_, i) => ({
            dia: totalDiasMesAnterior - diasVaciosInicio + i + 1,
            tipo: "anterior"
        })
    )

    const diasMesActual = Array.from(
        { length: totalDiasMes },
        (_, i) => {
            const estados = ["completo", "medio", "fallo", null]

            return {
                dia: i + 1,
                tipo: "actual",
                estado: estados[Math.floor(Math.random() * estados.length)]
            }

        }
    )

    const totalCeldas = diasMesAnterior.length + diasMesActual.length

    const diasMesSiguiente = Array.from(
        { length: 35 - totalCeldas },
        (_, i) => ({
            dia: i + 1,
            tipo: "siguiente"
        })
    )

    const diasCalendario = [
        ...diasMesAnterior,
        ...diasMesActual,
        ...diasMesSiguiente
    ]

    // const diasAMostrar = vistaMes ? diasCalendario : diasCalendario.slice(Math.floor( / 7))

    const index = diasCalendario.findIndex(d => esHoy(d.dia, d.tipo))
  

    return (
        <div className='bg-white rounded-3xl p-6 shadow-sm border border-slate-100 w-full mx-auto'>

            <header className="flex items-center justify-between mb-8">

                <button className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-xl transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6l6 6" /></svg>
                </button>

                <button onClick={() => setVistaMes(!vistaMes)}>
                    <div className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50 rounded-full cursor-pointer transition-colors">
                        <span className="text-[#393946] font-bold text-lg">Enero 2026</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" className="text-slate-400"><path d="M6 9l6 6l6-6" /></svg>
                    </div>
                </button>

                <button className="p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-xl transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6l-6 6" /></svg>
                </button>
            </header>

            <div className='grid grid-cols-7 mb-4'>
                {diasDeLaSemana.map((dia) => (
                    <span key={dia} className="text-center text-sm font-medium text-slate-400">
                        {dia}
                    </span>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
                {diasCalendario.map((item, index) => (
                    <div
                        key={index}
                        className={`
                h-10 flex items-center justify-center rounded-lg text-sm
                ${item.tipo !== "actual"
                                ? "text-slate-400"
                                : item.estado === "completo"
                                    ? "bg-green-100 text-green-700 font-medium"
                                    : item.estado === "medio"
                                        ? "bg-blue-100 text-blue-700 font-medium"
                                        : item.estado === "fallo"
                                            ? "bg-pink-100 text-pink-700 font-medium"
                                            : "text-[#393946] font-medium"
                            }
            `}
                    >
                        {item.dia}
                    </div>
                ))}
            </div>


        </div>
    )
}

export default Calendar