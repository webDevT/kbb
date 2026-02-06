/**
 * Helper function to build className strings from data
 * @param {string} classNameString - Space-separated class names
 * @param {object} styles - CSS modules styles object
 * @returns {string} - Formatted className string
 */
export function buildClassName(classNameString, styles) {
  if (!classNameString || !styles) return '';
  
  return classNameString
    .split(' ')
    .map(className => styles[className])
    .filter(Boolean)
    .join(' ');
}

/**
 * Helper function to get content data with fallbacks
 * @param {object} content - Content object
 * @param {string} key - Key to get from content
 * @param {any} fallback - Fallback value if key doesn't exist
 * @returns {any} - Content value or fallback
 */
export function getContentValue(content, key, fallback = '') {
  return content?.[key] || fallback;
}
