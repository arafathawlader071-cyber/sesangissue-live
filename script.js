const links = [
  {
    name: "기토",
    url: "https://youtube.com/...",
  },
  {
    name: "꾸꾸지니",
    url: "https://youtube.com/...",
  },
  {
    name: "전한길",
    url: "https://youtube.com/...",
  },
];

const list = document.querySelector("#linkList");
const template = document.querySelector("#linkTemplate");
const countBadge = document.querySelector("#countBadge");

function renderLinks() {
  countBadge.textContent = `${links.length}개`;
  list.innerHTML = "";

  if (!links.length) {
    list.innerHTML = `<div class="empty">등록된 채널이 없습니다.</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();

  links.forEach((item) => {
    const node = template.content.cloneNode(true);
    const name = node.querySelector(".name");
    const button = node.querySelector(".goBtn");

    name.textContent = item.name;
    button.href = item.url;
    button.setAttribute("aria-label", `${item.name} 바로가기`);

    fragment.append(node);
  });

  list.append(fragment);
}

renderLinks();
