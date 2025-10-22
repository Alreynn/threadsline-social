import { useState } from 'react'
import profile from './assets/1761006060828.jpg';
import './App.css'

const App = () => {
    return (
        <>
            <header className="flex justify-between bg-slate-500 text-white p-3 px-4 items-center">
                <button>=</button>
                <button className="text-2xl font-bold">Threads</button>
                <button>^</button>
            </header>
            <body className="bg-gray-400 text-white">
                <div className="flex gap-2 p-3 px-4">
                    <img src={profile} className="bg-cover w-[48px] rounded-full"></img>
                    <div className="flex flex-col">
                        <p className="font-bold">apabilaterkadangmomentketika</p>
                        <span>What's new?</span>
                    </div>
                </div>
            </body>
        </>
    )
}

export default App
