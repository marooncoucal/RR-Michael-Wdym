// 'use client'

import { useState } from "react"
import { useLocation } from "react-router"
import { Link} from "react-router"

export default function TopMenu(){
    const pathname = useLocation()
    const [isOpen, setIsOpen] = useState(false)

    const menuItems = [
        { label: 'Успех или провал', href: '/uspex_ili_proval' },
        { label: 'Диалоги поколений', href: '/dialogi_pokolenij' },
        { label: 'Нераскрытые таланты', href: '/neraskrytye_talanty' },
        { label: 'Жизнь после диплома', href: '/zhizn_posle_diploma' },
        // { label: 'О нас', href: '#' },
    ]
    return (
        <nav className="fixed inset-0 z-10000 bg-black text-white h-[5rem] flex flex-col items-center px-[20px]">
            <div className="w-full h-full flex items-center justify-between">
                <Link to="/"> 
                    <img
                        src={"/img/utilityImgs/logo.svg"}
                        alt="Logo"
                        className="w-[80px] h-[35px] lg:w-[125px] lg:h-[48px] transition-all"
                    />
                </Link>
                <div className="hidden lg:block"><MenuContainer menuItems={menuItems} pathname={pathname}/></div>
                <button onClick={() => setIsOpen(!isOpen)} className={`block lg:hidden transition-all duration-600 ease-in-out ${isOpen ? 'rotate-135' : 'rotate-0'}`}>
                        <img src={"/img/utilityImgs/burger.svg"} alt="menu button" width={24} height={24} />
                </button>
            </div>
            {isOpen &&
                <div className="block lg:hidden absolute inset-0 top-[4.9rem] h-min w-full px-[20px] pb-[20px] bg-black">
                    <MenuContainer menuItems={menuItems} pathname={pathname}/>
                </div>
            }
        </nav>
    )
}

function MenuContainer({menuItems, pathname, ...props}){
    return(
        <div className="h-full flex flex-col lg:flex-row items-end lg:items-center gap-[20px]" style={{...props}}>
            {menuItems.map(({ label, href }, index) => {
                const isActive = pathname.pathname === href
                return (
                    <Link to={href} key={index}>
                        <MenuItem label={label} isActive={isActive}/>
                    </Link>
                )
            })}
        </div>
    )
}

function MenuItem({label, isActive}){
    return(
        <div className={`cursor-pointer relative transition-colors duration-300 font-yf-hyper font-light text-base whitespace-nowrap uppercase 
            ${isActive ? 'text-esc-pink underline underline-offset-6' : 'text-white hover:text-esc-pink'}`}
        >
            {label}
        </div>
    )
}