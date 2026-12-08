import { useEffect, useRef } from 'react'

const HS_PORTAL_ID = '248292633'
const HS_FORM_ID = '8b56dc1d-45cd-4bf0-8aeb-9f24842d7047'
const HS_REGION = 'na2'
const HS_SCRIPT_SRC = `https://js-na2.hsforms.net/forms/embed/${HS_PORTAL_ID}.js`

/** Load the HubSpot embed script once per page. */
function loadHubSpotScript() {
  if (document.querySelector(`script[src="${HS_SCRIPT_SRC}"]`)) return
  const s = document.createElement('script')
  s.src = HS_SCRIPT_SRC
  s.defer = true
  document.body.appendChild(s)
}

/**
 * HubSpot lead form. The HubSpot script watches the DOM for new
 * `.hs-form-frame` elements, so the frame is appended directly on mount
 * to make sure it is picked up after client-side route changes too.
 */
export default function ContactForm() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const frame = document.createElement('div')
    frame.className = 'hs-form-frame'
    frame.dataset.region = HS_REGION
    frame.dataset.formId = HS_FORM_ID
    frame.dataset.portalId = HS_PORTAL_ID
    host.appendChild(frame)

    loadHubSpotScript()

    return () => { host.innerHTML = '' }
  }, [])

  return <div className="contact-form contact-form--hubspot" ref={hostRef} />
}
