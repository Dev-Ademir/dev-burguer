// GlowingButton.jsx
import { FaultyLetter, GlowingText } from '../../components/Button/GlowingButton.js';

function buildGroups(text, groupSize) {
  const letters = text.split('');
  const groups = [];

  for (let i = 0; i < letters.length; i += groupSize) {
    groups.push(letters.slice(i, i + groupSize));
  }

  return groups.map((group, gi) => (
    <span key={gi} style={{ display: 'inline-block' }}>
      {group.map((letter, li) => {
        const isFaulty = group.length > 2 && li > 0 && li < group.length - 1;
        return isFaulty ? (
          <FaultyLetter key={li}>{letter}</FaultyLetter>
        ) : (
          <span key={li}>{letter}</span>
        );
      })}
    </span>
  ));
}

export function GlowingLabel({ text, groupSize = 2 }) {
  return <GlowingText>{buildGroups(text, groupSize)}</GlowingText>;
}