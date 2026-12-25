import html from "./icon.html?bicpema";

export default {
  title: "UI/アイコン",
  parameters: { layout: "centered" }
};

/** `<bicpema-icon>`の`name`・`size`・`class`の指定例。色は文字色を引き継ぐ。 */
export const Default = {
  render: () => {
    const root = document.createElement("div");
    root.innerHTML = html;
    return root;
  }
};
