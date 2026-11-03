import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useRef, useState, type AnchorHTMLAttributes, type FormEvent, type ReactNode } from 'react'

function InternalLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  return (
    <Link href={href} passHref>
      <a {...props}>{children}</a>
    </Link>
  )
}

type ShopProduct = {
  name: string
  image: string
  price: number
  badge: string
  sale?: string
  category: string
  material: string
  color: string
  rating: number
  popularity: number
  stock?: boolean
}

const products: ShopProduct[] = [
  { name: 'Earring', image: 'product-img-3.png', price: 125, badge: 'New', category: 'Earrings', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 94 },
  { name: 'Necklace', image: 'product-img-4.png', price: 90, badge: 'New', category: 'Necklaces', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 89 },
  { name: 'Ring', image: 'product-img-9.png', price: 99, badge: 'New', category: 'Rings', material: 'Rose Gold', color: 'Purple', rating: 5, popularity: 96 },
  { name: 'Arm Cuff', image: 'product-img-1.png', price: 75, badge: 'New', category: 'Bracelets', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 82 },
  { name: 'Solis Disc Necklace', image: 'product-img-10.png', price: 128, badge: 'New', category: 'Necklaces', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 91 },
  { name: 'Tidal Wave Earrings', image: 'product-img-11.png', price: 89, badge: 'New', sale: '-10%', category: 'Earrings', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 88 },
  { name: 'Silhouette Ring', image: 'product-img-12.png', price: 120, badge: 'Sale', category: 'Rings', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 85 },
  { name: 'Luna Chain Bracelet', image: 'product-img-13.png', price: 65, badge: 'Sold Out', category: 'Bracelets', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 78, stock: false },
  { name: 'Naked Arc Cuff', image: 'product-img-14.png', price: 25, badge: 'New', category: 'Bracelets', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 74 },
  { name: 'Dew Drop Threaders', image: 'product-img-15.png', price: 18, badge: 'New', category: 'Earrings', material: 'Sterling Silver', color: 'White', rating: 5, popularity: 83 },
  { name: 'Float Chain', image: 'product-img-16.png', price: 55, badge: 'New', category: 'Necklaces', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 80 },
  { name: 'Stacking Ring', image: 'product-img-17.png', price: 45, badge: 'New', category: 'Rings', material: 'Yellow Gold', color: 'Yellow', rating: 5, popularity: 93 },
  { name: 'The Celeste Solitaire Ring', image: 'product-img-2.png', price: 2450, badge: 'New', sale: '10%', category: 'Rings', material: 'Platinum', color: 'White', rating: 5, popularity: 99 },
  { name: 'Rose Halo Crown Earring', image: 'product-img-18.png', price: 3890, badge: 'Sold Out', category: 'Earrings', material: 'Rose Gold', color: 'Yellow', rating: 5, popularity: 71, stock: false },
  { name: 'Oval Signature NosePin', image: 'product-img-19.png', price: 1099, badge: 'Sale', sale: '-15%', category: 'Accessories', material: 'Yellow Gold', color: 'Yellow', rating: 4, popularity: 76 },
  { name: 'Emerald Art Deco Bracelet', image: 'product-img-20.png', price: 4150, badge: 'New', category: 'Bracelets', material: 'Yellow Gold', color: 'Green', rating: 5, popularity: 92 },
]

const categories = ['Rings', 'Necklaces', 'Pendants', 'Earrings', 'Bracelets', 'Bangles', 'Accessories']
const materials = ['Yellow Gold', 'Rose Gold', 'Platinum', 'Sterling Silver']
const colors = ['Black', 'Blue', 'Brown', 'Green', 'White', 'Yellow', 'Purple']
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

type FilterGroup = 'category' | 'material' | 'availability' | 'color' | 'rating'

function formatMoney(value: number) {
  return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export default function Shop() {
  const [promoIndex, setPromoIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchInput, setSearchInput] = useState('')
  const [query, setQuery] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selected, setSelected] = useState<Record<FilterGroup, string[]>>({
    category: [],
    material: [],
    availability: [],
    color: [],
    rating: [],
  })
  const [priceValues, setPriceValues] = useState<[number, number]>([10, 2000])
  const [priceRange, setPriceRange] = useState<[number, number] | null>(null)
  const [sort, setSort] = useState('default')
  const [cartCount, setCartCount] = useState(0)
  const [wishlisted, setWishlisted] = useState<string[]>([])
  const [quickView, setQuickView] = useState<ShopProduct | null>(null)
  const [toast, setToast] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('We respect your privacy. Unsubscribe anytime.')
  const [scrollTopVisible, setScrollTopVisible] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const toastTimer = useRef<number | null>(null)

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch = selected.category.length === 0 || selected.category.some((category) => {
        if (category === 'Pendants') return product.name.toLowerCase().includes('pendant') || product.category === 'Necklaces'
        if (category === 'Bangles') return product.category === 'Bracelets'
        return product.category === category
      })
      const materialMatch = selected.material.length === 0 || selected.material.includes(product.material)
      const availabilityMatch = selected.availability.length === 0 || selected.availability.some((value) => (
        value === 'in' ? product.stock !== false : product.stock === false
      ))
      const colorMatch = selected.color.length === 0 || selected.color.includes(product.color)
      const ratingMatch = selected.rating.length === 0 || selected.rating.includes(String(product.rating))
      const priceMatch = !priceRange || (product.price >= priceRange[0] && product.price <= priceRange[1])
      const searchMatch = !query || product.name.toLowerCase().includes(query)
      return categoryMatch && materialMatch && availabilityMatch && colorMatch && ratingMatch && priceMatch && searchMatch
    })

    result = [...result]
    if (sort === 'low') result.sort((a, b) => a.price - b.price)
    if (sort === 'high') result.sort((a, b) => b.price - a.price)
    if (sort === 'popular') result.sort((a, b) => b.popularity - a.popularity)
    if (sort === 'rating') result.sort((a, b) => b.rating - a.rating)
    if (sort === 'latest') result.reverse()
    return result
  }, [priceRange, query, selected, sort])

  useEffect(() => {
    document.body.classList.add('shop-page')
    return () => document.body.classList.remove('shop-page')
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromoIndex((current) => (current + 1) % promoMessages.length)
    }, 4500)
    const handleScroll = () => setScrollTopVisible(window.scrollY > 400)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        setOpenMenu(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => setQuickView(null)
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (quickView && !dialog.open) dialog.showModal()
    if (!quickView && dialog.open) dialog.close()
  }, [quickView])

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
  }, [])

  function showToast(message: string) {
    setToast(message)
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2300)
  }

  function toggleFilter(group: FilterGroup, value: string) {
    setSelected((current) => {
      const values = current[group]
      return {
        ...current,
        [group]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value],
      }
    })
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setQuery(searchInput.trim().toLowerCase())
    setSearchOpen(false)
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  function submitNewsletter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsletterMessage('Thank you for subscribing to the Jewlfy edit.')
    event.currentTarget.reset()
  }

  function addToCart(product: ShopProduct) {
    setCartCount((count) => count + 1)
    showToast(`${product.name} added to cart`)
    setQuickView(null)
  }

  function toggleWishlist(product: ShopProduct) {
    const isSaved = wishlisted.includes(product.name)
    setWishlisted((current) => isSaved
      ? current.filter((name) => name !== product.name)
      : [...current, product.name])
    showToast(isSaved ? 'Removed from your wishlist' : 'Added to your wishlist')
  }

  function changePrice(index: 0 | 1, value: number) {
    setPriceValues((current) => {
      const next: [number, number] = [...current]
      next[index] = value
      if (next[0] >= next[1]) {
        if (index === 0) next[0] = next[1] - 10
        else next[1] = next[0] + 10
      }
      return next
    })
  }

  return (
    <div className="shop-page">
      <Head>
        <title>Shop — Jewlfy | Jewelry &amp; Accessories</title>
        <meta name="description" content="Shop handcrafted jewelry and fine accessories at Jewlfy." />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <div className="shop-topbar">
        <div className="topbar-inner">
          <div className="topbar-social">
            <InternalLink href="/#instagram" aria-label="Facebook">f</InternalLink>
            <InternalLink href="/#instagram" aria-label="LinkedIn">in</InternalLink>
            <InternalLink href="/#instagram" aria-label="Instagram">◎</InternalLink>
          </div>
          <div className="topbar-promo" aria-live="polite">
            <span className="promo-current">{promoMessages[promoIndex][0]}</span>
            <a href="#products">{promoMessages[promoIndex][1]}</a>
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
            <Image src="/images/logo.svg" alt="Jewlfy" width={150} height={80} />
          </InternalLink>
          <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => (
              <div className={`nav-item${openMenu === item.label ? ' open' : ''}`} key={item.label}>
                <InternalLink className={item.label === 'Shop' ? 'active' : undefined} href={item.href}>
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
                    <a href={item.href} key={link}>{link}</a>
                  ))}
                </div>
              </div>
            ))}
            <div className="nav-item nav-contact"><InternalLink href="/#footer">Contact Us</InternalLink></div>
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
            <a className="icon-button cart-trigger" href="#footer" aria-label={`Cart, ${cartCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L22 8H6" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></svg>
              <i className="count cart-count">{cartCount}</i>
            </a>
            <a className="icon-button wishlist-trigger" href="#products" aria-label={`Wishlist, ${wishlisted.length} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" /></svg>
              <i className="count wish-count">{wishlisted.length}</i>
            </a>
            <a className="icon-button account-trigger" href="#footer" aria-label="My account">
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

      <main>
        <section className="shop-page-heading">
          <div className="shop-container">
            <h1>Shop</h1>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <InternalLink href="/">Home</InternalLink><span>/</span><InternalLink href="/shop">Shop</InternalLink><span>/</span><span>Standard List</span>
            </nav>
          </div>
        </section>

        <section className="shop-main shop-container" id="products">
          <div className="shop-toolbar">
            <div className="shop-tools-left">
              <button className="filters-trigger" type="button" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14l-5.5 6v5l-3 1v-6z" /></svg>
                Filters
              </button>
              <span className="result-count">
                Showing {filteredProducts.length ? 1 : 0}–{filteredProducts.length} of {filteredProducts.length} results
              </span>
            </div>
            <label className="sort-control">
              <span className="sr-only">Sort products</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="default">Default Sorting</option>
                <option value="popular">Sort by popularity</option>
                <option value="rating">Sort by average rating</option>
                <option value="latest">Sort by latest</option>
                <option value="low">Sort by price: low to high</option>
                <option value="high">Sort by price: high to low</option>
              </select>
              <span aria-hidden="true">⌄</span>
            </label>
          </div>

          <div className="shop-product-grid" aria-live="polite">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlisted.includes(product.name)
              return (
                <article className="shop-product-card" key={product.name}>
                  <div className="shop-product-thumb">
                    <InternalLink href="/#featured" aria-label={product.name}>
                      <Image src={`/images/shop/${product.image}`} alt={product.name} width={600} height={670} />
                    </InternalLink>
                    <span className={`shop-badge${product.badge === 'Sold Out' ? ' sold' : ''}${product.badge === 'Sale' ? ' sale' : ''}`}>
                      {product.badge}
                    </span>
                    {product.sale && <span className="shop-badge discount">{product.sale}</span>}
                    <div className="product-actions">
                      <button
                        className={`wish-product${isWishlisted ? ' selected' : ''}`}
                        type="button"
                        aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
                        aria-pressed={isWishlisted}
                        onClick={() => toggleWishlist(product)}
                      >
                        ♡
                      </button>
                      <button className="quick-view" type="button" aria-label={`Quick view ${product.name}`} onClick={() => setQuickView(product)}>◉</button>
                      <button className="add-product" type="button" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product)}>＋</button>
                    </div>
                  </div>
                  <h2 className="shop-product-name"><InternalLink href="/#featured">{product.name}</InternalLink></h2>
                  <div className="shop-rating" aria-label={`${product.rating} out of 5 stars`}>
                    {'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}
                  </div>
                  <p className="shop-price">{formatMoney(product.price)}</p>
                </article>
              )
            })}
          </div>

          {filteredProducts.length === 0 && <p className="shop-empty">No pieces match those filters. Try adjusting your search.</p>}
          <nav className="pagination" aria-label="Shop pagination">
            <button className="page-arrow prev-page" type="button" aria-label="Previous page" disabled>‹</button>
            <button className="page-number active" type="button" aria-current="page">01</button>
            <button className="page-arrow next-page" type="button" aria-label="Next page" disabled>›</button>
          </nav>
        </section>

        <section className="shop-newsletter">
          <div className="shop-newsletter-inner">
            <div className="newsletter-head">
              <p className="eyebrow">A little sparkle in your inbox</p>
              <h2>Receive 10% off<br />your first jewel</h2>
            </div>
            <form onSubmit={submitNewsletter}>
              <p>Subscribe to the Jewlfy edit — minimal emails, private sales, and first looks at our minimal drops.</p>
              <div className="shop-email-row">
                <input type="email" placeholder="Your email address" aria-label="Your email address" required />
                <button type="submit" aria-label="Subscribe">→</button>
              </div>
              <small role="status">{newsletterMessage}</small>
            </form>
          </div>
        </section>
      </main>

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
        <div className="shop-footer-bottom">
          <div className="shop-container">
            <span>© 2026 Jewlfy. All rights reserved by <a href="#footer">Laralink</a></span>
            <Image src="/images/shop/payment_logo.png" alt="Accepted payment methods" width={310} height={45} />
          </div>
        </div>
      </footer>

      <button
        className={`shop-scroll-top${scrollTopVisible ? ' visible' : ''}`}
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        ↑
      </button>

      <div className="filter-overlay" aria-hidden={!drawerOpen} onClick={() => setDrawerOpen(false)} />
      <aside className="filter-drawer" aria-label="Product filters" aria-hidden={!drawerOpen}>
        <div className="drawer-heading">
          <h2>Filters</h2>
          <button className="filter-close" type="button" aria-label="Close filters" onClick={() => setDrawerOpen(false)}>×</button>
        </div>
        <div className="filter-content">
          <section className="filter-group">
            <h3>Category</h3>
            <label><input type="checkbox" checked={selected.category.length === 0} onChange={() => setSelected((current) => ({ ...current, category: [] }))} /><span>All Jewelry <small>({products.length})</small></span></label>
            {categories.map((category) => (
              <label key={category}>
                <input type="checkbox" checked={selected.category.includes(category)} onChange={() => toggleFilter('category', category)} />
                <span>{category}</span>
              </label>
            ))}
          </section>
          <section className="filter-group">
            <h3>Material</h3>
            {materials.map((material) => (
              <label key={material}>
                <input type="checkbox" checked={selected.material.includes(material)} onChange={() => toggleFilter('material', material)} />
                <span>{material}</span>
              </label>
            ))}
          </section>
          <section className="filter-group price-filter">
            <h3>Price Range</h3>
            <div className="range-values"><span>$<b>{priceValues[0].toLocaleString('en-US')}</b></span><span>$<b>{priceValues[1].toLocaleString('en-US')}</b></span></div>
            <div className="range-inputs">
              <input type="range" min="10" max="2000" step="10" value={priceValues[0]} aria-label="Minimum price" onChange={(event) => changePrice(0, Number(event.target.value))} />
              <input type="range" min="10" max="2000" step="10" value={priceValues[1]} aria-label="Maximum price" onChange={(event) => changePrice(1, Number(event.target.value))} />
            </div>
            <button className="apply-filters" type="button" onClick={() => { setPriceRange(priceValues); setDrawerOpen(false) }}>Apply</button>
          </section>
          <section className="filter-group">
            <h3>Availability</h3>
            {[['in', 'In stock'], ['out', 'Out of stock']].map(([value, label]) => (
              <label key={value}>
                <input type="checkbox" checked={selected.availability.includes(value)} onChange={() => toggleFilter('availability', value)} />
                <span>{label}</span>
              </label>
            ))}
          </section>
          <section className="filter-group">
            <h3>Color</h3>
            {colors.map((color) => (
              <label key={color}>
                <input type="checkbox" checked={selected.color.includes(color)} onChange={() => toggleFilter('color', color)} />
                <span><i className={`color-dot ${color.toLowerCase()}`} />{color}</span>
              </label>
            ))}
          </section>
          <section className="filter-group">
            <h3>Rating</h3>
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating}>
                <input type="checkbox" checked={selected.rating.includes(String(rating))} onChange={() => toggleFilter('rating', String(rating))} />
                <span><b className="rating-stars">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</b> {rating} Star</span>
              </label>
            ))}
          </section>
        </div>
      </aside>

      <dialog
        className="shop-quick-view"
        ref={dialogRef}
        aria-labelledby="shop-quick-view-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
      >
        <button className="quick-view-close" type="button" aria-label="Close quick view" onClick={() => dialogRef.current?.close()}>×</button>
        {quickView && (
          <section className="quick-view-card">
            <Image src={`/images/shop/${quickView.image}`} alt={quickView.name} width={600} height={670} />
            <div>
              <p className="eyebrow">Jewlfy collection</p>
              <h2 id="shop-quick-view-title">{quickView.name}</h2>
              <div className="shop-rating" aria-label={`${quickView.rating} out of 5 stars`}>
                {'★'.repeat(quickView.rating)}{'☆'.repeat(5 - quickView.rating)}
              </div>
              <p className="shop-price">{formatMoney(quickView.price)}</p>
              <button className="quick-view-add" type="button" onClick={() => addToCart(quickView)}>Add to cart&nbsp; +</button>
            </div>
          </section>
        )}
      </dialog>

      <div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  )
}
