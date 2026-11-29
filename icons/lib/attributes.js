export function iconAttributes({ size = 16, label } = {}) {
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    fill: 'none',
    focusable: 'false',
    ...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' }),
  }
}
