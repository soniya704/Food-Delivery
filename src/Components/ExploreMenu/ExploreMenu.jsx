import React from 'react';
import './ExploreMenu.css';
import menu_1 from '../../assets/menu1.webp';
import menu_2 from '../../assets/menu2.webp';
import menu_3 from '../../assets/menu3.webp';
import menu_4 from '../../assets/menu4.webp';
import menu_5 from '../../assets/menu5.webp';
import menu_6 from '../../assets/menu6.jpg';
import menu_7 from '../../assets/menu7.jpg';
import menu_8 from '../../assets/menu8.webp';


export const ExploreMenu = ({category, setCategory}) => {

    const menu_list = [
        {
            menu_name: 'Salad',
            menu_image: menu_1
        },
        {
            menu_name: 'Rolls',
            menu_image: menu_2
        },
        {
            menu_name: 'Deserts',
            menu_image: menu_3
        },
        {
            menu_name: 'Sandwich',
            menu_image: menu_4
        },
        {
            menu_name: 'Cake',
            menu_image: menu_5
        },
        {
            menu_name: 'Pure veg',
            menu_image: menu_6
        },
         {
            menu_name: 'Pasta',
            menu_image: menu_7
        },
         {
            menu_name: 'Noodles',
            menu_image: menu_8
        },
    ]
    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Explore our menu</h1>
            <p className='explore-menu-text'>
                Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience and delicious meal at a time.
            </p>
            <div className="explore-menu-list">
                {menu_list.map((item, index) => {
                    return (
                        <div onClick={()=>setCategory(prev=>prev===item.menu_name ? 'All' : item.menu_name)}
                         key={index} className="explore-menu-list-item">
                            <img className={category===item.menu_name ? 'active' : ''}
                            src={item.menu_image} alt='' />
                            <p>{item.menu_name}</p>

                        </div>
                    )
                })}
            </div>
            <hr/>
        </div>
    )
}
