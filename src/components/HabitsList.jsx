import { useState } from 'react'

const HabitsList = () => {

    const [habitos, setHabitos] = useState([
        { id: "Agua", nombre: "Agua", completo: false, emoji: "💧", color: "bg-[#E6F2F2]" },
        { id: "Leer", nombre: "Leer", completo: false, emoji: "📚", color: "bg-[#f9fcd9]" },
        { id: "Meditar", nombre: "Meditar", completo: false, emoji: "🧘🏼‍♀️", color: "bg-[#f3f0fa]" },
        { id: "Dormir", nombre: "Dormir Temprano", completo: false, emoji: "😴", color: "bg-[#faedf6]" },
        { id: "Estuadiar", nombre: "Estudiar", completo: false, emoji: "✍🏻", color: "bg-[#F3EDE8]" },
        { id: "Ejercicio", nombre: "Ejercicio", completo: false, emoji: "🏃🏻‍♀️", color: "bg-[#d5eddf]" },
    ])

    const resp = (id) => {
        const nuevoHabito = habitos.map(hooby => hooby.id === id ? { ...hooby, completo: !hooby.completo } : hooby)
        setHabitos(nuevoHabito)
    }

    const verdadero = habitos.filter(verdad => verdad.completo === true)
    const completosHabitos = verdadero.length
    const totalHabitos = habitos.length
    const barra = totalHabitos === 0 ? 0 : (completosHabitos / totalHabitos) * 100

    return (
        <div className='w-full space-y-6'>
            <div className='bg-white p-4 border rounded-2xl shadow-sm"'>
                <div className='flex justify-between items-center mb-2'>
                    <h2 className='text-sm text-slate-600 '>Progreso del día</h2>
                    <h3 className='text-sm text-slate-600 '>{completosHabitos} de {totalHabitos} hábitos</h3>
                </div>

                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#D4C9E8] transition-all duration-300"
                        style={{ width: `${barra}%` }}
                    />
                </div>
            </div>

            <div className="space-y-3">
                {habitos.map((estado) => (
                    <button
                        key={estado.id}
                        onClick={() => resp(estado.id)}
                        className={` w-full flex justify-between items-center p-5 rounded-xl border bg-white transition-all duration-200 hover:shadow-md ${estado.completo ? "border-[#A3DCBA]" : "border-slate-200"} `}
                    >
                        <div className="flex items-center gap-4">
                            <span className={`text-2xl p-2 rounded-full ${estado.color} `} >{estado.emoji}</span>
                            <span className={`text-base font-medium ${estado.completo
                                ? " text-slate-400" 
                                : "text-slate-700"
                                }`}
                            >{estado.nombre}</span>
                        </div>

                        {estado.completo ?
                            (< svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="icon icon-tabler icons-tabler-filled icon-tabler-circle-check text-[#A3DCBA] "><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-1.293 5.953a1 1 0 0 0 -1.32 -.083l-.094 .083l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.403 1.403l.083 .094l2 2l.094 .083a1 1 0 0 0 1.226 0l.094 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z" /></svg>
                            ) :
                            (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-circle text-gray-200"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /></svg>)}
                    </button>
                ))
                }
            </div>
        </div >

    )
}

export default HabitsList
