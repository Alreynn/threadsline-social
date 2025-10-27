import { useState } from 'react'
import profile from './assets/1761006060828.jpg'
import vertical from './assets/vertical.jpg'
import horizontal from './assets/horizontal.jpg'
import './App.css'

const Header = () => {
    return (
        <header className="sticky top-0 flex justify-between bg-zinc-900 text-white p-3 px-4 items-center">
            <button>=</button>
            <h1 className="text-2xl font-bold">Threadsline</h1>
            <button>🔍</button>
        </header>
    )
}
const Sidebar = () => {
    return (
        <aside className="fixed bg-gray-600 h-full p-3 px-5">
            <p>Seventeen</p>
        </aside>
    )
}
const CreatePost = () => {
    return (
        <div className="fixed top-0 z-50 bg-zinc-900 h-full w-full">
            <header className="flex items-center p-4 px-5 gap-5 border-b-[1px] border-neutral-800">
                <button onClick={() => {setCreatePost(!isWantCreate)}} className="font-medium text-xl">×</button>
                <h1 className="font-bold text-lg">New line</h1>
            </header>
            <div className="flex w-full text-left gap-2 p-2 border-b-[1px] border-neutral-800">
                <img src={profile} className="bg-cover size-[42px] rounded-full" />
                <div className="flex flex-col justify-center">
                    <p className="font-bold text-[14px]">apabilaterkadangmomentketika</p>
                    <span className="text-[12px] text-gray-500">What's new?</span>
                </div>
            </div>
        </div>
    )
}

const App = () => {
    const [isWantCreate, setCreatePost] = useState(false);
    const [isWantSearching, setSearch] = useState(false);
    return (
        <>
            {isWantCreate ? <CreatePost /> : ''}
            <Header />
            
            <body className="bg-neutral-900 text-white">
                <button onClick={() => {setCreatePost(!isWantCreate)}} className="flex w-full text-left gap-2 p-2 border-b-[1px] border-neutral-800">
                    <img src={profile} className="bg-cover size-[42px] rounded-full" />
                    <div className="flex flex-col justify-center">
                        <p className="font-bold text-[14px]">apabilaterkadangmomentketika</p>
                        <span className="text-[12px] text-gray-500">What's new?</span>
                    </div>
                </button>
                
                <button className="flex w-full text-left gap-2 p-2 py-3 pr-5 border-b-[1px] border-neutral-800">
                    <img src={profile} className="object-cover size-[42px] rounded-full" />
                    <div className="flex flex-col justify-center">
                        <p className="font-bold text-[14px]">apabilaterkadangmomentketika</p>
                        <span className="text-[14px] mb-1">Watermelon sugar apple queen crispy chicken treats sandwich halloween sugar</span>
                        <img src={vertical} className="object-cover rounded-xl mb-2 max-h-96 sm:max-w-lg" />
                        <div className="flex gap-10 text-neutral-300">
                            <button>L</button>
                            <button>C</button>
                            <button>R</button>
                            <button>S</button>
                        </div>
                    </div>
                </button>
            </body>
        </>
    )
}

export default App
