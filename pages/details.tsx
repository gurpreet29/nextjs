import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import InternalLink from "../components/InternalLink";
import ShopFooter from "../components/ShopFooter";
import ShopHeader from "../components/ShopHeader";
import ProductImageZoom from "../components/ProductImageZoom";
import { getProductSlug, products } from "../lib/shopProducts";

function formatMoney(value: number) {
  return value.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function ProductDetails() {
  const router = useRouter();
  const [cartCount, setCartCount] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    document.body.classList.add("shop-page");
    return () => document.body.classList.remove("shop-page");
  }, []);

  const productSlug =
    typeof router.query.product === "string" ? router.query.product : "";
  const product = useMemo(
    () => products.find((item) => getProductSlug(item.name) === productSlug),
    [productSlug],
  );

  const recommendations = useMemo(
    () =>
      products
        .filter(
          (item) =>
            item.name !== product?.name && item.category === product?.category,
        )
        .slice(0, 4),
    [product],
  );
  const galleryImageAlt = product?.name ?? "";
  const galleryImages = useMemo(
    () => {
      if (!product) return [];
      const sources = product.gallery ?? [`/images/shop/${product.image}`];
      return sources.map((src) => ({ src, alt: galleryImageAlt }));
    },
    [galleryImageAlt, product],
  );

  function addToCart() {
    if (!product || product.stock === false) return;
    setCartCount((current) => current + quantity);
    setNotice(`${quantity} ${product.name} added to your bag.`);
  }

  function toggleWishlist() {
    setIsWishlisted((current) => !current);
    setNotice(
      isWishlisted ? "Removed from your wishlist." : "Added to your wishlist.",
    );
  }

  if (!router.isReady) {
    return (
      <div className="product-details-loading" role="status">
        Loading product…
      </div>
    );
  }

  if (!product) {
    return (
      <div className="shop-page product-details-page">
        <Head>
          <title>Product not found — Jewlfy</title>
        </Head>
        <ShopHeader
          cartCount={cartCount}
          wishlistCount={Number(isWishlisted)}
          onSearch={() => router.push("/shop")}
        />
        <main className="product-not-found">
          <p className="product-details-eyebrow">Jewlfy collection</p>
          <h1>We couldn’t find that piece</h1>
          <p>Browse the collection to discover something you love.</p>
          <InternalLink className="product-primary-link" href="/shop">
            Explore the collection
          </InternalLink>
        </main>
        <ShopFooter />
      </div>
    );
  }

  const relatedProducts = recommendations.length
    ? recommendations
    : products.filter((item) => item.name !== product.name).slice(0, 4);

  return (
    <div className="shop-page product-details-page">
      <Head>
        <title>{product.name} — Jewlfy</title>
        <meta
          name="description"
          content={`${product.name}, part of the Jewlfy ${product.category.toLowerCase()} collection.`}
        />
      </Head>

      <ShopHeader
        cartCount={cartCount}
        wishlistCount={Number(isWishlisted)}
        onSearch={() => router.push("/shop")}
      />

      <main>
        <section className="shop-page-heading product-details-heading">
          <div className="shop-container">
            <h1>Product Details</h1>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <InternalLink href="/">Home</InternalLink>
              <span>/</span>
              <InternalLink href="/shop">Shop</InternalLink>
              <span>/</span>
              <span>{product.name}</span>
            </nav>
          </div>
        </section>

        <section className="product-overview product-details-container">
          <div className="product-gallery">
            <ProductImageZoom
              images={galleryImages}
              width={900}
              height={1000}
              priority
            />
            <span
              className={`product-detail-badge${product.stock === false ? " is-unavailable" : ""}`}
            >
              {product.stock === false ? "Sold out" : product.badge}
            </span>
          </div>

          <div className="product-information">
            <p className="product-details-eyebrow">
              {product.category} · {product.material}
            </p>
            <h1>{product.name}</h1>

            <div className="product-rating-row">
              <span
                className="product-rating-stars"
                aria-label={`${product.rating} out of 5 stars`}
              >
                {"★".repeat(product.rating)}
                {"☆".repeat(5 - product.rating)}
              </span>
              <span>{product.rating}.0 customer rating</span>
              <span
                className={`product-stock${product.stock === false ? " is-unavailable" : ""}`}
              >
                {product.stock === false ? "Currently unavailable" : "In stock"}
              </span>
            </div>

            <p className="product-detail-price">{formatMoney(product.price)}</p>
            <p className="product-description">
              A considered piece from our {product.material.toLowerCase()}{" "}
              collection. Designed to bring a refined finish to everyday styling
              and special occasions.
            </p>

            <dl className="product-attributes">
              <div>
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
              <div>
                <dt>Finish</dt>
                <dd>{product.color}</dd>
              </div>
            </dl>

            <div className="product-purchase-row">
              <div className="product-quantity" aria-label="Quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                >
                  −
                </button>
                <span aria-live="polite">
                  {String(quantity).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= 99}
                  onClick={() =>
                    setQuantity((current) => Math.min(99, current + 1))
                  }
                >
                  +
                </button>
              </div>
              <button
                className="product-add-button"
                type="button"
                disabled={product.stock === false}
                onClick={addToCart}
              >
                {product.stock === false ? "Sold out" : "Add to bag"}
                {product.stock !== false && <span aria-hidden="true">+</span>}
              </button>
              <button
                className={`product-wishlist-button${isWishlisted ? " is-selected" : ""}`}
                type="button"
                aria-pressed={isWishlisted}
                onClick={toggleWishlist}
              >
                {isWishlisted ? "Saved" : "Wishlist"}{" "}
                <span aria-hidden="true">{isWishlisted ? "♥" : "♡"}</span>
              </button>
            </div>
            <p className="product-notice" role="status" aria-live="polite">
              {notice}
            </p>

            <ul className="product-benefits">
              <li>Complimentary shipping on orders over ₹200</li>
              <li>30-day returns on eligible orders</li>
              <li>Secure checkout and careful packaging</li>
            </ul>
          </div>
        </section>

        <section
          className="product-information-section product-details-container"
          id="product-information"
        >
          <nav className="product-section-nav" aria-label="Product information">
            <a href="#product-description">Details</a>
            <a href="#product-specifications">Specifications</a>
            <a href="#product-shipping">Shipping &amp; returns</a>
            <a href="#product-reviews">Reviews</a>
          </nav>

          <div className="product-information-content">
            <section id="product-description">
              <h2>Made to be worn, made to last</h2>
              <p>
                {product.name} is part of our {product.category.toLowerCase()}{" "}
                edit, selected for its considered design and versatile finish.
                Pair it with your everyday favourites or make it the finishing
                touch for a special occasion.
              </p>
            </section>
            <section id="product-specifications">
              <h2>Specifications</h2>
              <dl className="product-specification-list">
                <div>
                  <dt>Product</dt>
                  <dd>{product.name}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>
                <div>
                  <dt>Material</dt>
                  <dd>{product.material}</dd>
                </div>
                <div>
                  <dt>Finish</dt>
                  <dd>{product.color}</dd>
                </div>
              </dl>
            </section>
            <section id="product-shipping">
              <h2>Shipping &amp; returns</h2>
              <p>
                Complimentary shipping is available on orders over ₹200.
                Eligible items may be returned within 30 days of delivery.
              </p>
            </section>
            <section id="product-reviews">
              <h2>Customer rating</h2>
              <p>
                <span className="product-rating-stars">
                  {"★".repeat(product.rating)}
                  {"☆".repeat(5 - product.rating)}
                </span>{" "}
                Rated {product.rating} out of 5.
              </p>
            </section>
          </div>
        </section>

        <section className="related-products product-details-container">
          <div className="related-products-heading">
            <div>
              <p className="product-details-eyebrow">The Jewlfy edit</p>
              <h2>You may also like</h2>
            </div>
            <InternalLink href="/shop">
              Shop all pieces <span aria-hidden="true">→</span>
            </InternalLink>
          </div>
          <div className="related-products-grid">
            {relatedProducts.map((item) => (
              <article className="related-product-card" key={item.name}>
                <InternalLink
                  className="related-product-image"
                  href={`/details?product=${getProductSlug(item.name)}`}
                  aria-label={`View ${item.name} details`}
                >
                  <Image
                    src={`/images/shop/${item.image}`}
                    alt={item.name}
                    width={600}
                    height={670}
                  />
                </InternalLink>
                <h3>
                  <InternalLink
                    href={`/details?product=${getProductSlug(item.name)}`}
                  >
                    {item.name}
                  </InternalLink>
                </h3>
                <p>{formatMoney(item.price)}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <ShopFooter />
    </div>
  );
}
