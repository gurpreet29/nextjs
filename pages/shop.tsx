import Head from 'next/head'
import Image from 'next/image'
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import InternalLink from '../components/InternalLink'
import ShopFooter from '../components/ShopFooter'
import ShopHeader from '../components/ShopHeader'
import { getProductSlug, products, type ShopProduct } from '../lib/shopProducts'

const categories = ['Rings', 'Necklaces', 'Pendants', 'Earrings', 'Bracelets', 'Bangles', 'Accessories']
const materials = ['Yellow Gold', 'Rose Gold', 'Platinum', 'Sterling Silver']
const colors = ['Black', 'Blue', 'Brown', 'Green', 'White', 'Yellow', 'Purple']

type FilterGroup = 'category' | 'material' | 'availability' | 'color' | 'rating'

function formatMoney(value: number) {
  return value.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export default function Shop() {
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
    return () => {
      document.body.classList.remove('shop-page')
      document.body.classList.remove('filters-open')
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('filters-open', drawerOpen)
  }, [drawerOpen])

  useEffect(() => {
    const handleScroll = () => setScrollTopVisible(window.scrollY > 400)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('keydown', handleKeyDown)
    return () => {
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

  function submitSearch(searchInput: string) {
    setQuery(searchInput.trim().toLowerCase())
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

      <ShopHeader
        cartCount={cartCount}
        wishlistCount={wishlisted.length}
        onSearch={submitSearch}
      />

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
                    <InternalLink href={`/details?product=${getProductSlug(product.name)}`} aria-label={`View ${product.name} details`}>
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
                  <h2 className="shop-product-name"><InternalLink href={`/details?product=${getProductSlug(product.name)}`}>{product.name}</InternalLink></h2>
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

      <ShopFooter />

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
            <div className="range-values"><span>₹<b>{priceValues[0].toLocaleString('en-IN')}</b></span><span>₹<b>{priceValues[1].toLocaleString('en-IN')}</b></span></div>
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
