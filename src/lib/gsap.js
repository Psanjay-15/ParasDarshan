/** Single place where GSAP plugins are registered. Always import gsap from here. */
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)
ScrollTrigger.config({ ignoreMobileResize: true })

export const MOTION_OK = '(prefers-reduced-motion: no-preference)'
export const prefersReducedMotion = () => !window.matchMedia(MOTION_OK).matches

export { gsap, ScrollTrigger, SplitText, useGSAP }
