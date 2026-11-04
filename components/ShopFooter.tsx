import Image from 'next/image'
import type { ReactNode } from 'react'
import InternalLink from './InternalLink'

export default function ShopFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="shop-footer" id="footer">
      <div className="shop-footer-grid shop-container">
        <div className="footer-about">
          <InternalLink href="/"><Image src="/images/logo2.svg" alt="Jewlfy" width={150} height={70} /></InternalLink>
          <p>Heirloom-quality jewelry crafted with intention. Each gem tells a story, each setting is a promise.</p>
          <h3>Join Us</h3>
          <div className="footer-social">
            <InternalLink href="/#instagram" aria-label="Facebook">f</InternalLink><InternalLink href="/#instagram" aria-label="LinkedIn">in</InternalLink><InternalLink href="/#instagram" aria-label="Instagram">◎</InternalLink>
          </div>
        </div>
        <div>
          <h3>Discover</h3>
          <InternalLink href="/shop">New Arrivals</InternalLink><InternalLink href="/shop">Bestsellers</InternalLink><InternalLink href="/shop">Engagement Rings</InternalLink><InternalLink href="/shop">Necklaces &amp; Pendants</InternalLink><InternalLink href="/shop">Earrings</InternalLink><InternalLink href="/shop">Gift Cards</InternalLink>
        </div>
        <div>
          <h3>About</h3>
          <InternalLink href="/#story">About Us</InternalLink><a href="#footer">FAQ</a><a href="#footer">Our Producers</a><a href="#footer">Store Location</a><a href="#footer">Terms &amp; Conditions</a><a href="#footer">Privacy Policy</a>
        </div>
        <div>
          <h3>Contact Us</h3>
          <p><b>Address:</b> 2525 Jefferson Street<br />Portsmouth, VA 66707</p>
          <p><b>Phone:</b> <a href="tel:+15554548899">+1 555 454 8899</a></p>
          <p><b>Email:</b> <a href="mailto:info@jewlfy.com">info@jewlfy.com</a></p>
          <p><b>Opening:</b> Mon - Sat 9:00 AM - 8:00 PM</p>
        </div>
      </div>
      {children}
      <div className="shop-footer-bottom">
        <div className="shop-container">
          <span>© 2026 Jewlfy. All rights reserved by <a href="#footer">Laralink</a></span>
          <Image src="/images/shop/payment_logo.png" alt="Accepted payment methods" width={310} height={45} />
        </div>
      </div>
    </footer>
  )
}
