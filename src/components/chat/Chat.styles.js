import styled from 'styled-components'
import { hover, up } from '../../styles/theme'

export const Launcher = styled.button`
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 14px;
  color: var(--navy);
  background: var(--rose-2);
  font-weight: 400;
  letter-spacing: 0.06em;
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  visibility: ${({ $hidden }) => ($hidden ? 'hidden' : 'visible')};
  transform: translateY(${({ $hidden }) => ($hidden ? '20px' : '0')});
  transition: opacity 0.4s var(--ease), transform 0.4s var(--ease), background 0.3s, visibility 0.4s;

  svg { width: 22px; height: 22px; }
  span { display: none; }
  ${hover} { &:hover { background: var(--rose-1); } }
  ${up.md} {
    right: 28px;
    bottom: 28px;
    padding: 0 22px 0 18px;
    span { display: inline; }
  }
`

export const Panel = styled.div`
  position: fixed;
  inset: 0;
  z-index: 70;
  display: flex;
  flex-direction: column;
  color: var(--navy-label);
  background: var(--paper);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transform: translateY(${({ $open }) => ($open ? '0' : '32px')});
  transition: opacity 0.4s var(--ease), transform 0.5s var(--ease), visibility 0s ${({ $open }) => ($open ? '0s' : '0.4s')};

  ${up.sm} {
    inset: auto 28px 28px auto;
    width: 410px;
    height: min(660px, 100svh - 56px);
    box-shadow: 0 32px 80px -24px rgba(6, 13, 23, 0.6);
  }
`

export const Top = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 12px 16px 20px;
  color: var(--warm);
  background: var(--navy);

  > svg { width: 32px; height: 28px; flex: none; }
  h2 { font-size: 1.0625rem; }
  p { font-size: 0.875rem; line-height: 1.4; color: var(--warm-soft); }
  button {
    width: 44px;
    height: 44px;
    margin-left: auto;
    font-size: 1.625rem;
    line-height: 1;
  }
`

export const Log = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 16px;
  overflow-y: auto;
`

export const Bubble = styled.p`
  max-width: 88%;
  padding: 11px 15px;
  font-size: 1rem;
  line-height: 1.5;
  white-space: pre-line;
  align-self: ${({ $mine }) => ($mine ? 'flex-end' : 'flex-start')};
  color: ${({ $mine }) => ($mine ? 'var(--warm)' : 'inherit')};
  background: ${({ $mine }) => ($mine ? 'var(--navy)' : '#fff')};

  a { text-decoration: underline; text-underline-offset: 3px; }
`

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button {
    min-height: 40px;
    padding: 0 14px;
    font-size: 0.9375rem;
    color: var(--rose-4);
    border: 1px solid var(--rose-3);
    transition: background 0.25s;
  }
  ${hover} { button:hover { background: rgba(221, 174, 143, 0.28); } }
`

export const Form = styled.form`
  display: grid;
  gap: 12px;
  padding: 16px;
  background: #fff;

  label { display: grid; gap: 4px; font-size: 0.9375rem; font-weight: 400; }
  label.consent { grid-template-columns: 20px 1fr; gap: 10px; line-height: 1.45; }
  label.consent input { width: 18px; height: 18px; margin-top: 2px; accent-color: var(--navy); }
  input:not([type='checkbox']), select {
    width: 100%;
    height: 46px;
    padding: 0 12px;
    font-size: 1rem;
    border: 1px solid rgba(11, 31, 58, 0.45);
    border-radius: 0;
    background: var(--paper);
  }
`

export const Composer = styled.form`
  display: flex;
  background: #fff;
  border-top: 1px solid var(--line-light);

  input {
    flex: 1;
    min-width: 0;
    height: 60px;
    padding: 0 20px;
    border: 0;
    background: none;
  }
  input::placeholder { color: var(--ink-soft); }
  input:focus-visible { outline-offset: -4px; }
  button { padding: 0 20px; font-weight: 400; color: var(--rose-4); }
`

export const Powered = styled.p`
  padding: 0 0 10px;
  font-size: 0.8125rem;
  text-align: center;
  color: var(--ink-soft);
  background: #fff;
`
