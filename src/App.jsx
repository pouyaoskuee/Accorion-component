import './App.css'
import {Fragment, useState} from "react";
import {ChevronDownIcon} from "@heroicons/react/24/outline";

function App() {

    const data =[
        {
            id: 1,
            title: 'Accordion one',
            text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium delectus dolore earum enim fugiat laudantium minima molestias officia quo repellendus rerum, sit vel velit vero voluptatem? Fuga itaque numquam rem.'
        },
        {
            id: 2,
            title: 'Accordion two',
            text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium delectus dolore earum enim fugiat laudantium minima molestias officia quo repellendus rerum, sit vel velit vero voluptatem? Fuga itaque numquam rem.'
        },
        {
            id: 3,
            title: 'Accordion three',
            text: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium delectus dolore earum enim fugiat laudantium minima molestias officia quo repellendus rerum, sit vel velit vero voluptatem? Fuga itaque numquam rem.'
        },
    ]

    const [open ,setopen]  = useState(1);


  return (
    <div className="container">
        <div className={'Accordion'}>
            {data.map((item,) => (
                <AccordionCart item={item} key={item.id} setopen={setopen} open={open}>
                    {item.text}
                </AccordionCart>
            ))}
            <AccordionCart item={''} id={4} title={'static'} setopen={setopen} open={open} >
                <div>
                    <p>this is a test</p>
                    <p>i am black board</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem, unde. Lorem ipsum dolor sit amet, consectetur adipisicing elit. A corporis debitis excepturi impedit natus neque numquam omnis quae reiciendis repudiandae.</p>
                </div>
            </AccordionCart>
        </div>
    </div>
  )
}

export default App
function AccordionCart({title , item , open , setopen , children}) {

    const isopen = item.id === open;


   return <div className={'Accordion__cart'}>
        <div className={`Accordion__heder Accordion--${item.id}`} onClick={() => {open===item.id?setopen(null):setopen(item.id)} }>
            <h3>{item.title || title}</h3>
            <ChevronDownIcon
                className={`Accordion__heder--chevron ${isopen ? 'chevron--rotate' : ''}`}
            //     style={{
            //     width:20,
            //     height:20,
            //     rotate: isopen ? '180deg ': '0deg',
            //     transition: 'all 0.5s'
            // }}
            />
        </div>

        <div className={`Accordion__body ${isopen ? 'Accordion--open': ''}`} >
            <div>{children}</div>
        </div>
    </div>
}