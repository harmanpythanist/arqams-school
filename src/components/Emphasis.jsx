// Renders a string where **double-asterisk** words are shown bold, so card
// copy can stay a plain string: 'built on **phonics** and **numbers**'.
export default function Emphasis({ text }) {
  return text
    .split('**')
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))
}
