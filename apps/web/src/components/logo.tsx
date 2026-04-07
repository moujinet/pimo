export function Logo() {
  return (
    <svg width="20" height="30" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M0 20H10V29C10 29.5523 9.55228 30 9 30H1C0.447716 30 0 29.5523 0 29V20Z"
        className="fill-primary/40 dark:fill-foreground"
        fillOpacity="0.8"
      />
      <rect
        y="10"
        width="10"
        height="10"
        className="fill-primary/65 dark:fill-foreground"
        fillOpacity="0.9"
      />
      <path
        d="M0 1C0 0.447716 0.447715 0 1 0H10V10H0V1Z"
        className="fill-primary dark:fill-foreground"
      />
      <path
        d="M10 0H19C19.5523 0 20 0.447715 20 1V10H10V0Z"
        className="fill-primary/65 dark:fill-foreground"
        fillOpacity="0.9"
      />
      <path
        d="M10 10H20V19C20 19.5523 19.5523 20 19 20H10V10Z"
        className="fill-primary/40 dark:fill-foreground"
        fillOpacity="0.8"
      />
    </svg>
  );
}
