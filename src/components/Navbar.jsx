import React from 'react'
import { FaGithub, FaInstagram, FaLinkedin} from 'react-icons/fa'
import { FaSquareXTwitter } from "react-icons/fa6";
import logo from '../assets/jmlogo1.jpg'
const Navbar = () => {
  return (
    <nav className='flex items-center justify-between py-6'>
      <div className='flex flex-shrink-0 items-center'>
        <a href="/" aria-label='Home'>
        <img src={logo} className='mx-2' width={70} height={52} alt='Logo'/>
        </a>
      </div>
      <div className='m-8 flex items-center justify-center gap-4 text-2xl'>
      <a href="https://www.linkedin.com/in/jeevan-mushini-83a421292" target='_blank' rel='noopener norefererr' aria-label='LinkedIn'>
      <FaLinkedin />
      </a>
       <a href="https://github.com/jeevanmushini" target='_blank' rel='noopener norefererr' aria-label='GitHub'>
      <FaGithub />
      </a>
       <a href="https://www.instagram.com/mr_gaming__blood?igsh=NmQ4cWI0ZTFhaHFz" target='_blank' rel='noopener norefererr' aria-label='Instagram'>
      <FaInstagram />
      </a>
       <a href="https://twitter.com/jeevanmushini" target='_blank' rel='noopener norefererr' aria-label='Twitter'>
      <FaSquareXTwitter />
      </a>
      </div>
    </nav>
  )
}

export default Navbar