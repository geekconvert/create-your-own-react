export function render(reactElement, rootElement) {
  function createDOMElement(reactElement) {
    if (typeof reactElement.type === "function") {
      return createDOMElement(reactElement.type(reactElement.props));
    }

    if (Array.isArray(reactElement)) {
      return reactElement.map((el) => createDOMElement(el));
    }

    if (typeof reactElement === "string") {
      return document.createTextNode(reactElement);
    }

    const { type, props } = reactElement;
    const DomElement = document.createElement(type);

    if (props) {
      Object.entries(props).forEach(([key, value]) => {
        if (key !== "children") {
          if (key === "style") {
            Object.entries(value).forEach(([styleKey, styleValue]) => {
              DomElement.style[styleKey] = styleValue;
            });
          } else {
            DomElement[key] = value;
          }
        }
      });

      props.children.forEach((element) => {
        if (Array.isArray(element)) {
          DomElement.append(...element.map((el) => createDOMElement(el)));
        } else if (typeof element.type === "string") {
          DomElement.append(createDOMElement(element));
        } else {
          const textNode = document.createTextNode(element);
          DomElement.append(textNode);
        }
      });
    }

    return DomElement;
  }

  const DomeElement = createDOMElement(reactElement);
  if (Array.isArray(DomeElement)) {
    rootElement.append(...DomeElement);
  } else {
    rootElement.append(DomeElement);
  }
}

export default {
  render,
};
