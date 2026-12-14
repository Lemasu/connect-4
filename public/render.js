// source: https://developer.mozilla.org/en-US/docs/Glossary/Void_element
const voidElements = [
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
]

function isAttributeObject(element) {
  return typeof element === "object" && !Array.isArray(element)
}

function validateNode(node) {
  const errorMessage = "The argument must follow the syntax of SJDON."
  if (isAttributeObject(node)) {
    throw new Error(errorMessage)
  }
  if (Array.isArray(node) && typeof node[0] !== "string") {
    throw new Error(errorMessage)
  }
}

function gatherAttributes(attributes) {
  let attributesString = ""
  for (const key of Object.keys(attributes)) {
    attributesString = attributesString + " " + key + '="' + attributes[key] + '"'
  }
  return attributesString
}

/**
 *  WBE practical
 *  Task: render SJDON notation into an HTML string.
 *
 *  A SJDON node is
 *    - a string (or number): a text node, rendered as text
 *    - an array: an element. The first item is the tag name (string).
 *      The remaining items are either attribute objects, which are merged
 *      for the element, or child nodes (arrays or text).
 *
 *  Examples:
 *    render(["h1", "Hello World"])                       => "<h1>Hello World</h1>"
 *    render(["p", {style: "color: red"}, "Hi"])          => '<p style="color: red">Hi</p>'
 */
export function render(node) {
  validateNode(node)
  let html = "" + node
  if (Array.isArray(node)) {
    const tag = node[0]
    const attributeElements = node.slice(1).filter(isAttributeObject);
    let attributes = ""
    html = "<" + tag
    for (const attributeElement of attributeElements) {
      attributes = attributes + gatherAttributes(attributeElement)
    }
    html = html + attributes
    if (voidElements.includes(tag)) {
      html = html + " />"
    } else {
      const childElements = node.slice(1).filter((element) => !isAttributeObject(element));
      let children = ""
      for (const childElement of childElements) {
        children = children + render(childElement)
      }
      html = html + ">" + children + "</" + tag + ">"
    }
  }
  return html
}