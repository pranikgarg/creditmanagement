function ImagePlaceholder({ label, className = "", subtitle }) {
  return (
    <div className={`image-placeholder ${className}`.trim()} aria-label={label}>
      <span>{label}</span>
      {subtitle ? <small>{subtitle}</small> : null}
    </div>
  );
}

export default ImagePlaceholder;
