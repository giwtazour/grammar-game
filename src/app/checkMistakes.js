import { useState } from "react";

function checkMistakes(value, pastParticiple) {
  let mistakes = 0;

  if (!value.length || !pastParticiple) return null;

  for (let i = 0; pastParticiple[i] && value[i]; i++) {
    if (pastParticiple[i] !== value[i]) {
      mistakes++;
    }
  }

  if (mistakes !== 1) {
    return "please try again";
  } else if (mistakes === 1 && value.length === 1) {
    return "Are you sure?";
  } else if (
    mistakes === 1 &&
    value.length === pastParticiple.length
  ) {
    return "Almost there, check your answer carefully!";
  }
  return null;
}

export default checkMistakes;
