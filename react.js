function createElement(type, props, ...children) {
  const ReactElement = { type, props: { ...props, children } };
  return ReactElement;
}

export const useState = (initialValue) => {
  let state = initialValue;

  const setState = (newValue) => {
    state = newValue;
  };

  return [initialValue, setState];
};

export default { createElement };
