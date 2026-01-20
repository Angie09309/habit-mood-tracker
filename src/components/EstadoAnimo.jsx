import { useState } from 'react'

const EstadoAnimo = () => {

    const [animo, setAnimo] = useState()

    const Estados = [
        { id: "Genial", emoji: "😄", texto: "Genial", color: "bg-[#D4EDDE]", border: "border-[#a0ebbe]" },
        { id: "Normal", emoji: "😐", texto: "Normal", color: "bg-[#F2ECD9]", border: "border-[#f2e3ae]" },
        { id: "Mal", emoji: "😞", texto: "Mal", color: "bg-[#F0DBE2]", border: "border-[#ebaec2]" }
    ]

    return (
        < div className='bg-white rounded-3xl p-4 border border-slate-100 w-full mx-auto mt-8 ' >
            <h1 className='mb-1 text-slate-700'>¿Cómo te sientes hoy?</h1>
            <div className='flex justify-center gap-6 p-4'>
                {Estados.map((estado) => (
                    <button
                        className={`${estado.color} 
                        flex flex-col rounded-3xl p-3 w-20 h-20 text-sm 
                        opacity-70 text-slate-500 hover:opacity-100 
                        transition-all duration-200
                        outline-none focus:outline-none focus:ring-0
                           ${animo === estado.id ? `${estado.border} opacity-100 scale-110 border-2 ` : "scale-100 opacity-60 hover:scale-105 "} `}
                        key={estado.id}
                        onClick={() => setAnimo(estado.id)}>
                        <span className="text-3xl">{estado.emoji} </span>
                        <span>{estado.texto}</span>
                    </button>
                ))}
            </div>
        </div >
    )
}

export default EstadoAnimo