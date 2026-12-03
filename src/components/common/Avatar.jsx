// Avatar shows a user's profile image.
// If there is no image, it shows the user's initials instead.
function Avatar({
  src,                 // Image URL. Can be empty.
  name = "User",       // Used for initials, alt text, and the title tooltip.
  size = "md",         // sm, md, lg, or xl.
  online = false,      // true shows a green dot, false shows a gray dot.
  showStatus = false,  // Set to true to show the online/offline dot.
  className = "",      // Extra Tailwind classes from the parent.
}) {
  // Make sure the name is always a string.
  const safeName = name || "User";

  // Circle sizes.
  const sizeClasses = {
    xs: "h-7 w-7 text-[10px]",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-16 w-16 text-lg",
  };

  // Status dot sizes.
  const statusSizeClasses = {
    xs: "h-2 w-2",
    sm: "h-2.5 w-2.5",
    md: "h-3 w-3",
    lg: "h-3.5 w-3.5",
    xl: "h-4 w-4",
  };

  // Turn "Ayesha Khan" into "AK".
  // If the name only has one word, it uses one letter.
  const initials = safeName
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {/* Circle background with initials underneath the image. */}
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-full bg-indigo-100 font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200 ${
          sizeClasses[size] || sizeClasses.md
        }`}
      >
        {initials || "U"}

        {/* If the image URL is broken, the image hides and the initials show. */}
        {src && (
          <img
            key={src}
            src={src}
            alt={safeName}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>

      {/* Optional online/offline dot in the bottom-right corner. */}
      {showStatus && (
        <span
          title={online ? "Online" : "Offline"}
          className={`absolute bottom-0 right-0 rounded-full border-2 border-white dark:border-gray-900 ${
            online ? "bg-green-500" : "bg-gray-400"
          } ${statusSizeClasses[size] || statusSizeClasses.md}`}
        />
      )}
    </div>
  );
}

export default Avatar;
