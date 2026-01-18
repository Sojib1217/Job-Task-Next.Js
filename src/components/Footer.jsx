import Link from "next/link";
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaSquareXTwitter } from "react-icons/fa6";
export default function Footer() {
  return (
    <footer className="footer bg-black text-white p-10 mt-10">
     <div className='flex flex-col md:flex-row justify-around gap-8'>
       <nav className='md:w-1/4'>
       <div className='flex items-center gap-4'>
       <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-3xl">📱</span>

          </div>
          <div>
            <h3 className="font-bold text-lg">Mobile Shop</h3>
         <p className="text-gray-400 text-sm">
  Mobile Shop brings you the latest smartphones from top brands with the best prices and fast delivery.
  Shop with confidence, enjoy exclusive deals, and get genuine products with warranty support.
</p>
          </div>
        </div>
        
       </div>
        
      </nav>
      <nav className='flex flex-col space-y-3'>
        <h6 className="footer-title">Services</h6>
           <a className="link link-hover">Mobiles Service</a>
        <a className="link link-hover">Customer Support</a>
      </nav>
      <nav className='flex flex-col space-y-3'>
        <h6 className="footer-title">Company</h6>
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
     
      </nav>
      <nav className='flex flex-col space-y-3'>
        <h6 className="footer-title">Social</h6>
        <div className="grid grid-flow-col gap-4 mt-2">
          <FaInstagram className='text-3xl'/>
          
          <FaFacebook className='text-3xl' />
          <FaSquareXTwitter  className='text-3xl'/>
        </div>
      </nav>
     </div>
     <div className="text-gray-400 text-sm text-center mt-10">
          © {new Date().getFullYear()} Mobile Shop. All rights reserved.
        </div>
    </footer>
  );
}
