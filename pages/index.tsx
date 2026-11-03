import Head from 'next/head'
import Image from 'next/image'
import { useEffect, useRef, useState, type FormEvent } from 'react'

type Product = {
  name: string
  image: string
  hoverImage?: string
  price: string
  label?: string
  reviews?: number
}

const featuredProducts: Product[] = [
  { name: 'The Solitaire Ring', image: 'product-img-44.png', hoverImage: 'product-img-1.1.png', price: '$580', label: 'New', reviews: 18 },
  { name: 'Aria Diamond Earrings', image: 'product-img-45.png', hoverImage: 'product-img-2.1.png', price: '$790', label: 'New', reviews: 12 },
  { name: 'Pendant Necklace', image: 'product-img-46.png', hoverImage: 'product-img-3.1.png', price: '$800', label: 'Bestseller', reviews: 24 },
  { name: 'Serpent Gold Bracelet', image: 'product-img-35.png', hoverImage: 'product-img-4.1.png', price: '$699', label: 'New', reviews: 9 },
]

const collectionProducts: Product[] = [
  { name: 'New Ring', image: 'product-img-8.png', price: '$580' },
  { name: 'New Earring', image: 'product-img-7.png', price: '$790' },
  { name: 'New Necklace', image: 'product-img-5.png', price: '$800' },
  { name: 'New Bracelet', image: 'product-img-6.png', price: '$580' },
  { name: 'New Nose Ring', image: 'product-img-22.png', price: '$790' },
  { name: 'New Hair Jewelry', image: 'product-img-43.png', price: '$800' },
]

const heroSlides = [
  {
    eyebrow: 'New Heirloom Collection',
    title: <>Timeless Elegance in<br />Every Piece</>,
    description: 'Handcrafted masterpieces with brilliant diamonds & 18k gold.',
    image: 'hero-bg-1.jpg',
  },
  {
    eyebrow: 'New Arrivals 2026',
    title: <>Timeless Elegance,<br />Crafted for You – Jewlfy.</>,
    description: 'Discover handcrafted gold, diamond, and gemstone jewelry that tells your story.',
    image: 'hero-bg-2.jpg',
  },
  {
    eyebrow: 'New Heirloom Collection',
    title: <>Timeless stories,<br />crafted for you.</>,
    description: 'Discover handcrafted fine jewelry made with love, and radiant gemstones.',
    image: 'hero-bg-3.jpg',
  },
]

const announcements = [
  <>Save 15% and get a free delivery purchases above $200! <a href="#featured">Shop Now!</a></>,
  <>Free returns within 30 days on every order. <a href="#services">Learn More!</a></>,
  <>New arrivals just landed — explore the collection. <a href="#new-collection">Discover Now!</a></>,
]

const navigation = [
  { label: 'Home', href: '#home', links: ['Luxury Jewelry', 'Diamond Store', 'Handmade Jewelry', 'Bridal Jewelry', 'Watch Store', 'Minimal Jewelry'] },
  { label: 'Shop', href: '/shop', links: ['List Categories', 'Standard List', 'Left Sidebar', 'Right Sidebar', 'Shop Banner', 'Shop Wide List', 'Infinite Scrolling', 'List View', 'Two Columns', 'Three Columns', 'Four Columns', 'My Account', 'Cart', 'Checkout', 'Wishlist', 'Order Tracking'] },
  { label: 'Products', href: '#featured', links: ['Product Default', 'Group Products', 'Vertical Thumbnail', 'Horizontal Thumbnail', 'Thumbnail Gallery', 'Sticky Details', 'Video Thumbnail'] },
  { label: 'Pages', href: '#story', links: ['About Us', 'Our Team', 'FAQ', 'Login', 'Register', 'Password Reset', 'Order State', 'Store Location', 'Privacy Policy', 'Terms & Conditions', 'Coming Soon', 'Error 404'] },
  { label: 'Blog', href: '#journal', links: ['Blog Grid', 'Blog List', 'Blog Left Sidebar', 'Blog Right Sidebar', 'Blog Modern', 'Blog Details'] },
]

const collectionPromos = [
  { image: 'product-img-41.jpg', eyebrow: 'Special Celebrations', title: '15% Off', alt: 'Special celebrations, 15% off' },
  { image: 'product-img-42.jpg', eyebrow: 'New Jewelry', title: 'Wedding Collection', alt: 'Wedding collection' },
]

const categories = [
  { name: 'Necklaces', image: 'category-necklaces.jpg', alt: 'Fine gold necklaces', quantity: '19 items' },
  { name: 'Bracelets', image: 'category-bracelets.jpg', alt: 'Stacked gold bracelets', quantity: '15 items' },
  { name: 'Rings', image: 'category-rings.jpg', alt: 'Gold and diamond rings', quantity: '40 items' },
  { name: 'Earrings', image: 'category-earrings.jpg', alt: 'Gold earrings', quantity: '34 items' },
  { name: 'Necklaces', image: 'category-necklaces-2.jpg', alt: 'Gold necklaces', quantity: '49 items' },
  { name: 'Bracelets', image: 'category-bracelets-2.jpg', alt: 'Gold bracelets', quantity: '25 items' },
  { name: 'Rings', image: 'category-rings-2.jpg', alt: 'Gemstone rings', quantity: '30 items' },
  { name: 'Earrings', image: 'category-earrings-2.jpg', alt: 'Gold earrings', quantity: '40 items' },
]

function CategoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState({ width: 100, offset: 0 })
  const [canScroll, setCanScroll] = useState({ previous: false, next: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function updateCarousel() {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const scrollLeft = track.scrollLeft
      const card = track.querySelector<HTMLElement>('.category-card')
      const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0
      const step = (card?.getBoundingClientRect().width || 1) + gap
      const steps = maxScroll ? Math.ceil(maxScroll / step) + 1 : 1
      const width = 100 / steps

      setProgress({
        width,
        offset: (100 - width) * (maxScroll ? scrollLeft / maxScroll : 0),
      })
      setCanScroll({
        previous: scrollLeft > 2,
        next: scrollLeft < maxScroll - 2,
      })
    }

    track.addEventListener('scroll', updateCarousel, { passive: true })
    window.addEventListener('resize', updateCarousel)
    const resizeObserver = new ResizeObserver(updateCarousel)
    resizeObserver.observe(track)
    updateCarousel()

    return () => {
      track.removeEventListener('scroll', updateCarousel)
      window.removeEventListener('resize', updateCarousel)
      resizeObserver.disconnect()
    }
  }, [])

  function moveCarousel(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return

    const card = track.querySelector<HTMLElement>('.category-card')
    const gap = Number.parseFloat(window.getComputedStyle(track).gap) || 0
    track.scrollBy({
      left: direction * ((card?.getBoundingClientRect().width || 0) + gap),
      behavior: 'smooth',
    })
  }

  return (
    <div className="category-carousel" aria-label="Shop by category carousel">
      <div className="category-track" ref={trackRef} tabIndex={0}>
        {categories.map((category, index) => (
          <a className="category-card" href="#featured" key={`${category.name}-${index}`}>
            <div className="category-thumb">
              <Image
                src={`/images/categories/${category.image}`}
                alt={category.alt}
                width={600}
                height={760}
              />
            </div>
            <div className="category-meta">
              <h3>{category.name}</h3>
              <span>{category.quantity.replace(' items', ' Items')}</span>
            </div>
          </a>
        ))}
      </div>
      <div className="category-controls">
        <div className="category-progress" aria-hidden="true">
          <i
            style={{
              width: `${progress.width}%`,
              marginLeft: `${progress.offset}%`,
            }}
          />
        </div>
        <div className="category-arrows">
          <button
            className="category-prev"
            type="button"
            aria-label="Previous categories"
            disabled={!canScroll.previous}
            onClick={() => moveCarousel(-1)}
          >
            ‹
          </button>
          <button
            className="category-next"
            type="button"
            aria-label="Next categories"
            disabled={!canScroll.next}
            onClick={() => moveCarousel(1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductCard({
  product,
  onAddToBag,
  onWishlistChange,
  onQuickView,
}: {
  product: Product
  onAddToBag: (name: string) => void
  onWishlistChange: (change: number) => void
  onQuickView?: (product: Product) => void
}) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  function toggleWishlist() {
    setIsWishlisted((current) => !current)
    onWishlistChange(isWishlisted ? -1 : 1)
  }

  return (
    <article className="product-card">
      <div className="product-photo">
        <Image
          src={`/images/${product.image}`}
          alt={product.name}
          width={640}
          height={640}
        />
        {product.hoverImage && (
          <Image
            className="product-hover-image"
            src={`/images/${product.hoverImage}`}
            alt=""
            width={640}
            height={640}
            aria-hidden="true"
          />
        )}
        {product.label && <span className="tag">{product.label}</span>}
        <button
          className={`wish${isWishlisted ? ' selected' : ''}`}
          type="button"
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${
            isWishlisted ? 'from' : 'to'
          } wishlist`}
          aria-pressed={isWishlisted}
          onClick={toggleWishlist}
        >
          ♡
        </button>
        {onQuickView && (
          <button
            className="quick-view"
            type="button"
            onClick={() => onQuickView(product)}
          >
            Quick view
          </button>
        )}
        <button
          className="add-cart"
          type="button"
          onClick={() => onAddToBag(product.name)}
        >
          Add to bag&nbsp; +
        </button>
      </div>
      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <span className="stars" aria-label="5 out of 5 stars">
            ★★★★★ {product.reviews && <small>({product.reviews})</small>}
          </span>
        </div>
        <b>{product.price}</b>
      </div>
    </article>
  )
}

export default function Home() {
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openNavigation, setOpenNavigation] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeSlide, setActiveSlide] = useState(0)
  const [announcementIndex, setAnnouncementIndex] = useState(0)
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [newsletterStatus, setNewsletterStatus] = useState(
    'No spam, only stories that shine.'
  )
  const [toastMessage, setToastMessage] = useState('')
  const productDialogRef = useRef<HTMLDialogElement>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 7000)
    const announcementTimer = window.setInterval(() => {
      setAnnouncementIndex((current) => (current + 1) % announcements.length)
    }, 5000)

    return () => {
      window.clearInterval(heroTimer)
      window.clearInterval(announcementTimer)
    }
  }, [])

  useEffect(() => {
    const dialog = productDialogRef.current
    if (!dialog) return

    const handleClose = () => setQuickViewProduct(null)
    dialog.addEventListener('close', handleClose)

    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  useEffect(() => {
    const dialog = productDialogRef.current
    if (!dialog) return

    if (quickViewProduct && !dialog.open) {
      dialog.showModal()
    } else if (!quickViewProduct && dialog.open) {
      dialog.close()
    }
  }, [quickViewProduct])

  useEffect(() => () => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  function showSlide(index: number) {
    setActiveSlide((index + heroSlides.length) % heroSlides.length)
  }

  function notify(message: string) {
    setToastMessage(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => setToastMessage(''), 2400)
  }

  function addToBag(name: string) {
    setCartCount((count) => count + 1)
    notify(`${name} added to your bag`)
  }

  function updateWishlistCount(change: number) {
    setWishlistCount((count) => count + change)
    notify(change > 0 ? 'Saved to your wishlist' : 'Removed from your wishlist')
  }

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = searchQuery.trim()
    if (!query) return
    notify(`Showing pieces for “${query}”`)
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })
    setSearchOpen(false)
  }

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNewsletterStatus('You’re on the list. Look out for a little sparkle soon.')
    event.currentTarget.reset()
  }

  return (
    <div className="home-page">
      <Head>
        <title>Jewlfy — Timeless jewelry, thoughtfully made</title>
        <meta
          name="description"
          content="Discover handcrafted fine jewelry made with love and radiant gemstones at Jewlfy."
        />
        <meta name="theme-color" content="#f8f6f1" />
      </Head>

      <div className="header-topbar">
        <div className="social">
          <a href="#instagram" aria-label="Facebook">f</a>
          <a href="#instagram" aria-label="LinkedIn">in</a>
          <a href="#instagram" aria-label="Instagram">◎</a>
        </div>
        <div className="announcement-slider" aria-live="polite">
          {announcements.map((announcement, index) => (
            <span
              className={`announcement-message${index === announcementIndex ? ' is-active' : ''}`}
              key={index}
            >
              {announcement}
            </span>
          ))}
        </div>
        <div className="utility-links">
          <a href="#footer">♧&nbsp; Order Tracking</a>
          <a href="#footer">⌖&nbsp; Store Location</a>
          <button className="language" type="button">English&nbsp;⌄</button>
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <button
            className="icon-button menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <a href="#home" className="brand" aria-label="Jewlfy home">
            <Image src="/images/logo.svg" alt="Jewlfy" width={150} height={42} />
          </a>
          <nav
            className={`main-nav${menuOpen ? ' open' : ''}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <div
                className={`nav-item${openNavigation === item.label ? ' open' : ''}`}
                key={item.label}
              >
                <a
                  className={item.label === 'Home' ? 'active' : undefined}
                  href={item.href}
                  onClick={() => {
                    setMenuOpen(false)
                    setOpenNavigation(null)
                  }}
                >
                  {item.label}
                </a>
                <button
                  className="submenu-toggle"
                  type="button"
                  aria-label={`Open ${item.label} menu`}
                  aria-expanded={openNavigation === item.label}
                  onClick={() => setOpenNavigation((current) => current === item.label ? null : item.label)}
                >
                  ⌄
                </button>
                <div className="nav-dropdown">
                  {item.links.map((link) => (
                    <a
                      href={item.href}
                      key={link}
                      onClick={() => {
                        setMenuOpen(false)
                        setOpenNavigation(null)
                      }}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            ))}
            <div className="nav-item nav-contact">
              <a href="#footer" onClick={() => setMenuOpen(false)}>Contact Us</a>
            </div>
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
            <a className="icon-button wishlist-trigger" href="#featured" aria-label={`Wishlist, ${wishlistCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" /></svg>
              <i className="count wish-count">{wishlistCount}</i>
            </a>
            <a className="icon-button cart-trigger" href="#featured" aria-label={`Shopping bag, ${cartCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L22 8H6" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></svg>
              <i className="count cart-count">{cartCount}</i>
            </a>
          </div>
        </div>
        {searchOpen && (
          <div className="search-panel open">
            <form onSubmit={search}>
              <input
                autoFocus
                type="search"
                placeholder="Search jewelry…"
                aria-label="Search jewelry"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <button type="submit">Search</button>
            </form>
          </div>
        )}
      </header>

      <main>
        <section className="hero" id="home" aria-label="New collection">
          {heroSlides.map((slide, index) => (
            <div
              className={`hero-slide${index === activeSlide ? ' is-active' : ''}`}
              data-slide={index}
              key={slide.image}
              aria-hidden={index !== activeSlide}
            >
              <div
                className="hero-photo"
                style={{ backgroundImage: `url('/images/${slide.image}')` }}
              />
              <div className="container hero-inner">
                <div className="hero-copy">
                  <p className="eyebrow">{slide.eyebrow}</p>
                  <h1>{slide.title}</h1>
                  <p className="hero-description">{slide.description}</p>
                  <div className="hero-ctas">
                    <a className="button button-dark" href="#featured">Shop Now</a>
                    <a className="button button-outline" href="#categories">Explore Collection</a>
                  </div>
                </div>
                <div className="hero-products">
                  {[
                    { name: 'Diamond Earring', image: 'hero-product-1.png', price: '$289.00' },
                    { name: 'Diamond Ring', image: 'hero-product-2.png', price: '$169.00' },
                  ].map((product) => (
                    <article className="hero-product" key={product.name}>
                      <a className="hero-product-link" href="#featured">
                        <span className="hero-product-tag">New</span>
                        <Image src={`/images/${product.image}`} alt={product.name} width={110} height={110} />
                        <h3>{product.name}</h3>
                        <b>{product.price}</b>
                      </a>
                      <button
                        className="hero-add-cart"
                        type="button"
                        aria-label={`Add ${product.name} to cart`}
                        onClick={() => addToBag(product.name)}
                      >
                        +
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="container hero-controls">
            <button className="slide-prev" type="button" aria-label="Previous slide" onClick={() => showSlide(activeSlide - 1)}>← <span>Prev</span></button>
            <span className="slide-number"><b>{String(activeSlide + 1).padStart(2, '0')}</b> / 03</span>
            <button className="slide-next" type="button" aria-label="Next slide" onClick={() => showSlide(activeSlide + 1)}><span>Next</span> →</button>
            <div className="hero-progress"><i style={{ width: `${((activeSlide + 1) / heroSlides.length) * 100}%` }} /></div>
          </div>
        </section>

        <section className="section categories" id="categories">
          <div className="container">
            <div className="section-heading">
              <div><h2>Shop by Category</h2></div>
            </div>
            <CategoryCarousel />
          </div>
        </section>

        <section className="story section" id="story">
          <div className="story-grid">
            <div className="story-images">
              <Image
                className="story-main"
                src="/images/about-1.png"
                alt="Handcrafted jewelry by Jewlfy"
                width={546}
                height={654}
              />
            </div>
            <div className="story-copy">
              <div className="story-heading">
                <p className="story-eyebrow">Our story</p>
                <h2>Where Timeless Craft Meets Modern Soul</h2>
              </div>
              <div className="story-band">
                <div className="story-band-copy">
                  <p>
                    Jewlfy was born from a passion for storytelling through
                    jewelry. Every piece is designed in our atelier and brought
                    to life by master artisans who believe in heirloom quality,
                    ethical sourcing, and emotional resonance.{' '}
                    <span>
                      We don’t just make jewelry — we preserve memories.
                    </span>
                  </p>
                  <a href="#story" className="story-link">View Our Story</a>
                </div>
                <div className="story-detail">
                  <Image
                    src="/images/about-2.png"
                    alt="Fine gold necklace detail"
                    width={224}
                    height={270}
                  />
                </div>
              </div>
              <div className="story-promises">
                <div className="story-promise">
                  <span className="story-promise-icon" aria-hidden="true">✳</span>
                  <div>
                    <strong>Ethically Sourced</strong>
                    <small>100% recycled gold &amp; certified gems</small>
                  </div>
                </div>
                <div className="story-promise">
                  <span className="story-promise-icon" aria-hidden="true">◇</span>
                  <div>
                    <strong>Lifetime Warranty</strong>
                    <small>Free resizing &amp; care support</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section products-section" id="featured">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">The pieces you’ll pass down</p>
                <h2>Featured masterpieces</h2>
              </div>
              <a href="#categories" className="text-link">Shop the collection <span>↗</span></a>
            </div>
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onAddToBag={addToBag}
                  onWishlistChange={updateWishlistCount}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="offer-band">
          <div className="offer-image" />
          <div className="offer-copy">
            <p className="eyebrow">Special Offer</p>
            <h2>Up to 20% Off</h2>
            <p>Exclusive collection for your forever moment. Complimentary engraving.</p>
            <a className="button button-outline" href="#featured">Shop Now</a>
          </div>
        </section>

        <section className="section new-collection" id="new-collection">
          <div className="container">
            <div className="section-heading">
              <div><h2>New Collection</h2></div>
            </div>
            <div className="collection-grid">
              {collectionProducts.slice(0, 3).map((product) => (
                <article className="collection-tile" key={product.name}>
                  <Image src={`/images/${product.image}`} alt={product.name} width={640} height={820} />
                  <h3>{product.name}</h3>
                  <b>{product.price}</b>
                </article>
              ))}
              {collectionPromos.map((promo) => (
                <a className="collection-tile collection-promo" href="#featured" key={promo.title}>
                  <Image src={`/images/${promo.image}`} alt={promo.alt} width={640} height={820} />
                  <span>{promo.eyebrow}</span>
                  <b>{promo.title}</b>
                  <i>Shop Now</i>
                </a>
              ))}
              {collectionProducts.slice(3).map((product) => (
                <article className="collection-tile" key={product.name}>
                  <Image src={`/images/${product.image}`} alt={product.name} width={640} height={820} />
                  <h3>{product.name}</h3>
                  <b>{product.price}</b>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="difference">
          <div className="container difference-grid">
            <div className="difference-copy">
              <p className="eyebrow">Our promise to you</p>
              <h2>Why Jewlfy<br />is different.</h2>
              <p>
                We don’t just craft jewelry, we weave emotions into every piece.
                From ethically sourced gems to heirloom-quality finishing,
                Jewlfy exists to celebrate your unique story.
              </p>
              <div className="difference-points">
                <div><span>01</span><p><b>Certified authenticity</b><small>Hallmarked gold &amp; IGI/GIA certified diamonds</small></p></div>
                <div><span>02</span><p><b>Handcrafted by artisans</b><small>Skilled jewelers with 15+ years of heritage craftsmanship</small></p></div>
              </div>
              <div className="stats">
                <div><strong>12k<span>+</span></strong><small>Happy customers</small></div>
                <div><strong>98<span>%</span></strong><small>5-star reviews</small></div>
                <div><strong>30</strong><small>Days free returns</small></div>
              </div>
            </div>
            <div className="difference-image">
              <Image src="/images/why-different.jpg" alt="Woman wearing a diamond earring and ring" width={700} height={860} />
              <span>Every detail,<br /><i>made to matter.</i></span>
            </div>
          </div>
        </section>

        <section className="testimonials section" id="reviews">
          <div className="container testimonial-grid">
            <div className="testimonial-image">
              <Image src="/images/testimonial-1.jpg" alt="Jewlfy customer wearing her rings" width={680} height={760} />
            </div>
            <div className="testimonial-copy">
              <p className="eyebrow">Kind words, kept forever</p>
              <h2>What Our Customers Say</h2>
              <div className="quote-mark">“</div>
              <blockquote>
                Proposal made perfect! The solitaire engagement ring exceeded
                every expectation. Jewlfy’s team helped me customize the band
                and even expedited shipping. She said YES — and the ring is
                stunning.
              </blockquote>
              <div className="quote-footer">
                <b>Consuelo Crews</b>
                <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
              </div>
              <div className="quote-dots"><i className="active" /><i /><i /></div>
            </div>
            <div className="testimonial-image testimonial-image-secondary">
              <Image src="/images/testimonial-2.jpg" alt="Jewlfy customer wearing fine jewelry" width={680} height={760} />
            </div>
          </div>
        </section>

        <section className="section trending" id="trending">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">A few favorites</p><h2>Trending right now</h2></div>
              <a className="text-link" href="#featured">View all <span>↗</span></a>
            </div>
            <div className="trending-grid">
              <a className="sale-tile" href="#featured">
                <Image src="/images/trending-promo.jpg" alt="Jewelry from the latest collection" width={700} height={900} />
                <div><span>Limited time edit</span><h3>A little more<br />to love.</h3><b>Up to 25% off ↗</b></div>
              </a>
              {[
                { name: 'The Solitaire Bracelet', image: 'product-img-47.png', price: '$580' },
                { name: 'Aria Diamond Earrings', image: 'product-img-48.png', price: '$790' },
              ].map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onAddToBag={addToBag}
                  onWishlistChange={updateWishlistCount}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="journal section" id="journal">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Notes from the atelier</p><h2>Stories behind the sparkle</h2></div>
              <a href="#footer" className="text-link">Read the journal <span>↗</span></a>
            </div>
            <div className="journal-grid">
              <article className="journal-card">
                <a href="#journal"><Image src="/images/blog-16.jpg" alt="Lost wax casting in the atelier" width={640} height={420} /></a>
                <p className="eyebrow">Craft &amp; culture · May 12, 2026</p>
                <h3>The art of heirloom: how Jewlfy revives lost wax casting</h3>
                <a className="text-link" href="#journal">Read story ↗</a>
              </article>
              <form className="newsletter" onSubmit={subscribe}>
                <span className="newsletter-icon">✳</span>
                <p className="eyebrow">A note from us</p>
                <h2>Get the journal.</h2>
                <p>Weekly gems, thoughtful style edits and little surprises, straight to your inbox.</p>
                <label htmlFor="email">Your email address</label>
                <div className="email-row">
                  <input id="email" type="email" placeholder="you@example.com" required />
                  <button type="submit" aria-label="Subscribe">→</button>
                </div>
                <small className="newsletter-status" role="status">{newsletterStatus}</small>
              </form>
              <article className="journal-card">
                <a href="#journal"><Image src="/images/blog-17.jpg" alt="Jewelry trend report" width={640} height={420} /></a>
                <p className="eyebrow">Style notes · May 11, 2026</p>
                <h3>2026 jewelry trend report: stacking, pearls &amp; gold</h3>
                <a className="text-link" href="#journal">Read story ↗</a>
              </article>
            </div>
          </div>
        </section>

        <section className="service-strip" id="services">
          <div className="container service-grid">
            <div><Image src="/images/services/free-shipping.svg" alt="" width={50} height={50} /><p><b>Free Shipping</b><small>On all orders over $200</small></p></div>
            <div><Image src="/images/services/secure-payment.svg" alt="" width={50} height={50} /><p><b>Secure Payment</b><small>100% secure payment</small></p></div>
            <div><Image src="/images/services/easy-return.svg" alt="" width={50} height={50} /><p><b>Easy Return</b><small>30 days return policy</small></p></div>
            <div><Image src="/images/services/certified-jewelry.svg" alt="" width={50} height={50} /><p><b>Certified Jewelry</b><small>Authenticity certificate</small></p></div>
          </div>
        </section>
      </main>

      <footer id="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a href="#home"><Image src="/images/logo2.svg" alt="Jewlfy" width={150} height={42} /></a>
            <p>Heirloom-quality jewelry crafted with intention. Each gem tells a story, each setting is a promise.</p>
            <div className="social footer-social"><a href="#instagram">ig</a><a href="#instagram">p</a><a href="#instagram">f</a></div>
          </div>
          <div>
            <h3>Join Us</h3>
            <a href="#featured">New Arrivals</a><a href="#featured">Bestsellers</a><a href="#featured">Engagement Rings</a><a href="#featured">Necklaces &amp; Pendants</a><a href="#featured">Earrings</a><a href="#featured">Gift Cards</a>
          </div>
          <div>
            <h3>About</h3>
            <a href="#story">About Us</a><a href="#footer">FAQ</a><a href="#footer">Our Producers</a><a href="#footer">Store Location</a><a href="#footer">Terms &amp; Conditions</a><a href="#footer">Privacy Policy</a>
          </div>
          <div>
            <h3>Contact Us</h3>
            <p>Address: 2525 Jefferson Street<br />Portsmouth, VA 66707</p>
            <a href="tel:+15554548899">Phone: +1 555 454 8899</a>
            <a href="mailto:info@jewlfy.com">Email: info@jewlfy.com</a>
            <p>Opening: Mon - Sat 9:00 AM - 8:00 PM</p>
          </div>
        </div>
        <div className="instagram-row" id="instagram">
          <div className="container insta-label"><span className="eyebrow">Exclusive Insider</span><b>Jewlfy Moments</b></div>
          <div className="insta-images">
            {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((image, index) => (
              <Image key={`${image}-${index}`} src={`/images/instagram-img-${image}.jpg`} alt="Jewlfy jewelry inspiration" width={320} height={320} />
            ))}
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Jewlfy. All rights reserved by Laralink.</span>
          <span />
          <Image src="/images/shop/payment_logo.png" alt="Accepted payment methods" width={180} height={36} />
        </div>
      </footer>

      <dialog
        className="product-modal"
        ref={productDialogRef}
        aria-labelledby="quick-view-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            productDialogRef.current?.close()
          }
        }}
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Close quick view"
          onClick={() => productDialogRef.current?.close()}
        >
          ×
        </button>
        {quickViewProduct && (
          <>
            <Image
              className="modal-product-image"
              src={`/images/${quickViewProduct.image}`}
              alt={quickViewProduct.name}
              width={600}
              height={600}
            />
            <div>
              <h2 className="modal-product-name" id="quick-view-title">{quickViewProduct.name}</h2>
              <b className="modal-product-price">{quickViewProduct.price}</b>
              <p>Handcrafted in fine materials with complimentary gift packaging.</p>
              <button
                className="button button-dark modal-add-cart"
                type="button"
                onClick={() => {
                  addToBag(quickViewProduct.name)
                  productDialogRef.current?.close()
                }}
              >
                Add to bag
              </button>
            </div>
          </>
        )}
      </dialog>
      <div className={`toast${toastMessage ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMessage}
      </div>
    </div>
  )
}
