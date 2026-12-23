/** The same shape next/font returns, backed by the stylesheet linked in index.html. */
type Options = { variable?: string; [k: string]: unknown };
const face = (name: string) => (o: Options) => {
  const id = name.replaceAll(' ', '-').toLowerCase(), css = `"${name}", system-ui, sans-serif`, el = document.createElement('style');
  el.textContent = `.f-${id}{font-family:${css}}${o.variable ? `.v-${id}{${o.variable}:${css}}` : ''}`; document.head.append(el);
  return { className: `f-${id}`, variable: `v-${id}`, style: { fontFamily: css } };
};
export const Zen_Antique = face('Zen Antique');
export const Zen_Kaku_Gothic_New = face('Zen Kaku Gothic New');
