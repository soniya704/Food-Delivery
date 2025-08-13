import React from 'react';
import {assets} from '../../assets/assets';
import './AppDownload.css'

export const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
        <h2>For Better Experience Download <br/>Tomato App</h2>
        <div className="app-download-platforms">
            <img src={assets.playstore} alt="" />
            <img src={assets.appstore} alt="" />
        </div>

    </div>
  )
}
