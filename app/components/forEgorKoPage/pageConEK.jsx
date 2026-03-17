import { useState } from 'react'
import FloatingImage from './FloatingImage';
import CornerSphere from "./Sphere";
import { useGLTF } from '@react-three/drei';

// import "./egorKoStyle.css"

// const BASE = import.meta.env.BASE_URL;
const BASE = import.meta.env.BASE_URL + 'img/egorKostenko2/';


const ITEMS = [
  { id: 1, 
    image: `${BASE}pngs/bi_o.png`, 
    model: `${BASE}glbs/hammrt.glb`, 
    text: 'бывают люди чья траектория напоминает не прямую линию а маршрут с развилками остановками и поворотами Егор Костенко один из таких сегодня он работает с анимацией и графикой преподает в вузе монтирует и делает заставки для культурных проектов а когда-то учился на строительном факультете в иркутске по инерции как сам говорит «очень помогло что у меня не было изначального горящего желания делать дизайн я просто делал это спасает от разочарований нет завышенных ожиданий есть только процесс» после второго курса Егор понял что стройка не его путь и уехал в москву вечернее отделение бнд стало началом нового витка  не сразу анимационного но уже графического параллельно с учебой он работал дизайнером а потом увидел как двигается изображение', 
    x: 85, 
    y: 169 
  },
  { id: 2, 
    image: `${BASE}pngs/m_b.png`, 
    model: `${BASE}glbs/galsees.glb`, 
    text: 'моушн оказался в точке пересечения его интересов визуальной выразительности композиции структуры через диплом и преподавателя он попадает в студию где работает сначала дизайнером затем по сути арт-директором сегодня студия осталась но уже как один из элементов его рабочей системы главное фриланс и преподавание работает он преимущественно один иногда собирает команду под задачу клиенты приходят по сарафанному радио случайных заказов почти нет всё на опыте связях и репутации фриланс по его словам не только про гибкость но и про постоянное внутреннее движение преподавание он воспринимает не как обязательство а как способ разговора с теми кто только начинает в этом есть и отдача и обновление «на парах студенты задают вопросы на которые я сам не могу сразу ответить это честно и в этом рост» ', 
    x: 1008, 
    y: 265 
  },
  { id: 3, 
    image: `${BASE}pngs/arrow_p.png`, 
    text: 'ты всё время должен быть на связи с собой что ты хочешь делать что у тебя получается на что уходит время иначе утонешь', 
    x: 1150, 
    y: 920, 
    panelImage: `${BASE}pngs/arrow2_p.png`
  },
  { id: 4, 
    image: `${BASE}pngs/pi_g.png`, 
    model: `${BASE}glbs/sun.glb`, 
    text: 'при этом по словам Егора главные вызовы не профессиональные дома растет маленький ребенок и именно он чаще всего превращает монтаж в испытание «когда рендер идёт под крик из-под стола ты заново понимаешь смысл тайм-менеджмента» Сегодня Егор живёт в режиме где график выстраивает сам а ритм диктует не только работа но и жизнь он не гонится за масштабами не строит бренд он работает  внимательно глубоко и с интересом', 
    x: 268, 
    y: 900 
  },
];

export default function EgKoPageCon() {
  const [openId, setOpenId] = useState(null);

  // Preload GLTFs
  ITEMS.forEach(item => useGLTF.preload(item.model));

  return (
    <div className="relative w-full h-full">
      {/* <img className="header" src={`${BASE}pngs/header.svg`} /> */}
      
      <CornerSphere />

      <div>hi</div>

      <div className="relative">
        <img className="w-full aspect-auto object-cover object-center" src={`${BASE}pngs/egor2.png`} />
        <div className="absolute -top-1 md:top-0 right-5 w-[16vw] md:w-[18vw] flex flex-col text-esc-pink text-[10px] md:text-[15px] xl:text-[18px]">
            <div className='whitespace-nowrap'>егор костенко</div>
            <div className='w-full flex flex-wrap'>
                <div className='whitespace-nowrap mr-[5px]'>движение</div>
                <div className='whitespace-nowrap'>— это свобода</div>
            </div>
        </div>
      </div>

      <div 
        // style={{ position: 'relative', minHeight: '100vh' }}
      >
        {ITEMS.map(item => (
          <FloatingImage
            key={item.id}
            item={item}
            open={openId === item.id}
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
          />
        ))}
      </div>
    </div>
  );
}