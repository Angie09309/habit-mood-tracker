import { Link } from "react-router-dom"

const BottomMenu = () => {
    return (
        <div className='fixed bottom-0 left-0 w-full bg-white border-t'>
            <div className="max-w-xl mx-auto flex justify-around py-3">
                <Link to="/" className="flex flex-col items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="flex items-center justify-center text-slate-500 icon icon-tabler icons-tabler-outline icon-tabler-device-ipad-horizontal-check"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M11 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v7" /><path d="M15 19l2 2l4 -4" /><path d="M9 17h2.5" /></svg>
                    <span className="text-xs flex justify-center items-center text-slate-500">Hoy</span>
                </Link>

                <Link to="/calendar" className="flex flex-col items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex items-center justify-center text-slate-500 icon icon-tabler icons-tabler-outline icon-tabler-calendar-week"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /><path d="M16 3v4" /><path d="M8 3v4" /><path d="M4 11h16" /><path d="M7 14h.013" /><path d="M10.01 14h.005" /><path d="M13.01 14h.005" /><path d="M16.015 14h.005" /><path d="M13.015 17h.005" /><path d="M7.01 17h.005" /><path d="M10.01 17h.005" /></svg>
                    <span className="text-xs flex justify-center items-center text-slate-500">Calendario</span>
                </Link>

                <Link to="/create-habit" className="flex flex-col items-center gap-1 -mt-6" >
                    <div className="bg-[#D4C9E8] p-5 rounded-2xl shadow-md">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 5l0 14" /><path d="M5 12l14 0" /></svg>
                    </div>
                </Link>

                <Link to="/analysis" className="flex flex-col items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex items-center justify-center text-slate-500 icon icon-tabler icons-tabler-outline icon-tabler-chart-scatter"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 3v18h18" /><path d="M8 15.015v.015" /><path d="M16 16.015v.015" /><path d="M8 7.03v.015" /><path d="M12 11.03v.015" /><path d="M19 11.03v.015" /></svg>
                    <span className="text-xs flex justify-center items-center text-slate-500">Analisis</span>
                </Link>

                <Link to="/profile" className="flex flex-col items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex items-center justify-center text-slate-500 icon icon-tabler icons-tabler-outline icon-tabler-user"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" /><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /></svg>
                    <span className="text-xs flex justify-center items-center text-slate-500">Perfil</span>
                </Link>
            </div>
        </div >
    )
}

export default BottomMenu