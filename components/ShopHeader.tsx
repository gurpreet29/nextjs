import Image from 'next/image'
import { useEffect, useState, type FormEvent } from 'react'
import InternalLink from './InternalLink'

type ShopHeaderProps = {
  cartCount: number
  wishlistCount: number
  onSearch: (query: string) => void
  activePage?: 'home' | 'shop'
}

const navItems = [
  { label: 'Home', href: '/', links: ['Luxury Jewelry', 'Diamond Store', 'Handmade Jewelry', 'Bridal Jewelry', 'Watch Store', 'Minimal Jewelry'] },
  { label: 'Shop', href: '/shop', links: ['List Categories', 'Standard List', 'Left Sidebar', 'Right Sidebar', 'Shop Banner', 'Shop Wide List', 'Infinite Scrolling', 'List View', 'Two Columns', 'Three Columns', 'Four Columns', 'Five Columns', 'Six Columns', 'My Account', 'Cart', 'Checkout', 'Wishlist', 'Order Tracking'] },
  { label: 'Products', href: '/#featured', links: ['Product Default', 'Group Products', 'Vertical Thumbnail', 'Horizontal Thumbnail', 'Thumbnail Gallery', 'Sticky Details', 'Video Thumbnail'] },
  { label: 'Pages', href: '/#story', links: ['About Us', 'Our Team', 'FAQ', 'Login', 'Register', 'Password Reset', 'Order State', 'Store Location', 'Privacy Policy', 'Terms & Conditions', 'Coming Soon', 'Error 404'] },
  { label: 'Blog', href: '/#journal', links: ['Blog Grid', 'Blog List', 'Blog Left Sidebar', 'Blog Right Sidebar', 'Blog Modern', 'Blog Details'] },
]

const promoMessages = [
  ['Save 15% and get a free delivery purchases above $200!', 'Shop Now!'],
  ['Free returns within 30 days on every order.', 'Learn More!'],
  ['New arrivals just landed — explore the collection.', 'Discover Now!'],
]

const homeNavigationLinks: Record<string, string> = {
  Home: '#home',
  Shop: '/shop',
  Products: '#featured',
  Pages: '#story',
  Blog: '#journal',
}

export default function ShopHeader({
  cartCount,
  wishlistCount,
  onSearch,
  activePage = 'shop',
}: ShopHeaderProps) {
  const [promoIndex, setPromoIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromoIndex((current) => (current + 1) % promoMessages.length)
    }, 4500)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(searchInput)
    setSearchOpen(false)
  }

  const isHomePage = activePage === 'home'
  const sectionHref = (section: string) => isHomePage ? `#${section}` : `/#${section}`
  const navigationHref = (label: string, href: string) => (
    isHomePage ? homeNavigationLinks[label] || href : href
  )

  return (
    <>
      <div className="shop-topbar">
        <div className="topbar-inner">
          <div className="topbar-social">
            <InternalLink href={sectionHref('instagram')} aria-label="Facebook">f</InternalLink>
            <InternalLink href={sectionHref('instagram')} aria-label="LinkedIn">in</InternalLink>
            <InternalLink href={sectionHref('instagram')} aria-label="Instagram">◎</InternalLink>
          </div>
          <div className="topbar-promo" aria-live="polite">
            <span className="promo-current">{promoMessages[promoIndex][0]}</span>
            <a href={sectionHref(isHomePage ? 'featured' : 'products')}>{promoMessages[promoIndex][1]}</a>
          </div>
          <div className="topbar-links">
            <a href="#footer">♧ Order Tracking</a>
            <a href="#footer">⌖ Store Location</a>
            <button type="button">English <span>⌄</span></button>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </button>
          <InternalLink href="/" className="brand" aria-label="Jewlfy home">
            <Image src="/images/logo.svg" alt="Jewlfy" width={150} height={isHomePage ? 42 : 80} />
          </InternalLink>
          <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <div className={`nav-item${openMenu === item.label ? ' open' : ''}`} key={item.label}>
                <InternalLink
                  className={item.label.toLowerCase() === activePage ? 'active' : undefined}
                  href={navigationHref(item.label, item.href)}
                  onClick={() => {
                    setMenuOpen(false)
                    setOpenMenu(null)
                  }}
                >
                  {item.label}
                </InternalLink>
                <button
                  className="submenu-toggle"
                  type="button"
                  aria-label={`Open ${item.label} menu`}
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu((current) => current === item.label ? null : item.label)}
                >
                  ⌄
                </button>
                <div className="nav-dropdown">
                  {item.label === 'Shop' ? (
                    <>
                      <div className="menu-group">
                        <strong>Shop Types</strong>
                        {item.links.slice(0, 7).map((link) => <InternalLink href="/shop#products" key={link}>{link}</InternalLink>)}
                      </div>
                      <div className="menu-group">
                        <strong>Shop Layouts</strong>
                        {item.links.slice(7, 13).map((link) => <InternalLink href="/shop#products" key={link}>{link}</InternalLink>)}
                      </div>
                      <div className="menu-group">
                        <strong>Shop Pages</strong>
                        {item.links.slice(13).map((link) => <InternalLink href="/shop#products" key={link}>{link}</InternalLink>)}
                      </div>
                      <div className="menu-promo">
                        <strong>Special Offer<br />Seal upto 30% off</strong>
                        <InternalLink href="/shop#products">Shop Now</InternalLink>
                      </div>
                    </>
                  ) : item.links.map((link) => (
                    <a href={navigationHref(item.label, item.href)} key={link}>{link}</a>
                  ))}
                </div>
              </div>
            ))}
            <div className="nav-item nav-contact"><InternalLink href={sectionHref('footer')}>Contact Us</InternalLink></div>
          </nav>
          <div className="header-actions">
            <button
              className="icon-button search-toggle"
              type="button"
              aria-label={searchOpen ? 'Close search' : 'Search'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
            </button>
            <a className="icon-button cart-trigger" href={sectionHref('footer')} aria-label={`Cart, ${cartCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L22 8H6" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></svg>
              <i className="count cart-count">{cartCount}</i>
            </a>
            <a className="icon-button wishlist-trigger" href={sectionHref(isHomePage ? 'featured' : 'products')} aria-label={`Wishlist, ${wishlistCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" /></svg>
              <i className="count wish-count">{wishlistCount}</i>
            </a>
            <a className="icon-button account-trigger" href={sectionHref('footer')} aria-label="My account">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4" /><path d="M4 22v-2a8 8 0 0 1 16 0v2" /></svg>
            </a>
          </div>
        </div>
        {searchOpen && (
          <div className="search-panel open">
            <form onSubmit={submitSearch}>
              <input
                type="search"
                placeholder="Search jewelry…"
                aria-label="Search jewelry"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
              <button type="submit">Search</button>
            </form>
          </div>
        )}
      </header>
    </>
  )
}
