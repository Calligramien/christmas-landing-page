import { Fragment, type ReactNode } from 'react';
import { EMAIL, LINKS } from '../config';

/**
 * Turns a translated text with a little markup into real elements.
 *
 * Only the tags listed below are understood; anything else is shown as plain text.
 * No HTML from the language files is ever injected as is (no dangerouslySetInnerHTML),
 * so a typo in a translation can never break the page or open a security hole.
 */
const TAG_PATTERN = /<(\/?)([a-z]+)(\/?)>/g;

type Node = { tag: string; children: Array<Node | string> };

function parse(text: string): Node {
  const root: Node = { tag: 'root', children: [] };
  const stack: Node[] = [root];
  let lastIndex = 0;

  for (const match of text.matchAll(TAG_PATTERN)) {
    const [whole, closing, tag, selfClosing] = match;
    const current = stack[stack.length - 1];
    if (match.index > lastIndex) current.children.push(text.slice(lastIndex, match.index));
    lastIndex = match.index + whole.length;

    if (selfClosing || tag === 'br') {
      current.children.push({ tag, children: [] });
    } else if (closing) {
      if (stack.length > 1 && current.tag === tag) stack.pop();
    } else {
      const node: Node = { tag, children: [] };
      current.children.push(node);
      stack.push(node);
    }
  }
  if (lastIndex < text.length) stack[stack.length - 1].children.push(text.slice(lastIndex));
  return root;
}

function renderChildren(children: Array<Node | string>): ReactNode[] {
  return children.map((child, index) =>
    typeof child === 'string' ? child : <Fragment key={index}>{renderNode(child)}</Fragment>,
  );
}

function renderNode(node: Node): ReactNode {
  const content = renderChildren(node.children);
  switch (node.tag) {
    case 'em': return <em>{content}</em>;
    case 'b': return <b>{content}</b>;
    case 'i': return <i>{content}</i>;
    case 's': return <s>{content}</s>;
    case 'br': return <br />;
    case 'sr': return <span className="sr-only">{content}</span>;
    case 'fr': return <span lang="fr">{content}</span>;
    case 'nw': return <span className="nw">{content}</span>;
    case 'detail': return <span>{content}</span>;
    case 'email': return <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
    case 'checkout':
      return (
        <a href={LINKS.checkout} target="_blank" rel="noopener" data-umami-event="checkout-new-tab">
          {content}
        </a>
      );
    default: return content;
  }
}

export function RichText({ text }: { text: string }) {
  return <>{renderChildren(parse(text).children)}</>;
}

/** Plain text version (for attributes such as aria-label or alt): markup removed. */
export function toPlainText(text: string): string {
  return text.replace(TAG_PATTERN, '');
}
