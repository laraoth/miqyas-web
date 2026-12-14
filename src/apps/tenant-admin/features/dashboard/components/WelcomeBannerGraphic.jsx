export default function WelcomeBannerGraphic({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 90L35 55L55 70L85 25L110 45"
        stroke="#CCFBF1"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M85 25L110 45L110 90H10"
        fill="#CCFBF1"
        fillOpacity="0.35"
      />
    </svg>
  )
}
