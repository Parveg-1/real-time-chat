import { Sparkles } from "lucide-react";

import { ASSISTANT } from "../../data/assistant.js";

// The assistant's avatar. A gradient circle keeps Pulse AI visually
// distinct from the contact avatars while staying inside the app palette.
function AssistantAvatar({ size = "md", className = "" }) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  const iconSizes = {
    sm: 15,
    md: 18,
    lg: 22,
    xl: 30,
  };

  return (
    <span
      title={ASSISTANT.name}
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/25 ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    >
      <Sparkles size={iconSizes[size] || iconSizes.md} />
    </span>
  );
}

export default AssistantAvatar;
