export default function WelcomeBannerGraphic({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 288 192"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 168V72L144 12l120 60v96"
        stroke="white"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M144 12v156M24 72h240M84 48v120M204 48v120"
        stroke="white"
        strokeWidth="0.8"
        strokeOpacity="0.7"
      />
      <path
        d="M24 120h240M24 96h240M84 72h120M84 144h120"
        stroke="white"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      <path
        d="M144 72l60 30v60l-60 30-60-30V102l60-30z"
        stroke="white"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <path
        d="M144 72v60l60 30M144 132l-60-30M84 102l60-30l60 30"
        stroke="white"
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      <circle cx="144" cy="102" r="3" fill="white" fillOpacity="0.9" />
      <circle cx="84" cy="72" r="2" fill="white" fillOpacity="0.6" />
      <circle cx="204" cy="72" r="2" fill="white" fillOpacity="0.6" />
      <circle cx="84" cy="144" r="2" fill="white" fillOpacity="0.6" />
      <circle cx="204" cy="144" r="2" fill="white" fillOpacity="0.6" />
    </svg>
  )
}
