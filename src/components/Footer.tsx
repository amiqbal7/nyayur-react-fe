import React from 'react'
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <div className='bg-[#F7F5F0] flex justify-center '>
         <footer className="bg-[#1a2e1a] text-white/60 py-12 mb-12 max-w-7xl rounded-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-1 mb-4">
                <img src={logo} className='w-16' />
                <span className="font-display font-bold text-xl text-white">Freshvegetables</span>
              </div>
              <p className="text-sm leading-relaxed">
                Connecting farmers and families through fresh, organic produce.
              </p>
            </div>
            {[
              { title: "Shop", links: ["All Vegetables", "Seasonal Produce", "Bundles", "Gift Boxes"] },
              { title: "Company", links: ["About Us", "Our Farmers", "Sustainability", "Careers"] },
              { title: "Support", links: ["FAQ", "Delivery Info", "Contact Us", "Returns"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <h4 className="text-white font-semibold mb-4">{title}</h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="hover:text-white transition-colors text-sm">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 Freshvegetables. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>

  )
}

export default Footer
