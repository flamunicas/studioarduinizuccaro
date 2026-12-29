export function BrandMark() {
  return (
    <span className="brand__mark" aria-hidden="true">
      <picture>
        <source srcSet="/images/fb-logo.webp" type="image/webp" />
        <img
          src="/images/fb-logo.jpg"
          alt=""
          width={42}
          height={42}
          className="brand__logo-img"
        />
      </picture>
    </span>
  );
}
